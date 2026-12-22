import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSite } from '@/lib/api';
import { t } from '@/lib/i18n';
import { isLocale, type Member } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: t(locale, 'team_page_title'), description: t(locale, 'team_page_text'), alternates: { canonical: `/${locale}/team` } };
}

function Node({ m }: { m: Member }) {
  return (
    <div className="node">
      {m.photo ? <img src={m.photo} alt="" /> : <span className="photo round" style={{ width: 56, height: 56, flex: 'none' }} />}
      <div>
        <div className="n">{m.name}</div>
        <div className="p">{m.position}</div>
      </div>
    </div>
  );
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale;
  const site = await getSite(l);
  const team = site.team;

  const ids = new Set(team.map((m) => m.id));
  const roots = team.filter((m) => !m.parent_id || !ids.has(m.parent_id));
  const childrenOf = (id: number) => team.filter((m) => m.parent_id === id);
  const top = roots[0];
  // The director comes first, in the same row as the people who report to them.
  const firstRow = top ? [top, ...roots.slice(1), ...childrenOf(top.id)] : [];
  const groups = team.filter((m) => m.id !== top?.id).map((p) => ({ parent: p, members: childrenOf(p.id) })).filter((g) => g.members.length > 0);

  return (
    <>
      <section className="page-hero">
        <div className="wrap stack" style={{ gap: 14 }}>
          <nav className="crumbs" aria-label="breadcrumb"><Link href={`/${l}`}>{t(l, 'home')}</Link> / {t(l, 'nav_team')}</nav>
          <h1 className="d h1-page">{t(l, 'team_page_title')}</h1>
          <p className="lead" style={{ fontSize: 18 }}>{t(l, 'team_page_text')}</p>
        </div>
      </section>

      {top && (
        <section className="section" aria-label={t(l, 'team_structure')}>
          <div className="wrap org">
            <div className="level grid g-auto-200" style={{ gap: 14 }}>
              {firstRow.map((m) => <Node key={m.id} m={m} />)}
            </div>
            {groups.map((g) => (
              <div key={g.parent.id} className="sub">
                <div className="divider">
                  <span className="eb">{t(l, 'team_reports_to', { name: `${g.parent.name} · ${g.parent.position ?? ''}`.replace(/ · $/, '') })}</span>
                </div>
                <div className="box grid g-auto-200" style={{ gap: 14 }}>
                  {g.members.map((m) => <Node key={m.id} m={m} />)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
