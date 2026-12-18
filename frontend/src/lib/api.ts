import 'server-only';
import { cache } from 'react';
import { fallbackSite } from './fallback';
import type { Locale, SiteData } from './types';

export const SITE_TAG = 'site';

const API_URL = (process.env.API_URL || '').replace(/\/+$/, '');

/**
 * All site content in one language, from the Laravel API (cached; refreshed by /api/revalidate or every 5 minutes).
 * Without API_URL the site runs on the brochure content shipped in src/data/content.json.
 */
export const getSite = cache(async (locale: Locale): Promise<SiteData> => {
  if (!API_URL) return fallbackSite(locale);

  // With API_URL set, an API error is thrown on purpose: Next.js then keeps serving the last good
  // version of the page instead of replacing it with the built-in brochure content.
  const res = await fetch(`${API_URL}/api/site/${locale}`, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 300, tags: [SITE_TAG] },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`StomFarm API answered ${res.status} for /api/site/${locale}`);
  return (await res.json()) as SiteData;
});

export function apiUrl(): string {
  return API_URL;
}
