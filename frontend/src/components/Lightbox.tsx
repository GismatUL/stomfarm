'use client';

import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon';

type Photo = { url: string | null; title: string | null };
type Labels = { close: string; prev: string; next: string };

export default function Lightbox({ photos, labels, altBase }: { photos: Photo[]; labels: Labels; altBase: string }) {
  const list = photos.filter((p): p is { url: string; title: string | null } => !!p.url);
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, step]);

  if (!list.length) return null;

  return (
    <>
      <div className="thumbs">
        {list.map((p, i) => (
          <button key={p.url + i} type="button" onClick={() => setIndex(i)} aria-label={`${altBase} — ${i + 1}`}>
            <img src={p.url} alt={p.title || `${altBase} ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={altBase} onClick={close}>
          <img src={list[index].url} alt={list[index].title || `${altBase} ${index + 1}`} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="x" onClick={close} aria-label={labels.close}><Icon name="close" /></button>
          {list.length > 1 && (
            <>
              <button type="button" className="pv" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={labels.prev}><Icon name="left" /></button>
              <button type="button" className="nx" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={labels.next}><Icon name="right" /></button>
            </>
          )}
        </div>
      )}
    </>
  );
}
