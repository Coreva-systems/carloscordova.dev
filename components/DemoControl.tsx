'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ui } from '@/lib/content';
import type { Lang } from '@/lib/site';

// One switch for the whole page, so every button agrees. null means nobody has chosen yet.
let on: boolean | null = null;
const listeners = new Set<() => void>();
const set = (next: boolean) => { on = next; listeners.forEach((l) => l()); };
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

/** True when the visitor asked to save data or the connection is very slow. Safari can't tell. */
const slow = () => {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (c.saveData === true || /2g/.test(c.effectiveType ?? ''));
};
const load = (v?: HTMLVideoElement) => { if (v && v.preload !== 'auto') v.preload = 'auto'; };

/** Plays the demo clips while they are on screen, with one button to stop them all.
    They start paused for people who ask their device for less motion, or to save data.
    A clip loads once it has stayed on screen for a moment, so scrolling past costs nothing.
    When it is ready to play through, the next project's clips load too. */
export function DemoControl({ lang }: { lang: Lang }) {
  const playing = useSyncExternalStore(subscribe, () => on ?? false, () => false);
  const seen = useRef(new Set<HTMLVideoElement>());

  useEffect(() => {
    const visible = seen.current;
    const stop = new AbortController();
    const waits = new Map<HTMLVideoElement, number>();
    const all = [...document.querySelectorAll<HTMLVideoElement>('video[data-demo]')];

    for (const v of all) {
      const clip = v.parentElement!, img = clip.querySelector('img')!;
      const ready = () => clip.setAttribute('data-ready', '');
      if (img.complete) ready();
      else img.addEventListener('load', ready, { signal: stop.signal });
      v.addEventListener('playing', () => clip.setAttribute('data-playing', ''), { signal: stop.signal });
    }
    all.forEach((v, i) => v.addEventListener('canplaythrough', () => {
      if (visible.has(v) && on && !slow()) { load(all[i + 1]); load(all[i + 2]); }
    }, { signal: stop.signal }));

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        clearTimeout(waits.get(v));
        if (e.isIntersecting) {
          waits.set(v, window.setTimeout(() => {
            visible.add(v);
            if (on) v.play().catch(() => {});
          }, 180));
        } else {
          visible.delete(v);
          v.pause();
        }
      }
    }, { threshold: 0.35 });
    all.forEach((v) => io.observe(v));
    if (on === null) set(!matchMedia('(prefers-reduced-motion: reduce)').matches && !slow());
    return () => { io.disconnect(); stop.abort(); waits.forEach((t) => clearTimeout(t)); visible.clear(); };
  }, []);

  useEffect(() => {
    seen.current.forEach((v) => (playing ? v.play().catch(() => {}) : v.pause()));
  }, [playing]);

  return <button type="button" className="demo-control" onClick={() => set(!playing)}>{playing ? ui.pauseDemos[lang] : ui.playDemos[lang]}</button>;
}
