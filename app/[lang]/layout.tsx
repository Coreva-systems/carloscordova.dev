import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '@fontsource-variable/instrument-sans/standard.css';
import '../globals.css';
import { ui } from '@/lib/content';
import { LANGS, SITE, SOCIAL, EMAIL, isLang } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export const viewport: Viewport = { themeColor: '#ffffff' };
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(SITE),
    title: { default: ui.title[lang], template: '%s | Carlos Cordova' },
    description: ui.description[lang],
    authors: [{ name: 'Carlos Cordova', url: SITE }],
    alternates: { canonical: `/${lang}`, languages: { en: '/en', es: '/es', 'x-default': '/en' } },
    openGraph: { type: 'website', siteName: 'Carlos Cordova', locale: lang === 'en' ? 'en_US' : 'es_US', images: [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: ui.title[lang] }] },
    twitter: { card: 'summary_large_image', creator: '@carlosc_dev' },
    icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  };
}

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const person = {
    '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${SITE}/${lang}`, inLanguage: lang, name: ui.title[lang],
    mainEntity: {
      '@type': 'Person', '@id': `${SITE}/#carlos`, name: 'Carlos Cordova', url: SITE, email: EMAIL, description: ui.description[lang],
      jobTitle: 'Software engineer', image: `${SITE}/carlos.webp`, knowsLanguage: ['en', 'es'], sameAs: Object.values(SOCIAL.me.links),
      homeLocation: { '@type': 'City', name: 'Los Angeles, California' },
      worksFor: { '@type': 'Organization', '@id': 'https://www.corevasystems.com/#organization', name: 'Coreva Systems', url: 'https://www.corevasystems.com' },
      alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'UTEL' }, { '@type': 'EducationalOrganization', name: 'AWS Cloud Institute' }],
      hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'AWS Certified Cloud Practitioner' },
      knowsAbout: ['React', 'Next.js', 'Node.js', 'TypeScript', 'AWS', 'React Native', 'PostgreSQL', 'AI engineering'],
    },
  };
  return (
    <html lang={lang}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
