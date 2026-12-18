'use client';

import { useState } from 'react';
import type { Member } from '@/lib/types';

type Labels = { title: string; all: string; lead: string; staff: string };

export default function TeamDirectory({ team, labels }: { team: Member[]; labels: Labels }) {
  const [filter, setFilter] = useState<'all' | 'lead' | 'staff'>('all');
  const shown = team.filter((m) => filter === 'all' || (filter === 'lead' ? m.leadership : !m.leadership));
  const hasBoth = team.some((m) => m.leadership) && team.some((m) => !m.leadership);

  return (
    <>
      <div className="head-row">
        <h2 className="d h2">{labels.title}</h2>
        {hasBoth && (
          <div className="filter" role="group" aria-label={labels.title}>
            {(['all', 'lead', 'staff'] as const).map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {labels[f]}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid g-auto-200" style={{ gap: 28 }}>
        {shown.map((m) => (
          <article key={m.id} className="team-card">
            {m.photo ? (
              <img className="photo round" src={m.photo} alt={m.name ?? ''} style={{ aspectRatio: '1 / 1' }} loading="lazy" />
            ) : (
              <div className="photo round" style={{ aspectRatio: '1 / 1' }} />
            )}
            <div>
              <div className="n" style={{ fontSize: 18 }}>{m.name}</div>
              <div className="p">{m.position}</div>
              {(m.phone || m.email) && (
                <div style={{ fontSize: 14, marginTop: 6, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {m.phone && <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`}>{m.phone}</a>}
                  {m.email && <a href={`mailto:${m.email}`}>{m.email}</a>}
                </div>
              )}
              {m.bio && <p className="muted" style={{ fontSize: 14, margin: '8px 0 0', lineHeight: 1.5 }}>{m.bio}</p>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
