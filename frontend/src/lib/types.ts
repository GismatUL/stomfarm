export const LOCALES = ['az', 'en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'az';

export function isLocale(v: string): v is Locale {
  return (LOCALES as readonly string[]).includes(v);
}

export type Settings = {
  company_name: string;
  legal_name: string;
  founded_year: string;
  brand_year: string;
  logo: string | null;
  logo_mark: string | null;
  hero_title: string;
  hero_text: string;
  slogan: string;
  hero_image: string | null;
  about_text: string[];
  mission: string;
  about_image: string | null;
  logistics_text: string;
  warehouse_image: string | null;
  warehouse_image_2: string | null;
  address: string;
  working_hours: string;
  phones: string[];
  emails: string[];
  map_query: string;
  map_lat: string;
  map_lng: string;
  marketplace_url: string;
  social_instagram: string;
  social_facebook: string;
  social_tiktok: string;
  social_linkedin: string;
  social_youtube: string;
  social_whatsapp: string;
};

export type Stat = { icon: string | null; value: string | null; label: string | null };
export type Card = { icon: string | null; title: string | null; text: string | null };
export type TimelineItem = { year: string | null; title: string | null; text: string | null };

export type BrandDoc = { title: string | null; url: string | null; is_image: boolean };
export type Brand = {
  id: number;
  name: string;
  logo: string | null;
  status: 'current' | 'former' | string;
  country: string | null;
  website: string | null;
  description: string | null;
  since: string | null;
  until: string | null;
  documents: BrandDoc[];
};

export type Partner = { id: number; name: string; logo: string | null; website: string | null; description: string | null };

export type Member = {
  id: number;
  parent_id: number | null;
  name: string | null;
  position: string | null;
  bio: string | null;
  photo: string | null;
  phone: string | null;
  email: string | null;
  leadership: boolean;
};

export type Certificate = {
  id: number;
  title: string | null;
  issuer: string | null;
  number: string | null;
  issued_at: string | null;
  expires_at: string | null;
  image: string | null;
  file: string | null;
};

export type EventItem = {
  id: number;
  slug: string;
  type: 'exhibition' | 'conference' | 'seminar' | 'other' | string;
  title: string | null;
  summary: string | null;
  body: string | null;
  location: string | null;
  date_start: string | null;
  date_end: string | null;
  cover: string | null;
  photos: { url: string | null; title: string | null }[];
};

export type Region = {
  id: number;
  name: string | null;
  address: string | null;
  kind: 'hq' | 'warehouse' | 'region' | string;
  lat: number | null;
  lng: number | null;
  phone: string | null;
};

export type CatalogItem = { id: number; title: string | null; locale: string | null; url: string | null; cover: string | null };

export type SiteData = {
  locale: Locale;
  locales: Locale[];
  settings: Settings;
  stats: Stat[];
  logistics: Stat[];
  values: Card[];
  services: Card[];
  timeline: TimelineItem[];
  brands: Brand[];
  local_partners: Partner[];
  team: Member[];
  certificates: Certificate[];
  events: EventItem[];
  regions: Region[];
  catalogs: CatalogItem[];
  /** true when the Laravel API could not be reached and the built-in brochure content is shown */
  offline?: boolean;
};
