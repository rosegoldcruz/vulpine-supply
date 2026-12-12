import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import Blueprint from '../../../components/site/Blueprint';
import CtaBand from '../../../components/site/CtaBand';
import { CAPABILITIES } from '../../../lib/site/content';

export const metadata = {
  title: 'Capabilities',
  description:
    'Interior finish categories Vulpine supplies: cabinets (framed and frameless), vanities, countertops, doors, windows, flooring, wall panels, trim and molding, and interior finish packages.',
  alternates: { canonical: '/capabilities' },
};

export default function CapabilitiesPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Capabilities', href: '/capabilities' }])} />
      <PageHead
        crumbs={[{ label: 'Capabilities' }]}
        eyebrow="Capabilities"
        title={<>Interior finishes. One<br />supply relationship.</>}
        lede="Vulpine supplies the finish categories that make up a unit or a building interior. Each category can be sourced on its own or priced together as a package."
      />
      <div className="vs-sec">
        <div className="vs-wrap">
          <ul className="vs-capgrid">
            {CAPABILITIES.map((c, i) => (
              <li key={c.slug} style={{ display: 'contents' }}>
                <a href={`/capabilities/${c.slug}`} className={`vs-capcard${i === 0 ? ' feature' : ''}`}>
                  <div className="vs-media">
                    {c.photo ? <img src={c.photo} alt={`${c.name} example kitchen`} loading="lazy" /> : <Blueprint label={c.name} />}
                  </div>
                  <div>
                    <h3 className="vs-h3">{c.name}{c.badge ? <em>{c.badge}</em> : null}</h3>
                    <p className="vs-p">{c.card}</p>
                    <span className="vs-link">View capability →</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <CtaBand title={['Send the scope.', 'We will price it.']} text="Plans, specifications, a finish schedule, or a bid invitation is enough to start." />
    </>
  );
}
