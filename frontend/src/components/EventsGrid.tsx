'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { EventItem, Locale } from '@/lib/types';
import { eventDates } from '@/lib/i18n';

type Labels = { title: string; all: string; types: Record<string, string> };

export default function EventsGrid({ events, locale, labels }: { events: EventItem[]; locale: Locale; labels: Labels }) {
  const types = Array.from(new Set(events.map((e) => e.type)));
  const [filter, setFilter] = useState<string>('all');
  const shown = events.filter((e) => filter === 'all' || e.type === filter);

  return (
    <>
      <div className="head-row" style={{ marginBottom: 28 }}>
        <h2 className="d" style={{ fontSize: 34, color: 'var(--navy)' }}>{labels.title}</h2>
        {types.length > 1 && (
          <div className="filter" role="group" aria-label={labels.title}>
            <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{labels.all}</button>
            {types.map((tp) => (
              <button key={tp} type="button" aria-pressed={filter === tp} onClick={() => setFilter(tp)}>
                {labels.types[tp] ?? tp}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid g-auto-320" style={{ gap: 24 }}>
        {shown.map((e) => (
          <Link key={e.id} href={`/${locale}/events/${e.slug}`} className="event-card">
            {e.cover ? <img className="img" src={e.cover} alt="" loading="lazy" style={{ background: 'var(--slot)' }} /> : <div className="img" style={{ background: 'var(--slot)' }} />}
            <span className="meta">
              {[labels.types[e.type] ?? e.type, eventDates(e.date_start, e.date_end, locale), e.location].filter(Boolean).join(' · ')}
            </span>
            <span className="t">{e.title}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
