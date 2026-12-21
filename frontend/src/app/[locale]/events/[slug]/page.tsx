import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Lightbox from '@/components/Lightbox';
import { getSite } from '@/lib/api';
import { eventDates, t, typeLabels } from '@/lib/i18n';
import { LOCALES, isLocale } from '@/lib/types';

export async function generateStaticParams() {
  const all = await Promise.all(LOCALES.map(async (locale) => (await getSite(locale)).events.map((e) => ({ locale, slug: e.slug }))));
  return all.flat();
}

type Params = { params: Promise<{ locale: string; slug: string }> };

async function load({ params }: Params) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;
  const site = await getSite(locale);
  const event = site.events.find((e) => e.slug === slug);
  return event ? { l: locale, event } : null;
}

export async function generateMetadata(p: Params): Promise<Metadata> {
  const r = await load(p);
  if (!r) return {};
  return {
    title: r.event.title ?? undefined,
    description: r.event.summary ?? undefined,
    alternates: { canonical: `/${r.l}/events/${r.event.slug}` },
    openGraph: r.event.cover ? { images: [{ url: r.event.cover }] } : undefined,
  };
}

export default async function EventPage(p: Params) {
  const r = await load(p);
  if (!r) notFound();
  const { l, event: e } = r;
  const types = typeLabels(l);

  return (
    <>
      <section className="page-hero dark">
        <div className="wrap stack" style={{ gap: 14 }}>
          <nav className="crumbs" aria-label="breadcrumb">
            <Link href={`/${l}`}>{t(l, 'home')}</Link> / <Link href={`/${l}/events`}>{t(l, 'nav_events')}</Link>
          </nav>
          <p className="eb on-dark">{types[e.type] ?? e.type}</p>
          <h1 className="d h1-page">{e.title}</h1>
          <p className="lead" style={{ fontSize: 18 }}>{[eventDates(e.date_start, e.date_end, l), e.location].filter(Boolean).join(' · ')}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap stack" style={{ gap: 32 }}>
          {e.cover && <img className="photo" src={e.cover} alt="" style={{ maxHeight: 560, borderRadius: 18 }} />}
          {(e.summary || e.body) && (
            <div className="stack" style={{ gap: 16, maxWidth: 780 }}>
              {e.summary && <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--navy)' }}>{e.summary}</p>}
              {e.body && <div style={{ whiteSpace: 'pre-line', fontSize: 16, lineHeight: 1.7 }}>{e.body}</div>}
            </div>
          )}
          {e.photos.length > 0 && (
            <div className="stack" style={{ gap: 16 }}>
              <h2 className="d" style={{ fontSize: 30, color: 'var(--navy)' }}>{t(l, 'gallery')}</h2>
              <Lightbox photos={e.photos} altBase={e.title ?? ''} labels={{ close: t(l, 'close'), prev: t(l, 'prev'), next: t(l, 'next') }} />
            </div>
          )}
          <Link href={`/${l}/events`} className="more"><Icon name="left" size={18} strokeWidth={2} /> {t(l, 'back_events')}</Link>
        </div>
      </section>
    </>
  );
}
