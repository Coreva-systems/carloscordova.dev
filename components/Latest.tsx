import Link from 'next/link';
import { projects, ui } from '@/lib/content';
import { getLatest } from '@/lib/github';
import type { Lang } from '@/lib/site';

/** What changed last in the Coreva Systems repositories. */
export async function Latest({ lang }: { lang: Lang }) {
  const items = await getLatest();
  if (!items.length) return null;
  const day = new Intl.DateTimeFormat(lang === 'es' ? 'es-SV' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/El_Salvador' });
  return (
    <section className="latest wrap" id="latest">
      <h2>{ui.latestTitle[lang]}</h2>
      <ul className="also">
        {items.map((u) => {
          const p = projects.find((x) => x.slug === u.slug);
          const name = p?.name[lang] ?? u.name;
          return (
            <li key={u.key}>
              {p ? <Link href={`/${lang}/work/${p.slug}`}>{name}</Link> : u.href ? <a href={u.href}>{name}</a> : <strong>{name}</strong>}
              <span>{u.note?.[lang] ?? p?.status[lang]} <time dateTime={u.date}>{ui.updated[lang]} {day.format(new Date(u.date))}</time></span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
