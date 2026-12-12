import { SMS_CONSENT_TEXT } from '../../lib/sms-consent';

// Optional, separate from submitting the form.
export default function Consent({ id = 'sms_consent' }) {
  return (
    <>
      <div className="vs-consent">
        <input type="checkbox" id={id} name="sms_consent" />
        <label htmlFor={id}>{SMS_CONSENT_TEXT} <span className="opt">(optional)</span></label>
      </div>
      <p className="vs-fine" style={{ gridColumn: 'span 6' }}>
        Calls and texts are optional; consent is not a condition of submitting. See our <a href="/terms#sms">Terms</a> and <a href="/privacy">Privacy Policy</a>.
      </p>
    </>
  );
}
