'use client';
import Image from 'next/image';
import { useRef, useState, type RefCallback } from 'react';
import { ui, type Project } from '@/lib/content';
import type { Lang } from '@/lib/site';

/** Screenshots that open at full size, where a phone can scroll around them. */
export function Gallery({ shots, lang }: { shots: NonNullable<Project['gallery']>; lang: Lang }) {
  const box = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const g = shots[at];
  /** On a phone the picture is wider than the screen, so it starts in the middle. */
  const middle: RefCallback<HTMLDivElement> = (el) => { if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; };
  const go = (by: number) => setAt((i) => (i + by + shots.length) % shots.length);
  return (
    <>
      {shots.map((s, i) => (
        <figure key={s.src}>
          <button type="button" className="zoom" aria-label={`${ui.zoom[lang]}: ${s.alt[lang]}`} onClick={() => { box.current?.showModal(); setAt(i); setOpen(true); }}>
            <Image src={s.src} alt={s.alt[lang]} width={1350} height={s.h ?? 844} sizes="(max-width: 1240px) 100vw, 1200px" />
            <span aria-hidden="true">{ui.zoom[lang]}</span>
          </button>
          <figcaption>{s.caption[lang]}</figcaption>
        </figure>
      ))}
      <dialog
        ref={box}
        className="viewer"
        onClose={() => setOpen(false)}
        aria-label={g.alt[lang]}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (shots.length > 1 && e.key === 'ArrowRight') go(1); if (shots.length > 1 && e.key === 'ArrowLeft') go(-1); }}
      >
        <div className="viewer-bar">
          <p>{g.caption[lang]}</p>
          {shots.length > 1 && <button type="button" onClick={() => go(-1)}>{ui.back[lang]}</button>}
          {shots.length > 1 && <button type="button" onClick={() => go(1)}>{ui.forward[lang]}</button>}
          <button type="button" onClick={() => box.current?.close()}>{ui.close[lang]}</button>
        </div>
        <div key={`${at}-${open}`} ref={middle} className="viewer-pic" tabIndex={0} role="group" aria-label={g.alt[lang]}>
          <Image src={g.src} alt={g.alt[lang]} width={1350} height={g.h ?? 844} sizes="1350px" />
        </div>
      </dialog>
    </>
  );
}
