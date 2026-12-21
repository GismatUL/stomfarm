'use client';

import { useState } from 'react';
import Icon from './Icon';
import type { Brand } from '@/lib/types';

type Labels = Record<'current' | 'official' | 'since' | 'country' | 'site' | 'docs' | 'noDocs' | 'open', string>;

export default function BrandExplorer({ brands, labels }: { brands: Brand[]; labels: Labels }) {
  const [picked, setPicked] = useState(0);
  if (!brands.length) return null;
  const sel = brands[Math.min(picked, brands.length - 1)];
  const firstDoc = sel.documents.find((d) => d.url);

  return (
    <div className="explorer">
      <div className="list">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <h2 className="eb" style={{ fontSize: 13 }}>{labels.current}</h2>
          <span className="count">{brands.length}</span>
        </div>
        <div className="grid g-auto-200 logos-2" style={{ gap: 12 }}>
          {brands.map((b, i) => (
            <button key={b.id} type="button" className="brand-btn" aria-pressed={i === picked} onClick={() => setPicked(i)} aria-label={b.name}>
              {b.logo ? <img src={b.logo} alt="" /> : <span className="d" style={{ fontSize: 20, color: 'var(--navy)' }}>{b.name}</span>}
            </button>
          ))}
        </div>
      </div>
      <aside className="card brand-panel" aria-live="polite" aria-label={sel.name}>
        <div className="logo">{sel.logo ? <img src={sel.logo} alt={sel.name} /> : <span className="d h3">{sel.name}</span>}</div>
        <div className="stack" style={{ gap: 6 }}>
          <h3 className="d" style={{ fontSize: 28, color: 'var(--navy)' }}>{sel.name}</h3>
          <span className="badge-ok">
            <Icon name="check" size={16} strokeWidth={2.4} />
            {labels.official}{sel.since ? ` · ${labels.since.replace('{year}', sel.since)}` : ''}
          </span>
        </div>
        {(sel.country || sel.website) && (
          <dl>
            {sel.country && (<><dt>{labels.country}</dt><dd>{sel.country}</dd></>)}
            {sel.website && (
              <><dt>{labels.site}</dt><dd><a href={sel.website} target="_blank" rel="noopener">{sel.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></dd></>
            )}
          </dl>
        )}
        {sel.description && <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{sel.description}</p>}
        <div className="stack" style={{ gap: 10 }}>
          <strong style={{ fontSize: 14, color: 'var(--navy)' }}>{labels.docs}</strong>
          {firstDoc?.is_image && firstDoc.url && (
            <a href={firstDoc.url} target="_blank" rel="noopener"><img className="doc-preview" src={firstDoc.url} alt={firstDoc.title || labels.docs} /></a>
          )}
          {sel.documents.length === 0 && <p className="muted" style={{ margin: 0, fontSize: 14 }}>{labels.noDocs}</p>}
          {sel.documents.map((d, i) =>
            d.url ? (
              <a key={d.url + i} className="btn btn-navy btn-sm" href={d.url} target="_blank" rel="noopener">
                <Icon name={d.is_image ? 'external' : 'file'} size={18} strokeWidth={2} />
                {d.title || labels.open}
              </a>
            ) : null,
          )}
        </div>
      </aside>
    </div>
  );
}
