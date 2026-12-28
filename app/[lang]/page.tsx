import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/Chrome';
import { CloudMap } from '@/components/CloudMap';
import { ContactForm } from '@/components/ContactForm';
import { DemoControl } from '@/components/DemoControl';
import { Latest } from '@/components/Latest';
import { ProjectGrid } from '@/components/ProjectGrid';
import { Slide, Tile } from '@/components/Tile';
import { CopyEmail } from '@/components/CopyEmail';
import { Tour } from '@/components/Tour';
import { also, path, projects, skills, tour, ui } from '@/lib/content';
import { EMAIL, isLang, VENTURES } from '@/lib/site';

/** Rebuilt at most once an hour, so the latest work stays current without a new deploy. */
export const revalidate = 3600;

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
              <a className="btn" href="#tour">{ui.seeWork[lang]}</a>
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

        <Tour
          lang={lang}
          control={<DemoControl lang={lang} />}
          slides={projects.filter((p) => tour.includes(p.slug)).map((p) => ({ slug: p.slug, name: p.name[lang], bg: p.tile.bg, fg: p.tile.fg, body: <Slide p={p} lang={lang} /> }))}
        />

        <Latest lang={lang} />

        <section className="work wrap" id="work">
          <h2>{ui.workTitle[lang]}</h2>
          <ProjectGrid
            lang={lang}
            control={<DemoControl lang={lang} />}
            items={projects.map((p) => ({
              slug: p.slug, tags: p.tags, size: p.tile.full ? 'full' : p.tile.wide ? 'wide' : '', bg: p.tile.bg, fg: p.tile.fg,
              body: <Tile p={p} lang={lang} />,
            }))}
          />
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
              <CopyEmail lang={lang} />
            </div>
            <ContactForm lang={lang} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
