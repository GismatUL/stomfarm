import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BrandExplorer from '@/components/BrandExplorer';
import Icon from '@/components/Icon';
import { getSite } from '@/lib/api';
import { formatDate, t } from '@/lib/i18n';
import { isLocale } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: t(locale, 'brands_page_title'), description: t(locale, 'brands_page_text'), alternates: { canonical: `/${locale}/brands` } };
}

export default async function BrandsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale;
  const site = await getSite(l);
  const current = site.brands.filter((b) => b.status !== 'former');
  const former = site.brands.filter((b) => b.status === 'former');

  return (
    <>
      <section className="page-hero">
        <div className="wrap stack" style={{ gap: 14 }}>
          <nav className="crumbs" aria-label="breadcrumb"><Link href={`/${l}`}>{t(l, 'home')}</Link> / {t(l, 'nav_brands')}</nav>
          <h1 className="d h1-page">{t(l, 'brands_page_title')}</h1>
          <p className="lead" style={{ fontSize: 18 }}>{t(l, 'brands_page_text')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56, paddingBottom: 72 }}>
        <div className="wrap">
          <BrandExplorer
            brands={current}
            labels={{
              current: t(l, 'brands_current'), official: t(l, 'brand_official'), since: t(l, 'brand_since'),
              country: t(l, 'brand_country'), site: t(l, 'brand_site'), docs: t(l, 'brand_docs'),
              noDocs: t(l, 'brand_no_docs'), open: t(l, 'open_doc'),
            }}
          />
        </div>
      </section>

      <section className="section tint" style={{ padding: '72px 0' }}>
        <div className="wrap grid g-split">
          <div className="stack" style={{ gap: 18 }}>
            <div className="stack" style={{ gap: 8 }}>
              <p className="eb">{t(l, 'eb_history')}</p>
              <h2 className="d" style={{ fontSize: 34, color: 'var(--navy)' }}>{t(l, 'former_page_title')}</h2>
              <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{t(l, 'former_page_text')}</p>
            </div>
            {former.length ? (
              <div className="grid g-auto-150" style={{ gap: 12 }}>
                {former.map((b) => (
                  <div key={b.id} className="stack" style={{ gap: 8 }}>
                    <div className="logo-card faded" style={{ height: 84 }}>
                      {b.logo ? <img src={b.logo} alt={b.name} style={{ maxHeight: 52 }} loading="lazy" /> : <span>{b.name}</span>}
                    </div>
                    <span className="muted" style={{ fontSize: 12, textAlign: 'center' }}>
                      {b.name}{b.since || b.until ? ` · ${[b.since, b.until].filter(Boolean).join('–')}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty" style={{ margin: 0, background: '#fff' }}>{t(l, 'empty_partners')}</p>
            )}
          </div>
          <div id="local" className="stack" style={{ gap: 18 }}>
            <div className="stack" style={{ gap: 8 }}>
              <p className="eb">{t(l, 'eb_local')}</p>
              <h2 className="d" style={{ fontSize: 34, color: 'var(--navy)' }}>{t(l, 'local_title')}</h2>
              <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{t(l, 'local_page_text')}</p>
            </div>
            {site.local_partners.length ? (
              <div className="grid g-auto-150" style={{ gap: 12 }}>
                {site.local_partners.map((p) => {
                  const inner = (
                    <>
                      <div className="logo-card" style={{ height: 84 }}>
                        {p.logo ? <img src={p.logo} alt="" style={{ maxHeight: 52 }} loading="lazy" /> : <Icon name="users" />}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, textAlign: 'center', color: 'var(--navy)' }}>{p.name}</span>
                    </>
                  );
                  return p.website ? (
                    <a key={p.id} href={p.website} target="_blank" rel="noopener" className="stack" style={{ gap: 8 }} title={p.description ?? p.name}>{inner}</a>
                  ) : (
                    <div key={p.id} className="stack" style={{ gap: 8 }} title={p.description ?? p.name}>{inner}</div>
                  );
                })}
              </div>
            ) : (
              <p className="empty" style={{ margin: 0, background: '#fff' }}>{t(l, 'empty_partners')}</p>
            )}
          </div>
        </div>
      </section>

      <section id="certificates" className="section" style={{ paddingTop: 80 }}>
        <div className="wrap">
          <div className="head" style={{ marginBottom: 28 }}>
            <p className="eb">{t(l, 'certs_eyebrow')}</p>
            <h2 className="d h2">{t(l, 'certs_title')}</h2>
            <p className="lead">{t(l, 'certs_page_text')}</p>
          </div>
          {site.certificates.length ? (
            <div className="grid g-auto-260" style={{ gap: 20 }}>
              {site.certificates.map((c) => {
                const href = c.file ?? c.image;
                return (
                  <article key={c.id} className="card cert-card">
                    {c.image ? <img className="img" src={c.image} alt="" loading="lazy" /> : <div className="img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--navy)' }}><Icon name="file" size={40} /></div>}
                    <strong style={{ color: 'var(--navy)', fontSize: 15 }}>{c.title}</strong>
                    <span className="muted" style={{ fontSize: 13 }}>
                      {[c.issuer, c.number ? `№ ${c.number}` : null, formatDate(c.issued_at, l)].filter(Boolean).join(' · ')}
                    </span>
                    {href && <a href={href} target="_blank" rel="noopener" className="more" style={{ fontSize: 14 }}>{t(l, 'view_download')} <Icon name="arrow" size={16} strokeWidth={2} /></a>}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty">{t(l, 'empty_certs')}</p>
          )}
        </div>
      </section>
    </>
  );
}
