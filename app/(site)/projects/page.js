import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import CtaBand from '../../../components/site/CtaBand';
import { PROJECTS } from '../../../lib/site/content';

export const metadata = {
  title: 'Projects',
  description: 'Completed projects: North Powers and Harvest Junction West. Photo galleries of completed multifamily communities.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Projects', href: '/projects' }])} />
      <PageHead
        crumbs={[{ label: 'Projects' }]}
        eyebrow="Projects"
        title={<>Completed projects.</>}
        lede="Galleries of completed work. These pages show finished environments. For how we execute when a project gets difficult, see the case studies."
      />
      <div className="vs-sec">
        <div className="vs-wrap">
          <ul className="vs-cardgrid">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a className="vs-card" href={`/projects/${p.slug}`}>
                  <div className="vs-media wide"><img src={`/projects/${p.slug}/${p.cover}-sm.webp`} alt={`${p.name} completed project`} loading="lazy" width="640" height="427" /></div>
                  <div className="body">
                    <span className="vs-mono">{p.status}</span>
                    <h2 className="vs-h3" style={{ fontSize: 24 }}>{p.name}</h2>
                    <p className="vs-p">{p.summary}</p>
                    <span className="vs-link" style={{ marginTop: 16 }}>View project →</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <p className="vs-note">Further project profiles are added as they are cleared for release. Project details stay private until the client is comfortable with them being public. If you want references or scope detail for a specific project type, <a href="/contact" style={{ textDecoration: 'underline' }}>ask us directly</a>.</p>
          <p className="vs-p" style={{ marginTop: 28 }}>Looking for operational detail? Read the <a href="/case-studies" style={{ textDecoration: 'underline' }}>case studies</a>.</p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
