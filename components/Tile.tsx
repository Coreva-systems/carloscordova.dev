import Image from 'next/image';
import Link from 'next/link';
import { Stage } from '@/components/Stage';
import { ui, type Project } from '@/lib/content';
import type { Lang } from '@/lib/site';

/** What goes inside a project tile. */
export function Tile({ p, lang }: { p: Project; lang: Lang }) {
  return (
    <>
      <div className="tile-text">
        <h3><Link href={`/${lang}/work/${p.slug}`}>{p.name[lang]}</Link></h3>
        {p.coreva && <p className="by">{ui.by[lang]}</p>}
        <p>{p.line[lang]}</p>
        <p className="status">{p.status[lang]}</p>
      </div>
      {p.art && <Image className="art" src={p.art} alt="" width={400} height={340} unoptimized />}
      {p.demo || p.shot ? (
        <Stage p={p} lang={lang} />
      ) : (
        <ul className="points">{p.points?.map((s) => <li key={s.en}>{s[lang]}</li>)}</ul>
      )}
    </>
  );
}
