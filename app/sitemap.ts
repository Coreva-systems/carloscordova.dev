import type { MetadataRoute } from 'next';
import { projects } from '@/lib/content';
import { LANGS, SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...projects.map((p) => `/work/${p.slug}`)].flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      alternates: { languages: { en: `${SITE}/en${path}`, es: `${SITE}/es${path}` } },
    })),
  );
}
