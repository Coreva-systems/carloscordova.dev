'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ui } from '@/lib/content';
import type { Lang } from '@/lib/site';

type Slide = { slug: string; name: string; bg: string; fg: string; body: ReactNode };

const Arrow = ({ back = false }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
);

/** One screen with every project side by side. The browser does the swiping, and the CSS
    (scroll-snap-stop) makes each swipe stop at the very next project, however fast it is. */
export function Tour({ slides, lang, control }: { slides: Slide[]; lang: Lang; control: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const last = slides.length - 1;

  useEffect(() => {
    const row = track.current!;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const p = row.scrollLeft / row.clientWidth;
      // How far each slide is from the middle, so its phone can move a little more than its laptop.
      [...row.children].forEach((s, i) => (s as HTMLElement).style.setProperty('--off', String(Math.max(-1, Math.min(1, i - p)))));
      setAt(Math.round(p));
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    // A trackpad keeps sending movement long after the fingers lift. One push is one project.
    let quiet = 0, busy = false;
    const push = (e: WheelEvent) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (e.ctrlKey || !dx || Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault();
      clearTimeout(quiet);
      quiet = window.setTimeout(() => { busy = false; }, 140);
      if (busy) return;
      busy = true;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const next = Math.min(row.children.length - 1, Math.max(0, Math.round(row.scrollLeft / row.clientWidth) + Math.sign(dx)));
      row.scrollTo({ left: next * row.clientWidth, behavior: calm ? 'instant' : 'smooth' });
    };
    draw();
    row.addEventListener('wheel', push, { passive: false });
    row.addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(quiet);
      row.removeEventListener('wheel', push);
      row.removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
    };
  }, []);

  function go(i: number) {
    const row = track.current!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({ left: i * row.clientWidth, behavior: !calm && Math.abs(i - at) === 1 ? 'smooth' : 'instant' });
  }

  return (
    <section className="tour" id="tour" aria-label={ui.tourTitle[lang]}>
      <div className="tour-screen">
        <div className="tour-track" ref={track}>
          {slides.map((s, i) => (
            <div key={s.slug} className="slide" inert={i !== at} style={{ background: s.bg, color: s.fg }}>{s.body}</div>
          ))}
        </div>
        <div className="tour-bar">
          <div className="wrap">
            <button type="button" className="tour-arrow" aria-label={ui.back[lang]} disabled={at === 0} onClick={() => go(at - 1)}><Arrow back /></button>
            <div className="tour-steps" role="group" aria-label={ui.tourTitle[lang]}>
              {slides.map((s, i) => (
                <button key={s.slug} type="button" aria-current={i === at ? 'step' : undefined} aria-label={s.name} onClick={() => go(i)}><span>{s.name}</span></button>
              ))}
            </div>
            <button type="button" className="tour-arrow" aria-label={ui.forward[lang]} disabled={at === last} onClick={() => go(at + 1)}><Arrow /></button>
            {control}
            <a className="btn skip-tour" href="#work">{ui.skipTour[lang]}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
