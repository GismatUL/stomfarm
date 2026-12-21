import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import SectionHead from '@/components/SectionHead';
import Socials from '@/components/Socials';
import ContactForm from '@/components/ContactForm';
import { getSite } from '@/lib/api';
import { eventDates, t, yearLabel } from '@/lib/i18n';
import { formatPhone, mapLinks, telHref } from '@/lib/format';
import { isLocale } from '@/lib/types';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale;
  const site = await getSite(l);
  const s = site.settings;
  const base = `/${l}`;

  const current = site.brands.filter((b) => b.status !== 'former');
  const former = site.brands.filter((b) => b.status === 'former');
  const leaders = site.team.filter((m) => m.leadership).slice(0, 6);
  const catalogs = site.catalogs.filter((c) => c.url);
  const catalog = catalogs.find((c) => c.locale === l) ?? catalogs[0];
  const map = mapLinks(s.map_lat, s.map_lng, s.map_query || s.address);
  const years = s.founded_year ? new Date().getFullYear() - parseInt(s.founded_year, 10) : null;

  // Split the hero title so its second half is orange, as in the design ("…həllər, | etibarlı gələcək").
  const comma = s.hero_title.lastIndexOf(',');
  const heroA = comma > 0 ? s.hero_title.slice(0, comma + 1) : s.hero_title;
  const heroB = comma > 0 ? s.hero_title.slice(comma + 1) : '';

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="stack" style={{ gap: 24 }}>
            {s.founded_year && <p className="eb">{t(l, 'hero_eyebrow', { year: yearLabel(s.founded_year, l) })}</p>}
            <h1 className="d h1" style={{ textWrap: 'balance' }}>
              {heroA} {heroB && <span className="accent">{heroB.trim()}</span>}
            </h1>
            {s.hero_text && <p className="lead" style={{ fontSize: 19, maxWidth: 540 }}>{s.hero_text}</p>}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a className="btn btn-primary" href={catalog?.url ?? '#catalog'} {...(catalog?.url ? { target: '_blank', rel: 'noopener' } : {})}>
                {t(l, 'hero_cta')}
              </a>
              <a className="btn btn-ghost" href="#contact">{t(l, 'hero_cta2')}</a>
            </div>
            <div className="chips-line">
              <span><Icon name="globe" size={20} style={{ color: 'var(--orange-strong)' }} />{t(l, 'chip1')}</span>
              <span><Icon name="box" size={20} style={{ color: 'var(--orange-strong)' }} />{t(l, 'chip2')}</span>
              <span><Icon name="users" size={20} style={{ color: 'var(--orange-strong)' }} />{t(l, 'chip3')}</span>
            </div>
          </div>
          {s.hero_image && (
            <div className="hero-img">
              <img src={s.hero_image} alt="" fetchPriority="high" />
            </div>
          )}
        </div>
      </section>

      {site.stats.length > 0 && (
        <section className="stats" aria-label={t(l, 'stats_label')}>
          <div className="wrap">
            {site.stats.map((st, i) => (
              <div key={i}>
                <div className="v">{st.value}</div>
                <div className="l">{st.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="about" className="section">
        <div className="wrap">
          <div className="grid g-split">
            <div className="stack" style={{ gap: 20 }}>
              <p className="eb">{t(l, 'about_eyebrow')}</p>
              <h2 className="d h2">{years && years > 0 ? t(l, 'about_title', { years }) : t(l, 'about_eyebrow')}</h2>
              <div className="stack" style={{ gap: 18, paddingTop: 8 }}>
                {s.about_text.map((p, i) => {
                  const year = p.match(/(19|20)\d{2}/)?.[0];
                  return (
                    <div className="fact" key={i}>
                      <div className="k">{year ?? <Icon name={i % 2 ? 'globe' : 'cart'} size={26} />}</div>
                      <p>{p}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="stack" style={{ gap: 20 }}>
              {s.about_image && <img className="photo" src={s.about_image} alt="" style={{ aspectRatio: '16 / 9', borderRadius: 18 }} loading="lazy" />}
              {site.values.length > 0 && (
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: 12 }}>
                  {site.values.map((v, i) => (
                    <div key={i} className="card" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <div className="ico" style={{ width: 40, height: 40 }}><Icon name={v.icon} size={20} /></div>
                      <div className="stack" style={{ gap: 4 }}>
                        <strong style={{ color: 'var(--navy)' }}>{v.title}</strong>
                        <span className="muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{v.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          {s.mission && (
            <div className="mission">
              <div className="ico" style={{ background: 'var(--orange)', color: '#fff' }}><Icon name="target" strokeWidth={2} /></div>
              <p>{s.mission}</p>
            </div>
          )}
        </div>
      </section>

      {site.timeline.length > 0 && (
        <section className="section tint">
          <div className="wrap">
            <SectionHead eyebrow={t(l, 'timeline_eyebrow')} title={t(l, 'timeline_title')} />
            <ol className="timeline">
              {site.timeline.map((it, i) => (
                <li key={i}>
                  <span className={`y${it.year ? '' : ' small'}`}>{it.year || it.title}</span>
                  {it.year && it.title && it.title !== it.year && <strong style={{ color: 'var(--navy)', fontSize: 15 }}>{it.title}</strong>}
                  {it.text && <span className="muted" style={{ fontSize: 15, lineHeight: 1.5 }}>{it.text}</span>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {current.length > 0 && (
        <section id="brands" className="section">
          <div className="wrap">
            <SectionHead
              eyebrow={t(l, 'brands_eyebrow')}
              title={t(l, 'brands_title')}
              text={t(l, 'brands_text')}
              more={{ href: `${base}/brands`, label: t(l, 'brands_all') }}
            />
            <div className="grid g-auto-200 logos-2">
              {current.map((b) => (
                <Link key={b.id} href={`${base}/brands`} className="logo-card" title={b.name}>
                  {b.logo ? <img src={b.logo} alt={b.name} loading="lazy" /> : <span className="d" style={{ fontSize: 20 }}>{b.name}</span>}
                </Link>
              ))}
            </div>
            {(former.length > 0 || site.local_partners.length > 0) && (
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(480px, 100%), 1fr))', gap: 24, marginTop: 28 }}>
                {former.length > 0 && (
                  <div className="card" style={{ padding: 28, background: '#fafbfd' }}>
                    <h3 className="d h3">{t(l, 'former_title')}</h3>
                    <p className="muted" style={{ margin: '6px 0 18px', fontSize: 14 }}>{t(l, 'former_text')}</p>
                    <div className="grid g-auto-150 faded" style={{ gap: 12 }}>
                      {former.map((b) => (
                        <div key={b.id} className="logo-card" style={{ height: 80 }} title={b.name}>
                          {b.logo ? <img src={b.logo} alt={b.name} style={{ maxHeight: 48 }} loading="lazy" /> : <span>{b.name}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {site.local_partners.length > 0 && (
                  <div className="card" style={{ padding: 28, background: '#fafbfd' }}>
                    <h3 className="d h3">{t(l, 'local_title')}</h3>
                    <p className="muted" style={{ margin: '6px 0 18px', fontSize: 14 }}>{t(l, 'local_text')}</p>
                    <div className="grid g-auto-150" style={{ gap: 12 }}>
                      {site.local_partners.map((p) => (
                        <div key={p.id} className="logo-card" style={{ height: 80 }} title={p.name}>
                          {p.logo ? <img src={p.logo} alt={p.name} style={{ maxHeight: 48 }} loading="lazy" /> : <span style={{ fontWeight: 600 }}>{p.name}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {site.services.length > 0 && (
        <section className="section tint">
          <div className="wrap">
            <SectionHead eyebrow={t(l, 'services_eyebrow')} title={t(l, 'services_title')} text={t(l, 'services_text')} />
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(270px, 100%), 1fr))' }}>
              {site.services.map((sv, i) => (
                <div key={i} className="card pad stack" style={{ gap: 12 }}>
                  <div className="ico"><Icon name={sv.icon} /></div>
                  <strong style={{ color: 'var(--navy)' }}>{sv.title}</strong>
                  <span className="muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{sv.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {leaders.length > 0 && (
        <section id="team" className="section">
          <div className="wrap">
            <SectionHead
              eyebrow={t(l, 'team_eyebrow')}
              title={t(l, 'team_title')}
              text={t(l, 'team_text')}
              more={{ href: `${base}/team`, label: t(l, 'team_all') }}
            />
            <div className="grid g-auto-150" style={{ gap: 20 }}>
              {leaders.map((m) => (
                <div key={m.id} className="team-card">
                  {m.photo ? <img className="photo round" src={m.photo} alt={m.name ?? ''} style={{ aspectRatio: '1 / 1' }} loading="lazy" /> : <div className="photo round" style={{ aspectRatio: '1 / 1' }} />}
                  <div>
                    <div className="n">{m.name}</div>
                    <div className="p">{m.position}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {site.events.length > 0 && (
        <section className="section dark">
          <div className="wrap">
            <SectionHead dark eyebrow={t(l, 'events_eyebrow')} title={t(l, 'events_title')} more={{ href: `${base}/events`, label: t(l, 'events_all') }} />
            <div className="grid g-auto-320" style={{ gap: 20 }}>
              {site.events.slice(0, 3).map((e) => (
                <Link key={e.id} href={`${base}/events/${e.slug}`} className="event-card">
                  {e.cover ? <img className="img" src={e.cover} alt="" loading="lazy" /> : <div className="img" />}
                  <span className="meta">{[eventDates(e.date_start, e.date_end, l), e.location].filter(Boolean).join(' · ')}</span>
                  <span className="t">{e.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {site.certificates.length > 0 && (
        <section id="certificates" className="section">
          <div className="wrap grid g-split center">
            <div className="stack" style={{ gap: 16 }}>
              <p className="eb">{t(l, 'certs_eyebrow')}</p>
              <h2 className="d h2">{t(l, 'certs_title')}</h2>
              <p className="lead">{t(l, 'certs_text')}</p>
              <Link href={`${base}/brands#certificates`} className="more">{t(l, 'certs_all')} <Icon name="arrow" size={18} strokeWidth={2} /></Link>
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
              {site.certificates.slice(0, 3).map((c) => (
                <a key={c.id} className="card cert-card" href={c.file ?? c.image ?? `${base}/brands#certificates`} target={c.file || c.image ? '_blank' : undefined} rel="noopener">
                  {c.image ? <img className="img" src={c.image} alt="" loading="lazy" /> : <div className="img" />}
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)' }}>{c.title}</span>
                  {c.number && <span className="muted" style={{ fontSize: 12 }}>№ {c.number}</span>}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section tint">
        <div className="wrap grid g-split">
          <div className="stack" style={{ gap: 20 }}>
            <p className="eb">{t(l, 'network_eyebrow')}</p>
            <h2 className="d h2">{t(l, 'network_title')}</h2>
            {s.logistics_text && <p className="lead">{s.logistics_text}</p>}
            {site.regions.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {site.regions.map((r) => (
                  <span key={r.id} className={`chip${r.kind === 'hq' ? ' solid' : ''}`} title={r.address ?? undefined}>{r.name}</span>
                ))}
              </div>
            )}
            {site.logistics.length > 0 && (
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: 12, paddingTop: 8 }}>
                {site.logistics.map((x, i) => (
                  <div key={i} className="card" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div className="ico"><Icon name={x.icon} /></div>
                    <div>
                      {x.value && <div className="d" style={{ fontSize: 28, color: 'var(--orange-strong)' }}>{x.value}</div>}
                      <div style={{ fontSize: 14, fontWeight: x.value ? 400 : 600, color: x.value ? 'var(--muted)' : 'var(--navy)' }}>{x.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            {s.warehouse_image && <img className="photo" src={s.warehouse_image} alt="" style={{ height: 440, borderRadius: 18, gridRow: 'span 2' }} loading="lazy" />}
            {s.warehouse_image_2 && <img className="photo" src={s.warehouse_image_2} alt="" style={{ height: 214, borderRadius: 18 }} loading="lazy" />}
            {s.about_image && <img className="photo" src={s.about_image} alt="" style={{ height: 214, borderRadius: 18 }} loading="lazy" />}
          </div>
        </div>
      </section>

      {catalogs.length > 0 && (
        <section id="catalog" className="section" style={{ paddingBottom: 24 }}>
          <div className="wrap">
            <div className="catalog">
              {catalog?.cover && <img src={catalog.cover} alt="" loading="lazy" />}
              <div className="stack" style={{ gap: 18 }}>
                <p className="eb on-dark">{t(l, 'catalog_eyebrow')}</p>
                <h2 className="d h2" style={{ color: '#fff' }}>{t(l, 'catalog_title')}</h2>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: 'var(--muted-on-dark)' }}>{t(l, 'catalog_text')}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  {catalogs.map((c) => (
                    <a key={c.id} className={`btn ${c === catalog ? 'btn-primary' : 'btn-outline-light'}`} href={c.url!} target="_blank" rel="noopener">
                      <Icon name="download" size={18} strokeWidth={2} />
                      {c.locale === 'az' ? 'Azərbaycanca' : c.locale === 'ru' ? 'Русский' : c.locale === 'en' ? 'English' : c.title} · PDF
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="section">
        <div className="wrap">
          <SectionHead eyebrow={t(l, 'contact_eyebrow')} title={t(l, 'contact_title')} />
          <div className="contact-grid">
            <div className="stack" style={{ gap: 14 }}>
              {s.phones.length > 0 && (
                <div className="card contact-item">
                  <div className="ico"><Icon name="phone" size={22} /></div>
                  <div>
                    <div className="lbl">{t(l, 'phone')}</div>
                    {s.phones.map((p) => <a key={p} className="val" style={{ display: 'block' }} href={telHref(p)}>{formatPhone(p)}</a>)}
                  </div>
                </div>
              )}
              {s.address && (
                <div className="card contact-item">
                  <div className="ico"><Icon name="pin" size={22} /></div>
                  <div><div className="lbl">{t(l, 'address')}</div><div className="val">{s.address}</div></div>
                </div>
              )}
              {s.emails.length > 0 && (
                <div className="card contact-item">
                  <div className="ico"><Icon name="mail" size={22} /></div>
                  <div>
                    <div className="lbl">{t(l, 'email')}</div>
                    {s.emails.map((e) => <a key={e} className="val" style={{ display: 'block' }} href={`mailto:${e}`}>{e}</a>)}
                  </div>
                </div>
              )}
              {s.working_hours && (
                <div className="card contact-item">
                  <div className="ico"><Icon name="clock" size={22} /></div>
                  <div><div className="lbl">{t(l, 'hours')}</div><div className="val">{s.working_hours}</div></div>
                </div>
              )}
              <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="lbl muted" style={{ fontSize: 13 }}>{t(l, 'socials')}</div>
                <Socials settings={s} />
              </div>
            </div>
            <div className="map">
              <iframe src={map.embed} title={t(l, 'address')} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <a className="open" href={map.open} target="_blank" rel="noopener">{t(l, 'open_map')}</a>
            </div>
            <ContactForm
              locale={l}
              email={s.emails[0] ?? null}
              labels={{
                title: t(l, 'form_title'), name: t(l, 'form_name'), company: t(l, 'form_company'), contact: t(l, 'form_contact'),
                message: t(l, 'form_message'), send: t(l, 'form_send'), sending: t(l, 'form_sending'), ok: t(l, 'form_ok'), err: t(l, 'form_err'),
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
