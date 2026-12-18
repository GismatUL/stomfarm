import { NextResponse } from 'next/server';

/** Forwards the contact form to the Laravel API, so the browser never talks to the backend directly. */
export async function POST(req: Request) {
  const api = (process.env.API_URL || '').replace(/\/+$/, '');
  if (!api) return NextResponse.json({ ok: false, error: 'API_URL is not set' }, { status: 503 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const forwardedFor = req.headers.get('x-forwarded-for') ?? '';
  const res = await fetch(`${api}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Forwarded-For': forwardedFor },
    body: JSON.stringify(body),
    cache: 'no-store',
  }).catch(() => null);

  if (!res) return NextResponse.json({ ok: false }, { status: 502 });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
