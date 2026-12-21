'use client';

import { useState, type FormEvent } from 'react';
import type { Locale } from '@/lib/types';

type Labels = Record<'title' | 'name' | 'company' | 'contact' | 'message' | 'send' | 'sending' | 'ok' | 'err', string>;

// On the static GitHub Pages copy there is no server: the form opens the visitor's mail app instead.
const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_SITE === 'true';

export default function ContactForm({ locale, labels, email }: { locale: Locale; labels: Labels; email?: string | null }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (STATIC_SITE) {
      if (!email) return setState('err');
      const body = [`${labels.name}: ${data.name}`, `${labels.company}: ${data.company}`, `${labels.contact}: ${data.contact}`, '', String(data.message)].join('\n');
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(labels.title)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState('ok');
    } catch {
      setState('err');
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      <strong style={{ fontSize: 18, color: 'var(--navy)' }}>{labels.title}</strong>
      <label>{labels.name}<input name="name" type="text" required maxLength={120} autoComplete="name" /></label>
      <label>{labels.company}<input name="company" type="text" maxLength={160} autoComplete="organization" /></label>
      <label>{labels.contact}<input name="contact" type="text" required maxLength={160} autoComplete="tel" /></label>
      <label>{labels.message}<textarea name="message" rows={3} required maxLength={5000} /></label>
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="btn btn-navy" disabled={state === 'sending'}>
        {state === 'sending' ? labels.sending : labels.send}
      </button>
      <div aria-live="polite">
        {state === 'ok' && <p className="note ok">{labels.ok}</p>}
        {state === 'err' && <p className="note err">{labels.err}</p>}
      </div>
    </form>
  );
}
