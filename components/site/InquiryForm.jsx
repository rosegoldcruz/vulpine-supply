'use client';

import { COMPANY_TYPES } from '../../lib/site/content';
import { useIntake, val } from './useIntake';
import Consent from './Consent';

// kind: 'partner' | 'contact'. Both post through the existing intake endpoint.
export default function InquiryForm({ kind }) {
  const partner = kind === 'partner';
  const { busy, error, submit } = useIntake({ source: partner ? '/partners' : '/contact' });

  function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const fd = new FormData(form);
    const name = val(fd, 'name');
    const message = val(fd, 'message');
    if (partner) {
      const lines = [
        `Partnership inquiry (${val(fd, 'company_type')})`,
        `Role: ${val(fd, 'role')}`,
        val(fd, 'category') && `Product / service category: ${val(fd, 'category')}`,
        val(fd, 'markets') && `Markets served: ${val(fd, 'markets')}`,
        `Message: ${message}`,
      ].filter(Boolean);
      submit(form, {
        name,
        email: val(fd, 'email'),
        phone: val(fd, 'phone'),
        company: val(fd, 'company'),
        projectType: `Partnership: ${val(fd, 'company_type')}`.slice(0, 120),
        projectLocation: val(fd, 'markets').slice(0, 300),
        projectDetails: lines.join('\n').slice(0, 1990),
      });
    } else {
      submit(form, {
        name,
        email: val(fd, 'email'),
        phone: val(fd, 'phone'),
        company: val(fd, 'company'),
        projectType: 'General inquiry',
        projectLocation: '',
        projectDetails: message.slice(0, 1990),
      });
    }
  }

  return (
    <form className="vs-form" onSubmit={onSubmit}>
      <div className="f h"><label htmlFor="name">Name <span className="req">*</span></label><input id="name" name="name" type="text" required autoComplete="name" maxLength={120} /></div>
      {partner ? <div className="f h"><label htmlFor="role">Role <span className="req">*</span></label><input id="role" name="role" type="text" required maxLength={80} /></div>
        : <div className="f h"><label htmlFor="company">Company <span className="opt">(optional)</span></label><input id="company" name="company" type="text" autoComplete="organization" maxLength={120} /></div>}
      {partner ? <div className="f h"><label htmlFor="company">Company <span className="req">*</span></label><input id="company" name="company" type="text" required autoComplete="organization" maxLength={120} /></div> : null}
      {partner ? (
        <div className="f h">
          <label htmlFor="company_type">Company type <span className="req">*</span></label>
          <select id="company_type" name="company_type" required defaultValue="">
            <option value="" disabled>Select a company type</option>
            {COMPANY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      ) : null}
      <div className="f h"><label htmlFor="email">Email <span className="req">*</span></label><input id="email" name="email" type="email" required autoComplete="email" maxLength={200} /></div>
      <div className="f h"><label htmlFor="phone">Phone <span className="opt">(optional)</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} /></div>
      {partner ? (
        <>
          <div className="f h"><label htmlFor="markets">Markets served <span className="opt">(optional)</span></label><input id="markets" name="markets" type="text" maxLength={200} aria-describedby="m-help" /><p className="vs-help" id="m-help">Regions, states, or project markets.</p></div>
          <div className="f h"><label htmlFor="category">Product / service category <span className="opt">(optional)</span></label><input id="category" name="category" type="text" maxLength={200} aria-describedby="c-help" /><p className="vs-help" id="c-help">Cabinets, flooring, doors, freight, and so on.</p></div>
        </>
      ) : null}
      <div className="f"><label htmlFor="message">Message <span className="req">*</span></label><textarea id="message" name="message" required maxLength={partner ? 1000 : 1800} /></div>
      <Consent id={partner ? 'sms_p' : 'sms_c'} />
      {error ? <div className="vs-error" role="alert">{error}</div> : null}
      <div className="actions"><button type="submit" className="vs-btn" disabled={busy}>{busy ? 'Sending…' : partner ? 'Contact Partnerships' : 'Send Message'}</button></div>
    </form>
  );
}
