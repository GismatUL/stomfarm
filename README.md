# StomFarm MMC — korporativ sayt

Şirkətin məlumat (kataloq) saytı: tarixçə, komanda və iş strukturu, rəsmi nümayəndəsi olduğu brendlər və onların sənədləri,
keçmiş nümayəndəliklər, daxili tərəfdaşlar, Səhiyyə Nazirliyində qeydiyyatdan keçmiş sertifikatlar, konfrans və sərgilər,
distribusiya şəbəkəsi, kataloq PDF-i, ünvan, xəritə və sosial şəbəkələr. Məhsul satışı yoxdur.

| Qovluq | Nədir |
|---|---|
| `frontend/` | Next.js 15 sayt (AZ / EN / RU). Məzmunu Laravel API-dən oxuyur. |
| `backend/` | Laravel 12: admin panel (`/admin`) və saytın API-si (`/api/site/{az,en,ru}`, `/api/contact`). |

Dizayn: [StomFarm website design](https://claude.ai/artifact/PvLP8FHH4f444H4yPM8PpS) (təsdiqlənib).

## Necə işləyir

```
Admin (Laravel /admin)  ──saves──▶  MySQL + storage/app/public
                                         │
Next.js  ◀── GET /api/site/az ───────────┘   (5 dəq. keş; admin hər yadda saxlayanda /api/revalidate ilə dərhal yenilənir)
   └── POST /api/contact ──▶ Laravel /api/contact ──▶ admin "Müraciətlər"
```

Hər mətn üç dildə saxlanılır (`{"az": "...", "en": "...", "ru": "..."}`); EN/RU boşdursa AZ göstərilir.

## Lokal işə salma (Laragon)

### Backend
```bash
cd backend
composer install
cp .env.example .env          # DB_*, ADMIN_EMAIL, ADMIN_PASSWORD, FRONTEND_URL doldurun
php artisan key:generate
php artisan migrate --seed    # cədvəllər + broşürdən bütün məzmun və şəkillər
php artisan storage:link
php artisan serve             # və ya Laragon: http://stomfarm-api.test
```
Admin: `http://127.0.0.1:8000/admin` — `.env`-dəki `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Sonradan başqa admin: `php artisan admin:create "Ad" email@domain.az`.

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local    # API_URL=http://127.0.0.1:8000
npm run dev                   # http://localhost:3000
```
`API_URL` boş qalsa sayt broşürün daxili məzmunu ilə açılır (`src/data/content.json`) — dizaynı backend-siz yoxlamaq üçün.

### Dərhal yenilənmə
`backend/.env`: `FRONTEND_REVALIDATE_URL=https://SAYT/api/revalidate`, `FRONTEND_REVALIDATE_SECRET=uzun-təsadüfi-söz`
`frontend/.env.local`: `REVALIDATE_SECRET=` eyni söz.

## Production (VPS)
- Backend: `api.DOMEN` → `backend/public`, PHP 8.2+, `composer install --no-dev -o`, `php artisan migrate --force`,
  `php artisan storage:link`, `php artisan config:cache route:cache view:cache`. `APP_DEBUG=false`.
- Frontend: `npm ci && npm run build`, sonra `node .next/standalone/server.js` (pm2 / systemd), `PORT=3000`;
  nginx `DOMEN` → `127.0.0.1:3000`. `.next/static` və `public` standalone qovluğuna kopyalanmalıdır
  (`cp -r .next/static .next/standalone/.next/ && cp -r public .next/standalone/`).
- `SITE_URL` = saytın tam ünvanı (sitemap və SEO linkləri üçün).

## Admin paneldə nə var
Ümumi məlumatlar (ad, il, loqo, ünvan, telefonlar, e-poçt, xəritə koordinatları, sosial şəbəkələr, mətnlər), Komanda
(şəkil, vəzifə, kimə tabedir → struktur sxemi), Brendlər (hazırkı / keçmiş, loqo, nümayəndəlik sənədləri PDF/şəkil),
Daxili tərəfdaşlar, Sertifikatlar (şəkil + PDF), Tədbirlər (qalereya ilə), İnkişaf yolu, Fəaliyyət istiqamətləri,
Korporativ dəyərlər, Rəqəmlər, Satış şəbəkəsi (şəhərlər), Kataloq PDF-ləri (hər dil üçün), saytdan gələn Müraciətlər.
