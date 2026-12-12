import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import InquiryForm from '../../../components/site/InquiryForm';
import { PARTNER_PATHS } from '../../../lib/site/content';

export const metadata = {
  title: 'Partners',
  description: 'Two ways to work with Vulpine: supply and service partnerships, or project and business partnerships.',
  alternates: { canonical: '/partners' },
};

export default function PartnersPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Partners', href: '/partners' }])} />
      <PageHead
        crumbs={[{ label: 'Partners' }]}
        eyebrow="Partners"
        title={<>Strong supply starts with<br />strong relationships.</>}
        lede="Two ways to work with Vulpine: supply products and services into the network, or bring projects through it."
      />
      <div className="vs-sec">
        <div className="vs-wrap">
          <div className="vs-cells c2">
            {PARTNER_PATHS.map((p) => (
              <div key={p.n} className="vs-cell" style={{ padding: 36 }}>
                <span className="n">{p.n}</span>
                <h2 className="vs-h3" style={{ fontSize: 24 }}>{p.title}</h2>
                <p className="vs-mono" style={{ color: 'var(--vs-mute)', fontSize: 10, lineHeight: 1.7 }}>{p.who}</p>
                <p className="vs-p" style={{ marginTop: 18 }}>{p.text}</p>
                <ul className="vs-dash" style={{ marginTop: 18 }}>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="vs-note">No commission or referral terms are published. Any partnership begins as a conversation and is not an agreement until both sides have confirmed it in writing.</p>
        </div>
      </div>
      <div className="vs-sec alt" id="inquiry">
        <div className="vs-wrap vs-split" style={{ gridTemplateColumns: '0.7fr 1.3fr' }}>
          <div>
            <div className="vs-sec-head"><div className="vs-mono">Inquiry</div><h2 className="vs-h2">Contact Partnerships</h2></div>
            <p className="vs-p">Tell us what you supply or what you build, and where. We will follow up on fit and next steps.</p>
          </div>
          <InquiryForm kind="partner" />
        </div>
      </div>
    </>
  );
}
