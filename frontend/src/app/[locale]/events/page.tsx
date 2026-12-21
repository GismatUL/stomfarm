import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EventsGrid from '@/components/EventsGrid';
import Lightbox from '@/components/Lightbox';
import { getSite } from '@/lib/api';
import { eventDates, t, typeLabels } from '@/lib/i18n';
import { isLocale } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: t(locale, 'events_page_title'), description: t(locale, 'events_page_text'), alternates: { canonical: `/${locale}/events` } };
}

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale;
  const site = await getSite(l);
  const [latest] = site.events;
  const types = typeLabels(l);

  return (
    <>
      <section className="page-hero dark">
        <div className="wrap stack" style={{ gap: 14 }}>
          <nav className="crumbs" aria-label="breadcrumb"><Link href={`/${l}`}>{t(l, 'home')}</Link> / {t(l, 'nav_events')}</nav>
          <h1 className="d h1-page">{t(l, 'events_page_title')}</h1>
          <p className="lead" style={{ fontSize: 18 }}>{t(l, 'events_page_text')}</p>
        </div>
      </section>

      {!latest && (
        <section className="section"><div className="wrap"><p className="empty">{t(l, 'empty_events')}</p></div></section>
      )}

      {latest && (
        <section className="section" style={{ padding: '64px 0' }}>
          <div className="wrap grid g-split center">
            <Link href={`/${l}/events/${latest.slug}`}>
              {latest.cover ? (
                <img className="photo" src={latest.cover} alt="" style={{ aspectRatio: '16 / 10', borderRadius: 14 }} />
              ) : (
                <div className="photo" style={{ aspectRatio: '16 / 10', borderRadius: 14 }} />
              )}
            </Link>
            <div className="stack" style={{ gap: 16 }}>
              <p className="eb">{t(l, 'latest_event')} · {types[latest.type] ?? latest.type}</p>
              <h2 className="d" style={{ fontSize: 40, color: 'var(--navy)' }}>
                <Link href={`/${l}/events/${latest.slug}`}>{latest.title}</Link>
              </h2>
              <span style={{ fontWeight: 600, color: 'var(--navy)' }}>{[eventDates(latest.date_start, latest.date_end, l), latest.location].filter(Boolean).join(' · ')}</span>
              {latest.summary && <p className="lead" style={{ fontSize: 16 }}>{latest.summary}</p>}
              {latest.photos.length > 1 && (
                <Lightbox photos={latest.photos.slice(0, 4)} altBase={latest.title ?? ''} labels={{ close: t(l, 'close'), prev: t(l, 'prev'), next: t(l, 'next') }} />
              )}
            </div>
          </div>
        </section>
      )}

      {site.events.length > 1 && (
        <section className="section tint" style={{ padding: '64px 0 88px' }}>
          <div className="wrap">
            <EventsGrid events={site.events} locale={l} labels={{ title: t(l, 'all_events'), all: t(l, 'filter_all'), types }} />
          </div>
        </section>
      )}
    </>
  );
}
