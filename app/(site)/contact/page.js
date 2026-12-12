import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import InquiryForm from '../../../components/site/InquiryForm';
import { BUILDINGCONNECTED_URL } from '../../../lib/site/content';

export const metadata = {
  title: 'Contact',
  description: 'Send Vulpine a message. For a project, use Submit a Project; to invite us to bid, use our BuildingConnected profile.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Contact', href: '/contact' }])} />
      <PageHead crumbs={[{ label: 'Contact' }]} eyebrow="Contact" title="Send us a message." lede="For a general question, use this form. If you have a project to price, the project form gets it to the right place faster." />
      <div className="vs-sec">
        <div className="vs-wrap vs-split" style={{ gridTemplateColumns: '0.8fr 1.4fr' }}>
          <div>
            <div className="vs-cells">
              <a className="vs-cell" href="/submit-project"><h3 className="vs-h3" style={{ marginTop: 0 }}>Submit a Project</h3><p className="vs-p">Plans, specifications, scope, or a bid package.</p></a>
              <a className="vs-cell" href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer"><h3 className="vs-h3" style={{ marginTop: 0 }}>Invite Vulpine to bid ↗</h3><p className="vs-p">Our BuildingConnected profile. A separate path from this site.</p></a>
              <a className="vs-cell" href="/partners#inquiry"><h3 className="vs-h3" style={{ marginTop: 0 }}>Partnerships</h3><p className="vs-p">Supply, service, project, and business partners.</p></a>
            </div>
          </div>
          <InquiryForm kind="contact" />
        </div>
      </div>
    </>
  );
}
