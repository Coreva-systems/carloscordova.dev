'use client';
import { useState, type FormEvent } from 'react';
import { checkContact, type Field } from '@/lib/contact';
import { form } from '@/lib/content';
import { EMAIL, type Lang } from '@/lib/site';

const fields: { id: Field; auto?: string; type?: string; bad: keyof typeof form }[] = [
  { id: 'name', auto: 'name', bad: 'badName' },
  { id: 'email', auto: 'email', type: 'email', bad: 'badEmail' },
  { id: 'message', bad: 'badMessage' },
];

export function ContactForm({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [bad, setBad] = useState<Field[]>([]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const el = e.currentTarget;
    const raw = Object.fromEntries(new FormData(el));
    const check = checkContact(raw);
    if (!check.ok) {
      setBad(check.bad);
      setStatus('idle');
      const first = fields.find((f) => check.bad.includes(f.id));
      if (first) (el.elements.namedItem(first.id) as HTMLElement | null)?.focus();
      return;
    }
    setBad([]);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(raw),
      });
      setStatus(res.ok ? 'sent' : 'failed');
      if (res.ok) el.reset();
    } catch {
      setStatus('failed');
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      {fields.map(({ id, auto, type, bad: msg }) => {
        const props = {
          id, name: id, required: true, autoComplete: auto,
          'aria-invalid': bad.includes(id) || undefined,
          'aria-describedby': bad.includes(id) ? `${id}-error` : undefined,
        };
        return (
          <div className="field" key={id}>
            <label htmlFor={id}>{form[id][lang]}</label>
            {id === 'message' ? <textarea rows={5} {...props} /> : <input type={type ?? 'text'} {...props} />}
            {bad.includes(id) && <p className="error" id={`${id}-error`}>{form[msg][lang]}</p>}
          </div>
        );
      })}
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? form.sending[lang] : form.send[lang]}</button>
      <div role="status">
        {status === 'sent' && <p className="note">{form.sent[lang]}</p>}
        {status === 'failed' && <p className="note error">{form.failed[lang]} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
      </div>
    </form>
  );
}
