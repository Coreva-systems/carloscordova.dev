import Image from 'next/image';
import Link from 'next/link';
import { ui } from '@/lib/content';
import { EMAIL, SOCIAL, type Lang } from '@/lib/site';

export function Header({ lang, path = '' }: { lang: Lang; path?: string }) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  return (
    <header className="top"><div className="wrap">
      <a className="skip" href="#main">{ui.skip[lang]}</a>
      <Link className="me" href={`/${lang}`}><Image src="/mark.png" alt="" width={36} height={36} unoptimized />Carlos Cordova</Link>
      <nav aria-label="Main">
        <Link href={`/${lang}#work`}>{ui.work[lang]}</Link>
        <Link href={`/${lang}#cloud`}>{ui.cloud[lang]}</Link>
        <Link href={`/${lang}#about`}>{ui.about[lang]}</Link>
        <Link href={`/${lang}#contact`}>{ui.contact[lang]}</Link>
        <Link href={`/${other}${path}`} hrefLang={other} lang={other}>{ui.other[lang]}</Link>
      </nav>
    </div></header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        {Object.values(SOCIAL).map((s) => (
          <div key={s.name}>
            <p>{s.name}</p>
            <ul>
              {Object.entries(s.links).map(([site, href]) => <li key={site}><a href={href} aria-label={`${s.name}, ${site}`}>{site}</a></li>)}
            </ul>
          </div>
        ))}
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </footer>
  );
}
