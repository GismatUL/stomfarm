import Link from 'next/link';
import { t } from '@/lib/i18n';
import { formatPhone, telHref } from '@/lib/format';
import type { SiteData } from '@/lib/types';

export default function Footer({ site }: { site: SiteData }) {
  const { locale: l, settings: s } = site;
  const base = `/${l}`;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div className="col" style={{ gap: 14 }}>
            {s.logo && (
              <div className="logo-box">
                <img src={s.logo} alt={s.company_name} />
              </div>
            )}
            {s.slogan && <p style={{ margin: 0, lineHeight: 1.6 }}>{s.slogan}</p>}
          </div>
          <nav className="col" aria-label={t(l, 'footer_company')}>
            <strong>{t(l, 'footer_company')}</strong>
            <Link href={`${base}#about`}>{t(l, 'nav_about')}</Link>
            <Link href={`${base}/team`}>{t(l, 'team_all')}</Link>
            <Link href={`${base}/events`}>{t(l, 'nav_events')}</Link>
          </nav>
          <nav className="col" aria-label={t(l, 'footer_partnership')}>
            <strong>{t(l, 'footer_partnership')}</strong>
            <Link href={`${base}/brands`}>{t(l, 'brands_eyebrow')}</Link>
            <Link href={`${base}/brands#local`}>{t(l, 'local_title')}</Link>
            <Link href={`${base}/brands#certificates`}>{t(l, 'nav_certificates')}</Link>
          </nav>
          <div className="col">
            <strong>{t(l, 'nav_contact')}</strong>
            {s.phones.map((p) => (
              <a key={p} href={telHref(p)}>{formatPhone(p)}</a>
            ))}
            {s.emails.map((e) => (
              <a key={e} href={`mailto:${e}`}>{e}</a>
            ))}
            {s.address && <span>{s.address}</span>}
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} {s.legal_name || s.company_name}. {t(l, 'footer_rights')}</span>
          {s.marketplace_url && (
            <a href={s.marketplace_url} target="_blank" rel="noopener">Dentalshop Marketplace →</a>
          )}
        </div>
      </div>
    </footer>
  );
}
