'use client';
import { useEffect, useRef, useState } from 'react';
import { ui } from '@/lib/content';
import type { Lang } from '@/lib/site';

/** Plays the demo clips while they are on screen, with one button to stop them all.
    They start paused for people who ask their device for less motion. */
export function DemoControl({ lang }: { lang: Lang }) {
  const [on, setOn] = useState(false);
  const seen = useRef(new Set<HTMLVideoElement>());
  const playing = useRef(false);

  const apply = (next: boolean) => {
    playing.current = next;
    setOn(next);
    seen.current.forEach((v) => (next ? v.play().catch(() => {}) : v.pause()));
  };

  useEffect(() => {
    const visible = seen.current;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          visible.add(v);
          if (playing.current) v.play().catch(() => {});
        } else {
          visible.delete(v);
          v.pause();
        }
      }
    }, { threshold: 0.35 });
    document.querySelectorAll<HTMLVideoElement>('video[data-demo]').forEach((v) => io.observe(v));
    const start = requestAnimationFrame(() => apply(!matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => { cancelAnimationFrame(start); io.disconnect(); visible.clear(); };
  }, []);

  return <button type="button" className="demo-control" onClick={() => apply(!on)}>{on ? ui.pauseDemos[lang] : ui.playDemos[lang]}</button>;
}
