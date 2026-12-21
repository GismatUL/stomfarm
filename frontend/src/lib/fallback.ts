import content from '@/data/content.json';
import type { Locale, SiteData, Settings } from './types';

/**
 * The brochure content shipped with the site (copy of backend/database/seeders/data/content.json),
 * shaped like the API answer. Used when API_URL is empty or the backend cannot be reached.
 */
type Tr = Partial<Record<Locale, string>>;
type TrLines = Partial<Record<Locale, string[]>>;

const pick = (v: unknown, locale: Locale): string => {
  if (typeof v === 'string') return v;
  if (v && typeof v === 'object') {
    const t = v as Tr;
    return (t[locale] && t[locale]!.trim()) || t.az || '';
  }
  return '';
};

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Catalogue PDFs are copied into public/fallback/catalog only by the GitHub Pages build (see .github/workflows/pages.yml).
const WITH_CATALOGS = process.env.NEXT_PUBLIC_FALLBACK_CATALOGS === 'true';

const img = (path: string | null | undefined) =>
  path ? (path.startsWith('catalog/') && !WITH_CATALOGS ? null : `${BASE}/fallback/${path}`) : null;

export function fallbackSite(locale: Locale): SiteData {
  const c = content as Record<string, any>;
  const s = c.settings as Record<string, any>;
  const lines = (v: TrLines) => (v[locale]?.length ? v[locale]! : v.az ?? []);

  const settings: Settings = {
    company_name: s.company_name,
    legal_name: s.legal_name,
    founded_year: s.founded_year,
    brand_year: s.brand_year,
    logo: img(s.logo),
    logo_mark: img(s.logo_mark),
    hero_title: pick(s.hero_title, locale),
    hero_text: pick(s.hero_text, locale),
    slogan: pick(s.slogan, locale),
    hero_image: img(s.hero_image),
    about_text: lines(s.about_text),
    mission: pick(s.mission, locale),
    about_image: img(s.about_image),
    logistics_text: pick(s.logistics_text, locale),
    warehouse_image: img(s.warehouse_image),
    warehouse_image_2: img(s.warehouse_image_2),
    address: pick(s.address, locale),
    working_hours: pick(s.working_hours, locale),
    phones: s.phones,
    emails: s.emails,
    map_query: s.map_query,
    map_lat: s.map_lat,
    map_lng: s.map_lng,
    marketplace_url: s.marketplace_url,
    social_instagram: s.social_instagram,
    social_facebook: s.social_facebook,
    social_tiktok: s.social_tiktok,
    social_linkedin: s.social_linkedin,
    social_youtube: s.social_youtube,
    social_whatsapp: s.social_whatsapp,
  };

  const ids = new Map<string, number>();
  (c.team as any[]).forEach((m, i) => ids.set(m.key, i + 1));

  return {
    locale,
    locales: ['az', 'en', 'ru'],
    offline: true,
    settings,
    stats: (c.stats as any[]).map((x) => ({ icon: null, value: x.value, label: pick(x.label, locale) })),
    logistics: (c.logistics as any[]).map((x) => ({ icon: x.icon, value: x.value, label: pick(x.title, locale) })),
    values: (c.values as any[]).map((x) => ({ icon: x.icon, title: pick(x.title, locale), text: pick(x.text, locale) })),
    services: (c.services as any[]).map((x) => ({ icon: x.icon, title: pick(x.title, locale), text: pick(x.text, locale) })),
    timeline: (c.timeline as any[]).map((x) => ({ year: x.year || null, title: pick(x.title, locale), text: pick(x.text, locale) })),
    brands: (c.brands as any[]).map((b, i) => ({
      id: i + 1, name: b.name, logo: img(b.logo), status: b.status, country: null, website: null,
      description: null, since: null, until: null, documents: [],
    })),
    local_partners: [],
    team: (c.team as any[]).map((m, i) => ({
      id: i + 1,
      parent_id: m.parent ? ids.get(m.parent) ?? null : null,
      name: pick(m.name, locale),
      position: pick(m.position, locale),
      bio: null,
      photo: img(m.photo),
      phone: null,
      email: null,
      leadership: !!m.leadership,
    })),
    certificates: [],
    events: [],
    regions: (c.regions as any[]).map((r, i) => ({
      id: i + 1, name: pick(r.name, locale), address: pick(r.address, locale), kind: r.kind, lat: r.lat, lng: r.lng, phone: null,
    })),
    catalogs: WITH_CATALOGS
      ? (c.catalogs as any[]).map((x, i) => ({ id: i + 1, title: pick(x.title, locale), locale: x.locale, url: img(x.file), cover: img(x.cover) }))
      : [],
  };
}
