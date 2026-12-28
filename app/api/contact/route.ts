import { checkContact } from '@/lib/contact';
import { EMAIL } from '@/lib/site';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  // Hidden field: people leave it empty, bots fill it in.
  if (body && typeof body === 'object' && (body as Record<string, unknown>).website) {
    return Response.json({ ok: true });
  }
  const result = checkContact(body);
  if (!result.ok) return Response.json({ error: 'invalid', fields: result.bad }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('Contact form: RESEND_API_KEY is not set');
    return Response.json({ error: 'unavailable' }, { status: 503 });
  }
  const { name, email, message } = result.data;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || EMAIL],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name}\n${email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('Contact form: Resend answered', res.status, await res.text());
      return Response.json({ error: 'unavailable' }, { status: 502 });
    }
  } catch (err) {
    console.error('Contact form: could not reach Resend', err);
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
