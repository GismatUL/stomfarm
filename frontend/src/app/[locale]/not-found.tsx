import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack" style={{ gap: 16, alignItems: 'flex-start' }}>
        <p className="eb">404</p>
        <h1 className="d h1-page">Səhifə tapılmadı · Page not found · Страница не найдена</h1>
        <Link className="btn btn-navy" href="/az">StomFarm</Link>
      </div>
    </section>
  );
}
