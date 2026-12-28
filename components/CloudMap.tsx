'use client';
import { useState } from 'react';
import { cloud } from '@/lib/content';
import type { Lang } from '@/lib/site';

export function CloudMap({ lang }: { lang: Lang }) {
  const [on, setOn] = useState('Amazon S3');
  const all = cloud.flatMap((s) => s.services);
  return (
    <div className="map">
      <ol>
        {cloud.map((s) => (
          <li key={s.step.en}>
            <h3>{s.step[lang]}</h3>
            {s.services.map((v) => (
              <button key={v.name} data-service={v.name} aria-pressed={on === v.name} onClick={() => setOn(v.name)}>{v.name}</button>
            ))}
            {s.services.filter((v) => v.name === on).map((v) => <p className="map-inline" key={v.name}>{v.body[lang]}</p>)}
          </li>
        ))}
      </ol>
      <div className="map-text" aria-live="polite">
        {all.filter((v) => v.name === on).map((v) => <p key={v.name}><strong>{v.name}</strong> {v.body[lang]}</p>)}
      </div>
    </div>
  );
}
