import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/api';
import { SITE_URL } from '@/lib/site-url';
import { LOCALES } from '@/lib/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/team', '/brands', '/events'];
  const site = await getSite('az').catch(() => null);
  const events = site?.events.map((e) => `/events/${e.slug}`) ?? [];

  return [...pages, ...events].flatMap((path) =>
    LOCALES.map((l) => ({
      url: `${SITE_URL}/${l}${path}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((x) => [x, `${SITE_URL}/${x}${path}`])) },
    })),
  );
}
