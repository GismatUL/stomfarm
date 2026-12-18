'use client';

import { useState, type FormEvent } from 'react';
import type { Locale } from '@/lib/types';

type Labels = Record<'title' | 'name' | 'company' | 'contact' | 'message' | 'send' | 'sending' | 'ok' | 'err', string>;

export default function ContactForm({ locale, labels }: { locale: Locale; labels: Labels }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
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
