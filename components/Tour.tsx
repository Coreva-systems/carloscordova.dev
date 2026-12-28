'use client';
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import { ui } from '@/lib/content';
import type { Lang } from '@/lib/site';

type Slide = { slug: string; name: string; bg: string; fg: string; body: ReactNode };

/** Each project rests on screen for a while, then swipes to the next one. */
const settle = (p: number) => {
  const i = Math.floor(p);
  const t = Math.min(1, Math.max(0, (p - i - 0.3) / 0.4));
  return i + t * t * (3 - 2 * t);
};

/** Scrolling down swipes sideways through the projects. The section is tall, the screen
    inside it stays put, and the scroll position picks the project. For people who ask for
    less motion, the CSS turns it into a plain row to swipe by hand. */
export function Tour({ slides, lang, control }: { slides: Slide[]; lang: Lang; control: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [at, setAt] = useState(0);
  const last = slides.length - 1;

  const pinned = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = root.current!, row = track.current!;
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!pinned()) {
        row.style.transform = '';
        setAt(Math.round(row.scrollLeft / row.clientWidth));
        return;
      }
      const room = el.offsetHeight - innerHeight;
      const p = settle(Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) * last);
      row.style.transform = `translate3d(${-p * 100}%, 0, 0)`;
      // How far each slide is from the middle, so its phone can move a little more than its laptop.
      [...row.children].forEach((s, i) => (s as HTMLElement).style.setProperty('--off', String(Math.max(-1, Math.min(1, i - p)))));
      setAt(Math.round(p));
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    row.addEventListener('scroll', ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
      row.removeEventListener('scroll', ask);
    };
  }, [last]);

  function go(i: number) {
    const el = root.current!, row = track.current!;
    if (!pinned()) return row.scrollTo({ left: i * row.clientWidth });
    const top = el.getBoundingClientRect().top + scrollY + ((el.offsetHeight - innerHeight) * i) / last;
    scrollTo({ top, behavior: Math.abs(i - at) === 1 ? 'smooth' : 'instant' });
  }

  /** On a phone, a sideways swipe works too. */
  function swipe(e: TouchEvent) {
    if (!touch.current || !pinned()) return;
    const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    const next = at + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && next >= 0 && next <= last) go(next);
  }

  return (
    <section className="tour" id="tour" ref={root} aria-label={ui.tourTitle[lang]} style={{ '--slides': slides.length } as React.CSSProperties}>
      <div className="tour-screen">
        <div className="tour-track" ref={track} onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={swipe}>
          {slides.map((s, i) => (
            <div key={s.slug} className="slide" inert={i !== at} style={{ background: s.bg, color: s.fg }}>{s.body}</div>
          ))}
        </div>
        <div className="tour-bar">
          <div className="wrap">
            <div className="tour-steps" role="group" aria-label={ui.tourTitle[lang]}>
              {slides.map((s, i) => (
                <button key={s.slug} type="button" aria-current={i === at ? 'step' : undefined} aria-label={s.name} onClick={() => go(i)}><span>{s.name}</span></button>
              ))}
            </div>
            {control}
            <a className="btn skip-tour" href="#work">{ui.skipTour[lang]}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
