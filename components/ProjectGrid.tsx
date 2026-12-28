'use client';
import { useState, type PointerEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { filters, ui, type Filter } from '@/lib/content';
import type { Lang } from '@/lib/site';

type Item = { slug: string; tags: Filter[]; size: '' | 'wide' | 'full'; bg: string; fg: string; body: ReactNode };

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The project tiles, with buttons that show one kind at a time. */
export function ProjectGrid({ items, lang, control }: { items: Item[]; lang: Lang; control: ReactNode }) {
  const [on, setOn] = useState<Filter | null>(null);
  const count = (f: Filter | null) => (f ? items.filter((p) => p.tags.includes(f)).length : items.length);

  // With an odd number of tiles, the last one takes the whole row.
  const halves = items.filter((p) => on && p.tags.includes(on) && p.size !== 'full');
  const alone = halves.length % 2 ? halves[halves.length - 1].slug : null;

  function pick(f: Filter | null) {
    if (f === on) return;
    // Tiles slide to their new place where the browser can do it. Elsewhere they just change.
    if (!document.startViewTransition || calm()) return setOn(f);
    document.startViewTransition(() => flushSync(() => setOn(f)));
  }

  /** The laptop and phone lean toward the mouse. Touch screens skip this. */
  function lean(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || calm()) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', String((e.clientX - box.left) / box.width - 0.5));
    e.currentTarget.style.setProperty('--y', String((e.clientY - box.top) / box.height - 0.5));
  }
  function rest(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.removeProperty('--x');
    e.currentTarget.style.removeProperty('--y');
  }

  return (
    <>
      <div className="work-tools">
        <div className="filters" role="group" aria-label={ui.filterBy[lang]}>
          {[null, ...(Object.keys(filters) as Filter[])].map((f) => (
            <button key={f ?? 'all'} type="button" aria-pressed={on === f} onClick={() => pick(f)}>
              {f ? filters[f][lang] : ui.all[lang]} <span>{count(f)}</span>
            </button>
          ))}
        </div>
        {control}
      </div>
      <div className={on ? 'tiles even' : 'tiles'}>
        {items.map((p) => (
          <article
            key={p.slug}
            className={`tile ${p.slug === alone ? 'alone' : p.size}`}
            hidden={on !== null && !p.tags.includes(on)}
            style={{ background: p.bg, color: p.fg, viewTransitionName: `p-${p.slug}` }}
            onPointerMove={lean}
            onPointerLeave={rest}
          >
            {p.body}
          </article>
        ))}
      </div>
    </>
  );
}
