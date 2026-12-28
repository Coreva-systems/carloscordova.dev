import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/Chrome';
import { DemoControl } from '@/components/DemoControl';
import { Stage } from '@/components/Stage';
import { projects, ui } from '@/lib/content';
import { isLang, SOCIAL } from '@/lib/site';

type Props = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p || !isLang(lang)) return {};
  return {
    title: p.name[lang],
    description: p.line[lang],
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { en: `/en/work/${slug}`, es: `/es/work/${slug}`, 'x-default': `/en/work/${slug}` },
    },
  };
}

export default async function Case({ params }: Props) {
  const { lang, slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0 || !isLang(lang)) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <>
      <Header lang={lang} path={`/work/${slug}`} />
      <main id="main" className="case">
        <div className="case-top" style={{ background: p.tile.bg, color: p.tile.fg }}>
          <div className="wrap">
            <h1>{p.name[lang]}</h1>
            {p.coreva && <p className="by">{ui.by[lang]}</p>}
            <p className="lead">{p.line[lang]}</p>
            <p>{p.status[lang]}</p>
            {p.links.length > 0 && (
              <p className="actions">{p.links.map((l) => <a key={l.href} className="btn line" href={l.href}>{l.label[lang]}</a>)}</p>
            )}
            {p.social && <p className="follow">{ui.follow[lang]} {Object.entries(SOCIAL[p.social].links).map(([site, href]) => <a key={site} href={href}>{site}</a>)}</p>}
            {p.art && <Image className="art" src={p.art} alt="" width={400} height={340} unoptimized />}
            <Stage p={p} lang={lang} big />
            {p.demo && <DemoControl lang={lang} />}
          </div>
        </div>
        <div className="wrap">
        <section><h2>{ui.problem[lang]}</h2><div><p>{p.problem[lang]}</p></div></section>
        {p.flow && <section><h2>{ui.flow[lang]}</h2><ol className="flow">{p.flow.map((s) => <li key={s.en}>{s[lang]}</li>)}</ol></section>}
        <section><h2>{(p.building ? ui.willDo : ui.built)[lang]}</h2><ul>{p.built.map((b) => <li key={b.en}>{b[lang]}</li>)}</ul></section>
        {p.gallery?.map((g) => (
          <figure key={g.src}>
            <Image src={g.src} alt={g.alt[lang]} width={1350} height={g.h ?? 844} sizes="(max-width: 1240px) 100vw, 1200px" />
            <figcaption>{g.caption[lang]}</figcaption>
          </figure>
        ))}
        {p.decisions.length > 0 && <section>
          <h2>{ui.decisions[lang]}</h2>
          <div>{p.decisions.map((d) => <div className="decision" key={d.title.en}><h3>{d.title[lang]}</h3><p>{d.body[lang]}</p></div>)}</div>
        </section>}
        {p.stack.length > 0 && <section><h2>{ui.stack[lang]}</h2><p>{p.stack.join(', ')}</p></section>}
        <p className="next">{ui.next[lang]}: <Link href={`/${lang}/work/${next.slug}`}>{next.name[lang]}</Link></p>
        </div>
      </main>
      <Footer />
    </>
  );
}
