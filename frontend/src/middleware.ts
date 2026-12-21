import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES } from '@/lib/types';

/** "/" and other paths without a language go to /az, /en or /ru (browser language; Azerbaijani by default). */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const accept = req.headers.get('accept-language')?.toLowerCase() ?? '';
  const cookie = req.cookies.get('NEXT_LOCALE')?.value;
  let locale: string = DEFAULT_LOCALE;
  if (cookie && (LOCALES as readonly string[]).includes(cookie)) locale = cookie;
  else if (/^ru\b/.test(accept)) locale = 'ru';
  else if (/^en\b/.test(accept) && !/\baz\b/.test(accept)) locale = 'en';

  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next|fallback|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)'],
};
