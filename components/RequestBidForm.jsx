'use client';

import { useEffect, useRef, useState } from 'react';
import { SMS_CONSENT_TEXT } from '../lib/sms-consent';

export default function RequestBidForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const messageRef = useRef(null);
  const typeRef = useRef(null);
  const [fromConfigurator, setFromConfigurator] = useState(false);

  // Prefill project details when arriving from the cabinet configurator (?configuration=...&config=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const configuration = params.get('configuration');
    if (configuration && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = `${configuration.slice(0, 1000)}\n\n`;
    }
    if (configuration || params.get('config')) setFromConfigurator(true);
  }, []);
  useEffect(() => {
    if (fromConfigurator && typeRef.current && !typeRef.current.value) typeRef.current.value = 'Cabinet visualizer';
  }, [fromConfigurator]);

  async function handleSubmit(event) {
    event.preventDefault();
    event.stopPropagation();
    setSuccessMessage('');
    setErrorMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);

    const smsConsent = formData.get('sms_consent') === 'on';

    setIsSubmitting(true);

    const params = new URLSearchParams(window.location.search);

    const payload = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      company: String(formData.get('company') || '').trim(),
      source: '/request-bid',
      pageUrl: window.location.href,
      projectType: String(formData.get('project_type') || '').trim(),
      projectLocation: String(formData.get('project_location') || '').trim(),
      projectDetails: String(formData.get('message') || '').trim(),
      // visualizer design (style=...&color=...) so the server can build the design summary PDF
      config: params.get('config') || '',
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || '',
      smsConsent,
      // the intake API rejects null fields, so consent details are sent only when consent is given
      ...(smsConsent ? { smsConsentText: SMS_CONSENT_TEXT, smsConsentTimestamp: new Date().toISOString(), smsConsentSource: window.location.href } : {}),
    };

    try {
      const response = await fetch('/api/request-bid', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || 'Request failed');
      }

      form.reset();
      window.location.assign('/thank-you?source=request-bid');
    } catch (error) {
      setErrorMessage(error.message || 'Unable to submit your request right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="bid-form" action="/api/request-bid" method="post" noValidate onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="name">
          First &amp; Last Name
        </label>
        <input className="form-input" type="text" id="name" name="name" placeholder="Jordan Mercer" required />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input className="form-input" type="email" id="email" name="email" placeholder="jordan@company.com" />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="phone">
          Phone
        </label>
        <input className="form-input" type="tel" id="phone" name="phone" placeholder="(555) 000-0000" />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="company">
          Company
        </label>
        <input className="form-input" type="text" id="company" name="company" placeholder="Vulpine Builders" />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="type">
          Project Type
        </label>
        <select className="form-select" id="type" name="project_type" required ref={typeRef}>
          <option value="">Select a project type</option>
          {fromConfigurator ? <option value="Cabinet visualizer">Cabinet refacing (visualizer design)</option> : null}
          <option value="Multifamily / Unit Turn">Multifamily / Unit Turn</option>
          <option value="multifamily">Multifamily / Apartment</option>
          <option value="single-family">Single-Family Renovation</option>
          <option value="investor-flip">Investor Flip / Rental Refresh</option>
          <option value="new-build">New Build</option>
          <option value="contractor">Contractor Supply Relationship</option>
          <option value="privacy-legal">Privacy / Legal Request</option>
        </select>
      </div>
      <div className="form-group full">
        <label className="form-label" htmlFor="project_location">
          Project Location
        </label>
        <input
          className="form-input"
          type="text"
          id="project_location"
          name="project_location"
          placeholder="City, community, or property address"
        />
      </div>
      <div className="form-group full">
        <label className="form-label" htmlFor="message">
          Project Details
        </label>
        <textarea
          className="form-textarea"
          id="message"
          name="message"
          ref={messageRef}
          placeholder="Tell us about unit count, materials needed, location, and schedule."
          required
        ></textarea>
      </div>
      <div className="form-consent">
        <input type="checkbox" id="sms_consent" name="sms_consent" />
        <label className="form-consent-label" htmlFor="sms_consent">
          {SMS_CONSENT_TEXT}
        </label>
      </div>
      <p className="form-legal">
        Calls and texts are optional; consent is not a condition of purchase.
        {' '}See our <a href="/terms#sms">Terms</a> and <a href="/privacy">Privacy Policy</a>.
      </p>
      <button type="submit" className="form-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Request'}
      </button>
      <div aria-live="polite" role="status">
        {successMessage ? <p className="section-body">{successMessage}</p> : null}
        {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
      </div>
    </form>
  );
}
