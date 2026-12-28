'use client';
import { useEffect, useState } from 'react';
import { cloud, runs, ui, type RunName } from '@/lib/content';
import type { Lang } from '@/lib/site';

const STEP_MS = 1500;

/** The capstone design. Tap a service to read its job, or send an application through it. */
export function CloudMap({ lang }: { lang: Lang }) {
  const [on, setOn] = useState('Amazon S3');
  const [run, setRun] = useState<{ name: RunName; at: number } | null>(null);
  const steps = run ? runs[run.name].steps : [];
  const running = run !== null && run.at < steps.length - 1;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setRun((r) => r && { ...r, at: r.at + 1 }), STEP_MS);
    return () => clearTimeout(t);
  }, [run, running]);

  const now = run ? steps[run.at] : null;
  const current = now?.service ?? on;
  const text = now ? now.says[lang] : cloud.flatMap((s) => s.services).find((v) => v.name === on)!.body[lang];
  const state = (name: string) => {
    const i = steps.findIndex((s) => s.service === name);
    if (!run) return undefined;
    if (i < 0) return running ? undefined : 'skipped';
    if (i > run.at) return undefined;
    if (steps[i].fails) return 'failed';
    return i === run.at && running ? 'now' : 'done';
  };

  return (
    <div className="map">
      <div className="runs">
        <p>{ui.runTitle[lang]}</p>
        {(Object.keys(runs) as RunName[]).map((name) => (
          <button key={name} type="button" onClick={() => setRun({ name, at: 0 })} disabled={running}>{runs[name].label[lang]}</button>
        ))}
      </div>
      <ol>
        {cloud.map((s) => (
          <li key={s.step.en}>
            <h3>{s.step[lang]}</h3>
            {s.services.map((v) => {
              const is = state(v.name);
              return (
                <button key={v.name} type="button" data-service={v.name} data-state={is} aria-pressed={current === v.name} onClick={() => { setRun(null); setOn(v.name); }}>
                  {v.name}
                  {(is === 'done' || is === 'failed' || is === 'skipped') && <span>{ui[is][lang]}</span>}
                </button>
              );
            })}
            {s.services.some((v) => v.name === current) && <p className="map-inline">{text}</p>}
          </li>
        ))}
      </ol>
      <div className="map-text" aria-live="polite">
        <p><strong>{current}</strong> {text}</p>
      </div>
    </div>
  );
}
