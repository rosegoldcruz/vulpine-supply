'use client';

import { useState } from 'react';
import { SMS_CONSENT_TEXT } from '../../lib/sms-consent';

// Posts to the existing /api/request-bid (contact intake) endpoint. Success is only
// reported when the server answers with ok: true.
export function useIntake({ source, redirectTo = '/thank-you?source=request-bid' }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(form, fields) {
    setError('');
    const fd = new FormData(form);
    const sms = fd.get('sms_consent') === 'on';
    const params = new URLSearchParams(window.location.search);
    const payload = {
      ...fields,
      source,
      pageUrl: window.location.href,
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || '',
      smsConsent: sms,
      // the intake API only accepts string/boolean fields, so consent details are sent only when given
      ...(sms ? { smsConsentText: SMS_CONSENT_TEXT, smsConsentTimestamp: new Date().toISOString(), smsConsentSource: window.location.href } : {}),
    };
    setBusy(true);
    try {
      const res = await fetch('/api/request-bid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'We could not send your message. Please try again.');
      window.location.assign(redirectTo);
    } catch (e) {
      setError(e.message || 'We could not send your message. Please try again.');
      setBusy(false);
    }
  }
  return { busy, error, submit };
}

export const val = (fd, k) => String(fd.get(k) || '').trim();
