import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import CtaBand from '../../../components/site/CtaBand';
import { CASE_STUDIES } from '../../../lib/site/content';

export const metadata = {
  title: 'Case Studies',
  description: 'Operational case studies: emergency cabinet supply recovery, load verification, and working inside the contractor bid process.',
  alternates: { canonical: '/case-studies' },
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Case Studies', href: '/case-studies' }])} />
      <PageHead
        crumbs={[{ label: 'Case Studies' }]}
        eyebrow="Case studies"
        title="How the work gets done."
        lede="Case studies explain operational challenges and our response. They are separate from the completed-project galleries."
      />
      <div className="vs-sec">
        <div className="vs-wrap">
          <ul className="vs-cardgrid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {CASE_STUDIES.map((c) => (
              <li key={c.slug}>
                <a className="vs-card nopic" href={`/case-studies/${c.slug}`} style={{ height: '100%' }}>
                  <div className="body">
                    <span className="vs-mono">{c.kicker}</span>
                    <h2 className="vs-h3" style={{ fontSize: 22 }}>{c.title}</h2>
                    <p className="vs-p">{c.summary}</p>
                    <span className="vs-link" style={{ marginTop: 16 }}>Read case study →</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <p className="vs-p" style={{ marginTop: 32 }}>Looking for finished environments? See <a href="/projects" style={{ textDecoration: 'underline' }}>Projects</a>.</p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
