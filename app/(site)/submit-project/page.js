import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import IntakeForm from '../../../components/site/IntakeForm';
import { BUILDINGCONNECTED_URL } from '../../../lib/site/content';

export const metadata = {
  title: 'Submit a Project',
  description: 'Send Vulpine your project information, plans, specifications, or scope and we will review the opportunity.',
  alternates: { canonical: '/submit-project' },
};

export default function SubmitProjectPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Submit a Project', href: '/submit-project' }])} />
      <div className="vs-wrap" style={{ paddingTop: 44 }}>
        <ol className="vs-crumbs vs-mono" aria-label="Breadcrumb" style={{ listStyle: 'none', padding: 0 }}>
          <li><a href="/">Home</a></li><li aria-hidden="true">/</li><li aria-current="page">Submit a Project</li>
        </ol>
      </div>
      <div className="vs-sec" style={{ paddingTop: 24 }}>
        <div className="vs-wrap vs-split" style={{ gridTemplateColumns: '0.8fr 1.6fr' }}>
          <div className="vs-side">
            <span className="vs-kicker vs-mono">Project intake</span>
            <h1 className="vs-h1" style={{ fontSize: 'clamp(34px,4.4vw,52px)' }}>Submit a Project</h1>
            <p className="vs-lede" style={{ fontSize: 16 }}>Send the project information, plans, specifications, or scope and our team will review the opportunity.</p>
            <div className="vs-panel" style={{ marginTop: 36 }}>
              <span className="vs-mono" style={{ fontWeight: 700, color: 'var(--vs-ink)' }}>Helpful to include</span>
              <ul className="vs-dash" style={{ marginTop: 8 }}>
                <li>Plans and specifications</li><li>Finish, door, or window schedules</li><li>Unit matrix or quantities</li><li>Bid invitation and due date</li>
              </ul>
              <p className="vs-p" style={{ marginTop: 18, fontSize: 13.5 }}>Partial information is fine. If something is missing that we need to price accurately, we will ask.</p>
            </div>
            <div className="vs-panel" style={{ marginTop: 16 }}>
              <span className="vs-mono" style={{ fontWeight: 700, color: 'var(--vs-ink)' }}>Inviting us to bid?</span>
              <p className="vs-p" style={{ marginTop: 8, fontSize: 13.5 }}>Bid invitations go through our BuildingConnected profile. It is a separate path from this form, and a link only.</p>
              <a className="vs-link" style={{ marginTop: 12 }} href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer">Open BuildingConnected profile ↗</a>
            </div>
          </div>
          <IntakeForm />
        </div>
      </div>
    </>
  );
}
