import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { SITE_TAG } from '@/lib/api';

/** Called by the Laravel admin after every save, so changes show on the site at once. */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const body = (await req.json().catch(() => ({}))) as { secret?: string };
  if (!secret || body.secret !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  revalidateTag(SITE_TAG);
  return NextResponse.json({ ok: true, revalidated: SITE_TAG });
}
