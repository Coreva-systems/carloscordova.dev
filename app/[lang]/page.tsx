import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/Chrome';
import { CloudMap } from '@/components/CloudMap';
import { ContactForm } from '@/components/ContactForm';
import { DemoControl } from '@/components/DemoControl';
import { Stage } from '@/components/Stage';
import { also, path, projects, skills, ui } from '@/lib/content';
import { EMAIL, isLang, VENTURES } from '@/lib/site';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <Header lang={lang} />
      <main id="main">
        <section className="hero wrap">
          <div>
            <h1>{ui.hero[lang]}</h1>
            <p className="lead">{ui.intro[lang]}</p>
            <p className="lead">{ui.open[lang]}</p>
            <p className="actions">
              <a className="btn" href="#work">{ui.seeWork[lang]}</a>
              <a className="btn line" href="#contact">{ui.writeMe[lang]}</a>
            </p>
            <ul className="ventures">
              {(['agency', 'school'] as const).map((v) => <li key={v}><a href={VENTURES[v].href}>{VENTURES[v].name}</a>, {ui[v][lang]}</li>)}
            </ul>
          </div>
          <div className="photo">
            <Image src="/carlos.webp" alt={ui.photoAlt[lang]} width={433} height={577} sizes="420px" preload />
          </div>
        </section>

        <section className="work wrap" id="work">
          <div className="work-head"><h2>{ui.workTitle[lang]}</h2><DemoControl lang={lang} /></div>
          <div className="tiles">
            {projects.map((p) => (
              <article key={p.slug} className={p.tile.full ? 'tile full' : p.tile.wide ? 'tile wide' : 'tile'} style={{ background: p.tile.bg, color: p.tile.fg }}>
                <div className="tile-text">
                  <h3><Link href={`/${lang}/work/${p.slug}`}>{p.name[lang]}</Link></h3>
                  {p.coreva && <p className="by">{ui.by[lang]}</p>}
                  <p>{p.line[lang]}</p>
                  <p className="status">{p.status[lang]}</p>
                </div>
                {p.art && <Image className="art" src={p.art} alt="" width={400} height={340} unoptimized />}
                {p.demo || p.shot ? (
                  <Stage p={p} lang={lang} />
                ) : p.points ? (
                  <ul className="points">{p.points.map((s) => <li key={s.en}>{s[lang]}</li>)}</ul>
                ) : (
                  <ol className="flow">{p.flow?.map((s) => <li key={s.en}>{s[lang]}</li>)}</ol>
                )}
              </article>
            ))}
          </div>
          <h3 className="also-title">{ui.also[lang]}</h3>
          <ul className="also">
            {also.map((a) => <li key={a.name}><a href={a.href}>{a.name}</a><span>{a.body[lang]}</span></li>)}
          </ul>
        </section>

        <section className="cloud" id="cloud">
          <div className="wrap">
            <h2>{ui.cloudTitle[lang]}</h2>
            <p className="lead">{ui.cloudBody[lang]}</p>
            <CloudMap lang={lang} />
            <p>{ui.cloudUse[lang]} <a href="https://github.com/cordovacarlos22/aci-capstone-01-Customer-Onboarding-App">{ui.cloudLink[lang]}</a></p>
          </div>
        </section>

        <section className="about wrap" id="about">
          <div className="about-text">
            <h2>{ui.aboutTitle[lang]}</h2>
            {ui.aboutBody.map((p) => <p key={p.en}>{p[lang]}</p>)}
          </div>
          <div>
            <h3>{ui.pathTitle[lang]}</h3>
            <dl>{path.map((p) => <div key={p.title.en}><dt>{p.title[lang]}</dt><dd>{p.body[lang]}</dd></div>)}</dl>
          </div>
          <div>
            <h3>{ui.skillsTitle[lang]}</h3>
            <dl>{skills.map((s) => <div key={s.title.en}><dt>{s.title[lang]}</dt><dd>{s.list}</dd></div>)}</dl>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div>
              <h2>{ui.contactTitle[lang]}</h2>
              <p className="lead">{ui.contactBody[lang]} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </div>
            <ContactForm lang={lang} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
