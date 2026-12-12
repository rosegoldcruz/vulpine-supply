import JsonLd from '../../components/JsonLd';
import Blueprint from '../../components/site/Blueprint';
import CtaBand from '../../components/site/CtaBand';
import { CAPABILITIES, PROJECTS, CASE_STUDIES, PROCESS, INDUSTRY_GROUPS, BUILDINGCONNECTED_URL } from '../../lib/site/content';

export const metadata = {
  title: { absolute: 'Vulpine | Interior Finishes Supply for Builders, Developers, and Contractors' },
  description:
    'Vulpine supplies interior finish products for builders, developers, general contractors, and project teams nationwide. Cabinetry is the core; vanities, countertops, doors, windows, flooring, wall panels, trim, and finish packages complete the scope.',
  alternates: { canonical: '/' },
};

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Vulpine',
  url: 'https://vulpinehomes.com',
  description: 'Interior finishes supply for builders, developers, general contractors, and project teams.',
};

export default function HomePage() {
  const industries = INDUSTRY_GROUPS.flatMap((g) => g.items);
  const feature = CASE_STUDIES[0];
  return (
    <>
      <JsonLd schema={orgLd} />

      <div className="vs-dark vs-grid-bg vs-home-hero">
        <div className="vs-wrap vs-home-hero-grid">
          <div>
            <span className="vs-mono" style={{ color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: 22 }}>Interior finishes supply</span>
            <h1 className="vs-h1">Interior finishes supplied for the way projects actually get built.</h1>
            <p className="vs-lede">Vulpine supplies interior finish products for builders, developers, general contractors, and project teams nationwide, with project-focused sourcing, coordination, logistics, and service.</p>
            <div className="vs-btnrow">
              <a className="vs-btn orange" href="/submit-project">Submit a Project</a>
              <a className="vs-btn ghost" href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer">Invite Vulpine to Bid <span className="vs-sr">(opens BuildingConnected)</span></a>
              <a className="vs-btn ghost" href="/partners">Partner With Us</a>
            </div>
          </div>
          <div className="vs-home-hero-card" aria-hidden="true">
            <div className="bar vs-mono"><span>Finish scope</span><span>Plans → delivery</span></div>
            <Blueprint />
          </div>
        </div>
        <div className="vs-wrap">
          <div className="vs-pillrow" role="list" aria-label="Capabilities">
            {CAPABILITIES.map((c) => <a key={c.slug} role="listitem" href={`/capabilities/${c.slug}`}>{c.name}</a>)}
          </div>
        </div>
      </div>

      <div className="vs-sec">
        <div className="vs-wrap">
          <div className="vs-sec-head">
            <div className="vs-mono">01 / What we supply</div>
            <h2 className="vs-h2">Interior finishes. One supply relationship.</h2>
            <p className="vs-lede">Cabinetry is the core of what we supply. The other finish categories can be sourced on their own or priced together, coordinated rather than chased across separate vendors.</p>
          </div>
          <ul className="vs-capgrid">
            {CAPABILITIES.map((c, i) => (
              <li key={c.slug} style={{ display: 'contents' }}>
                <a href={`/capabilities/${c.slug}`} className={`vs-capcard${i === 0 ? ' feature' : ''}`}>
                  <div className="vs-media">{c.photo ? <img src={c.photo} alt={`${c.name} example kitchen`} loading="lazy" /> : <Blueprint label={c.name} />}</div>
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

      <div className="vs-sec alt">
        <div className="vs-wrap vs-split">
          <div>
            <div className="vs-sec-head"><div className="vs-mono">02 / Our role</div><h2 className="vs-h2">We handle the supply side so your crew can focus on install.</h2></div>
            <p className="vs-p">Vulpine works between the plans and the delivery. We review the drawings, specifications, finish schedules, unit matrices, and quantities; source products that fit the requirements; prepare pricing with clear inclusions, exclusions, assumptions, and alternates; and coordinate ordering, freight, and delivery against the project schedule.</p>
            <p className="vs-p">We work alongside the builder and installation team. We are a supplier: we do not manage the construction project or perform installation.</p>
            <div className="vs-btnrow"><a className="vs-btn ghost" href="/about">About Vulpine</a><a className="vs-btn ghost" href="/our-process">Our process</a></div>
          </div>
          <ul className="vs-cells c2" aria-label="Where supply meets the project">
            {industries.slice(0, 4).map((it) => (
              <li key={it.id} className="vs-cell"><h3 className="vs-h3" style={{ marginTop: 0, fontSize: 17 }}>{it.name}</h3><p className="vs-p" style={{ fontSize: 13.5 }}>{it.points[0]}.</p></li>
            ))}
            <li className="vs-cell" style={{ gridColumn: 'span 2' }}><a className="vs-link" href="/industries">See how supply fits each project type and buyer →</a></li>
          </ul>
        </div>
      </div>

      <div className="vs-sec">
        <div className="vs-wrap">
          <div className="vs-sec-head"><div className="vs-mono">03 / Completed projects</div><h2 className="vs-h2">Completed environments.</h2></div>
          <ul className="vs-cardgrid">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a className="vs-card" href={`/projects/${p.slug}`}>
                  <div className="vs-media wide"><img src={`/projects/${p.slug}/${p.cover}-sm.webp`} alt={`${p.name} completed project`} loading="lazy" width="640" height="427" /></div>
                  <div className="body"><span className="vs-mono">{p.status}</span><h3 className="vs-h3" style={{ fontSize: 22 }}>{p.name}</h3><span className="vs-link" style={{ marginTop: 12 }}>View gallery →</span></div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="vs-dark" style={{ padding: '88px 0' }}>
        <div className="vs-wrap vs-split">
          <div>
            <div className="vs-sec-head"><div className="vs-mono">04 / Case study</div><h2 className="vs-h2" style={{ color: '#fff' }}>{feature.title}</h2></div>
            <p className="vs-p">{feature.summary}</p>
            <div className="vs-btnrow"><a className="vs-btn orange" href={`/case-studies/${feature.slug}`}>Read the case study</a><a className="vs-btn ghost" href="/case-studies">All case studies</a></div>
          </div>
          <div className="vs-cells c3" style={{ background: 'transparent' }}>
            {feature.results.map(([v, l]) => (
              <div key={l} className="vs-cell" style={{ padding: 20 }}><strong style={{ fontSize: 26, letterSpacing: '-0.04em', display: 'block' }}>{v}</strong><span className="vs-mono" style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10 }}>{l}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="vs-sec">
        <div className="vs-wrap">
          <div className="vs-sec-head"><div className="vs-mono">05 / Process</div><h2 className="vs-h2">From plans to project delivery.</h2></div>
          <ol className="vs-cells c4">
            {PROCESS.map((s, i) => (
              <li key={s.title} className="vs-cell"><span className="n">{String(i + 1).padStart(2, '0')}</span><h3 className="vs-h3" style={{ fontSize: 16 }}>{s.title}</h3></li>
            ))}
          </ol>
          <div className="vs-btnrow"><a className="vs-btn ghost" href="/our-process">See the full process</a></div>
        </div>
      </div>

      <div className="vs-sec alt">
        <div className="vs-wrap">
          <div className="vs-sec-head"><div className="vs-mono">06 / Start here</div><h2 className="vs-h2">Choose your next step.</h2></div>
          <div className="vs-cells c3">
            <a className="vs-cell" href="/submit-project"><h3 className="vs-h3" style={{ marginTop: 0 }}>Submit a project</h3><p className="vs-p">Send plans, specifications, or scope for review.</p><span className="vs-link" style={{ marginTop: 14 }}>Start intake →</span></a>
            <a className="vs-cell" href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer"><h3 className="vs-h3" style={{ marginTop: 0 }}>Invite us to bid</h3><p className="vs-p">Send a bid invitation through our BuildingConnected profile.</p><span className="vs-link" style={{ marginTop: 14 }}>Open profile ↗</span></a>
            <a className="vs-cell" href="/partners"><h3 className="vs-h3" style={{ marginTop: 0 }}>Discuss a partnership</h3><p className="vs-p">Supply, service, project, and business partnerships.</p><span className="vs-link" style={{ marginTop: 14 }}>Partners →</span></a>
          </div>
        </div>
      </div>

      <CtaBand title={['Send us the plans.', 'We’ll take it from there.']} text="Built on supply. Backed by service." />
    </>
  );
}
