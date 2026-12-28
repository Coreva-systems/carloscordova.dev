import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
export default (): MetadataRoute.Robots => ({ rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE}/sitemap.xml` });
