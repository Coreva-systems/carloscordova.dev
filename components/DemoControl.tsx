'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ui } from '@/lib/content';
import type { Lang } from '@/lib/site';

// One switch for the whole page, so every button agrees. null means nobody has chosen yet.
let on: boolean | null = null;
const listeners = new Set<() => void>();
const set = (next: boolean) => { on = next; listeners.forEach((l) => l()); };
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

/** Plays the demo clips while they are on screen, with one button to stop them all.
    They start paused for people who ask their device for less motion. */
export function DemoControl({ lang }: { lang: Lang }) {
  const playing = useSyncExternalStore(subscribe, () => on ?? false, () => false);
  const seen = useRef(new Set<HTMLVideoElement>());

  useEffect(() => {
    const visible = seen.current;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          visible.add(v);
          if (on) v.play().catch(() => {});
        } else {
          visible.delete(v);
          v.pause();
        }
      }
    }, { threshold: 0.35 });
    document.querySelectorAll<HTMLVideoElement>('video[data-demo]').forEach((v) => io.observe(v));
    if (on === null) set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    return () => { io.disconnect(); visible.clear(); };
  }, []);

  useEffect(() => {
    seen.current.forEach((v) => (playing ? v.play().catch(() => {}) : v.pause()));
  }, [playing]);

  return <button type="button" className="demo-control" onClick={() => set(!playing)}>{playing ? ui.pauseDemos[lang] : ui.playDemos[lang]}</button>;
}
