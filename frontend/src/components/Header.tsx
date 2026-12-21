'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import type { Locale } from '@/lib/types';

type Props = {
  locale: Locale;
  locales: Locale[];
  logo: string | null;
  companyName: string;
  phone: string | null;
  email: string | null;
  address: string;
  catalogUrl: string | null;
  labels: Record<'about' | 'brands' | 'team' | 'events' | 'certificates' | 'contact' | 'catalog' | 'lang' | 'menu', string>;
};

export default function Header({ locale, locales, logo, companyName, phone, email, address, catalogUrl, labels }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const rest = pathname.replace(/^\/(az|en|ru)(?=\/|$)/, '');
  const base = `/${locale}`;
  const links = [
    { href: `${base}#about`, label: labels.about, match: null },
    { href: `${base}/brands`, label: labels.brands, match: '/brands' },
    { href: `${base}/team`, label: labels.team, match: '/team' },
    { href: `${base}/events`, label: labels.events, match: '/events' },
    { href: `${base}/brands#certificates`, label: labels.certificates, match: null },
    { href: `${base}#contact`, label: labels.contact, match: null },
  ];
  const isCurrent = (m: string | null) => (m && rest.startsWith(m) ? 'page' : undefined);
  const catalogHref = catalogUrl ?? `${base}#catalog`;

  return (
    <div className="site-top">
      <div className="topbar">
        <div className="wrap">
          <div className="contacts">
            {phone && <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>}
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {address && <span>{address}</span>}
          </div>
          <nav className="langs" aria-label={labels.lang}>
            {locales.map((l) => (
              <Link key={l} href={`/${l}${rest}`} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}>
                {l.toUpperCase()}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href={base} className="logo" aria-label={companyName}>
            {logo ? <img src={logo} alt={companyName} width={160} height={60} /> : <span className="d h3">{companyName}</span>}
          </Link>
          <nav className="nav" aria-label={labels.menu}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isCurrent(l.match)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn-navy btn-sm cat-btn" href={catalogHref} {...(catalogUrl ? { target: '_blank', rel: 'noopener' } : {})}>
            <Icon name="download" size={18} strokeWidth={2} />
            {labels.catalog}
          </a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" aria-label={labels.menu} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
        <nav id="mobile-nav" className={`mobile-nav${open ? ' open' : ''}`} aria-label={labels.menu}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isCurrent(l.match)} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a className="btn btn-navy" href={catalogHref} {...(catalogUrl ? { target: '_blank', rel: 'noopener' } : {})}>
            <Icon name="download" size={18} strokeWidth={2} />
            {labels.catalog}
          </a>
        </nav>
      </header>
    </div>
  );
}
