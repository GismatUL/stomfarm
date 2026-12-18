import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSite } from '@/lib/api';
import { HTML_LANG, t } from '@/lib/i18n';
import { formatPhone } from '@/lib/format';
import { SITE_URL } from '@/lib/site-url';
import { LOCALES, isLocale, type Locale } from '@/lib/types';

export const revalidate = 300;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: '#13285E' };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const site = await getSite(locale);
  const name = site.settings.company_name || 'StomFarm';
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${name} — ${site.settings.hero_title}`, template: `%s — ${name}` },
    description: t(locale, 'meta_description'),
    alternates: { canonical: `/${locale}`, languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])) },
    openGraph: {
      type: 'website',
      siteName: name,
      locale,
      images: site.settings.hero_image ? [{ url: site.settings.hero_image }] : undefined,
    },
    icons: site.settings.logo_mark ? { icon: site.settings.logo_mark } : undefined,
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const site = await getSite(locale);
  const s = site.settings;
  const catalog = site.catalogs.find((c) => c.locale === locale && c.url) ?? site.catalogs.find((c) => c.url);

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: s.legal_name || s.company_name,
    url: `${SITE_URL}/${locale}`,
    logo: s.logo ?? undefined,
    foundingDate: s.founded_year || undefined,
    email: s.emails[0],
    telephone: s.phones[0],
    address: s.address ? { '@type': 'PostalAddress', streetAddress: s.address, addressCountry: 'AZ' } : undefined,
    sameAs: [s.social_instagram, s.social_facebook, s.social_tiktok, s.social_linkedin, s.social_youtube].filter(Boolean),
  };

  return (
    <html lang={HTML_LANG[locale]}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">{locale === 'az' ? 'Məzmuna keç' : locale === 'ru' ? 'К содержанию' : 'Skip to content'}</a>
        {site.offline && process.env.NODE_ENV !== 'production' && (
          <div className="notice">API_URL is not set or unreachable — showing the built-in brochure content.</div>
        )}
        <Header
          locale={locale}
          locales={site.locales?.length ? site.locales : [...LOCALES]}
          logo={s.logo}
          companyName={s.company_name}
          phone={s.phones[0] ? formatPhone(s.phones[0]) : null}
          email={s.emails[0] ?? null}
          address={s.address}
          catalogUrl={catalog?.url ?? null}
          labels={{
            about: t(locale, 'nav_about'),
            brands: t(locale, 'nav_brands'),
            team: t(locale, 'nav_team'),
            events: t(locale, 'nav_events'),
            certificates: t(locale, 'nav_certificates'),
            contact: t(locale, 'nav_contact'),
            catalog: t(locale, 'catalog_btn'),
            lang: t(locale, 'lang'),
            menu: t(locale, 'menu'),
          }}
        />
        <main id="main">{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
