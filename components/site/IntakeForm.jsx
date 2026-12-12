'use client';

import { useEffect, useState } from 'react';
import { PROJECT_TYPES, SCOPE_CATEGORIES, BUILDINGCONNECTED_URL } from '../../lib/site/content';
import { useIntake, val } from './useIntake';
import Consent from './Consent';

export default function IntakeForm() {
  const { busy, error, submit } = useIntake({ source: '/submit-project' });
  const [localError, setLocalError] = useState('');

  // /submit-project?category=Cabinets (from a capability page) pre-selects that category
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('category');
    if (!wanted) return;
    document.querySelectorAll('input[name="category"]').forEach((el) => { if (el.value === wanted) el.checked = true; });
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    setLocalError('');
    const form = e.currentTarget;
    const fd = new FormData(form);
    const cats = fd.getAll('category');
    if (!cats.length) {
      setLocalError('Choose at least one product or scope category.');
      document.getElementById('cat-fieldset')?.scrollIntoView({ block: 'center' });
      return;
    }
    const first = val(fd, 'first');
    const last = val(fd, 'last');
    const email = val(fd, 'email');
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const place = [val(fd, 'city'), val(fd, 'state'), val(fd, 'zip')].filter(Boolean).join(', ');
    const lines = [
      `Project: ${val(fd, 'project_name')}`,
      val(fd, 'address') && `Address: ${val(fd, 'address')}`,
      place && `Location: ${place}`,
      val(fd, 'units') && `Approx. unit count: ${val(fd, 'units')}`,
      val(fd, 'bid_due') && `Bid due: ${val(fd, 'bid_due')}`,
      `Categories: ${cats.join(', ')}`,
      val(fd, 'links') && `Document links: ${val(fd, 'links')}`,
      val(fd, 'notes') && `Notes: ${val(fd, 'notes')}`,
    ].filter(Boolean);

    submit(form, {
      name: `${first} ${last}`.trim(),
      email,
      phone: val(fd, 'phone'),
      company: val(fd, 'company'),
      projectType: val(fd, 'project_type'),
      projectLocation: [val(fd, 'address'), place].filter(Boolean).join(', ').slice(0, 300),
      projectDetails: lines.join('\n').slice(0, 1990),
    });
  }

  const shown = localError || error;
  return (
    <form className="vs-form" onSubmit={onSubmit} noValidate={false}>
      <div className="grp vs-mono">Contact</div>
      <div className="f h"><label htmlFor="first">First name <span className="req">*</span></label><input id="first" name="first" type="text" required autoComplete="given-name" maxLength={60} /></div>
      <div className="f h"><label htmlFor="last">Last name <span className="req">*</span></label><input id="last" name="last" type="text" required autoComplete="family-name" maxLength={60} /></div>
      <div className="f h"><label htmlFor="company">Company <span className="req">*</span></label><input id="company" name="company" type="text" required autoComplete="organization" maxLength={120} /></div>
      <div className="f h"><label htmlFor="email">Email <span className="req">*</span></label><input id="email" name="email" type="email" required autoComplete="email" maxLength={200} /></div>
      <div className="f h"><label htmlFor="phone">Phone <span className="req">*</span></label><input id="phone" name="phone" type="tel" required autoComplete="tel" maxLength={30} /></div>

      <div className="grp vs-mono">Project</div>
      <div className="f"><label htmlFor="project_name">Project name <span className="req">*</span></label><input id="project_name" name="project_name" type="text" required maxLength={120} /></div>
      <div className="f"><label htmlFor="address">Project address <span className="opt">(optional)</span></label><input id="address" name="address" type="text" maxLength={160} autoComplete="street-address" /></div>
      <div className="f h" style={{ gridColumn: 'span 3' }}><label htmlFor="city">City <span className="opt">(optional)</span></label><input id="city" name="city" type="text" maxLength={80} /></div>
      <div className="f t"><label htmlFor="state">State <span className="opt">(optional)</span></label><input id="state" name="state" type="text" maxLength={30} /></div>
      <div className="f t" style={{ gridColumn: 'span 1' }}><label htmlFor="zip">ZIP <span className="opt">(optional)</span></label><input id="zip" name="zip" type="text" maxLength={12} /></div>
      <div className="f h">
        <label htmlFor="project_type">Project type <span className="req">*</span></label>
        <select id="project_type" name="project_type" required defaultValue="">
          <option value="" disabled>Select a project type</option>
          {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="f h"><label htmlFor="units">Approximate unit count <span className="opt">(optional)</span></label><input id="units" name="units" type="text" inputMode="numeric" maxLength={20} /></div>
      <div className="f h"><label htmlFor="bid_due">Bid due date <span className="opt">(optional)</span></label><input id="bid_due" name="bid_due" type="date" /></div>

      <fieldset id="cat-fieldset">
        <legend>Product / scope needed <span className="req">*</span></legend>
        <div className="vs-checks">
          {SCOPE_CATEGORIES.map((c) => (
            <label key={c}><input type="checkbox" name="category" value={c} /> {c}</label>
          ))}
        </div>
      </fieldset>

      <div className="f">
        <label htmlFor="notes">Project notes <span className="opt">(optional)</span></label>
        <textarea id="notes" name="notes" maxLength={900} aria-describedby="notes-help" />
        <p className="vs-help" id="notes-help">Scope boundaries, specification references, phasing, or anything else worth knowing up front.</p>
      </div>

      <div className="grp vs-mono">Documents</div>
      <div className="f">
        <label htmlFor="links">Link to plans or documents <span className="opt">(optional)</span></label>
        <input id="links" name="links" type="text" maxLength={300} placeholder="Shared folder, plan room, or bid-package link" aria-describedby="docs-help" />
        <p className="vs-help" id="docs-help">Paste a link to a shared folder or plan room.</p>
      </div>
      <div className="f vs-docs">
        File upload is not enabled on this site yet. Submit the form and we will reply so you can send plans, specifications, or the bid package directly. If you are inviting us to bid, you can also{' '}
        <a href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>use our BuildingConnected profile</a>{' '}
        (a separate path; it does not send anything through this form).
      </div>

      <Consent />

      {shown ? <div className="vs-error" role="alert">{shown}</div> : null}
      <div className="actions">
        <button type="submit" className="vs-btn" disabled={busy}>{busy ? 'Sending…' : 'Submit Project'}</button>
      </div>
    </form>
  );
}
