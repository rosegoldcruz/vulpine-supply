import { notFound } from 'next/navigation';
import PageHead, { crumbLd } from '../../../../components/site/PageHead';
import JsonLd from '../../../../components/JsonLd';
import Blueprint from '../../../../components/site/Blueprint';
import CtaBand from '../../../../components/site/CtaBand';
import { CAPABILITIES, capabilityBySlug } from '../../../../lib/site/content';

export function generateStaticParams() {
  return CAPABILITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = capabilityBySlug(slug);
  if (!c) return {};
  return {
    title: `${c.name} Supply`,
    description: `${c.card} What ${c.name.toLowerCase()} scope covers, the project information Vulpine needs, and how to request pricing.`.slice(0, 300),
    alternates: { canonical: `/capabilities/${c.slug}` },
  };
}

export default async function CapabilityPage({ params }) {
  const { slug } = await params;
  const c = capabilityBySlug(slug);
  if (!c) notFound();
  const bySlug = (s) => CAPABILITIES.find((x) => x.slug === s);

  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Capabilities', href: '/capabilities' }, { label: c.name, href: `/capabilities/${c.slug}` }])} />
      <PageHead
        crumbs={[{ label: 'Capabilities', href: '/capabilities' }, { label: c.name }]}
        eyebrow={c.badge ? `${c.badge}` : 'Capability'}
        title={c.name}
        lede={c.summary}
      >
        <div className="vs-btnrow">
          <a className="vs-btn orange" href={`/submit-project?category=${encodeURIComponent(c.name)}`}>Request project pricing</a>
          <a className="vs-btn ghost" href="/our-process">How we work</a>
        </div>
      </PageHead>

      <div className="vs-sec">
        <div className="vs-wrap vs-split wide-l">
          <div>
            <h2 className="vs-h2">What {c.name.toLowerCase()} covers</h2>
            <ul className="vs-dash" style={{ marginTop: 18 }}>{c.covers.map((x) => <li key={x}>{x}</li>)}</ul>

            {c.collections ? (
              <>
                <span className="vs-listlabel vs-mono">Framed and frameless</span>
                <div className="vs-cardgrid" style={{ gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                  {c.collections.map((col) => (
                    <div key={col.name} className="vs-card nopic">
                      <div className="vs-media wide"><img src={col.image} alt={`${col.name} ${col.type.toLowerCase()}`} loading="lazy" /></div>
                      <div className="body">
                        <span className="vs-mono">{col.type}</span>
                        <h3 className="vs-h3">{col.name}</h3>
                        <p className="vs-p">{col.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="vs-fine" style={{ marginTop: 14 }}>Construction details, finishes, and availability are confirmed per project. None are assumed on this page.</p>
              </>
            ) : null}

            <h2 className="vs-h2" style={{ marginTop: 56 }}>Specifications and selections that affect sourcing</h2>
            <ul className="vs-dash" style={{ marginTop: 18 }}>{c.specs.map((x) => <li key={x}>{x}</li>)}</ul>

            <h2 className="vs-h2" style={{ marginTop: 56 }}>How it connects to adjacent categories</h2>
            <ul className="vs-dash" style={{ marginTop: 18 }}>
              {c.adjacent.map(([s, why]) => {
                const a = bySlug(s);
                return <li key={s}><a href={`/capabilities/${s}`} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>{a.name}</a>. {why}</li>;
              })}
            </ul>
            {c.slug === 'cabinets' || c.slug === 'vanities' || c.slug === 'doors' ? (
              <p className="vs-p" style={{ marginTop: 18 }}>Hardware is quoted with this category when the specification calls for it.</p>
            ) : null}
            {c.extra ? (
              <div className="vs-panel" style={{ marginTop: 40 }}>
                <span className="vs-mono">Optional</span>
                <p className="vs-p">{c.extra.text}</p>
                <a className="vs-link" style={{ marginTop: 12 }} href={c.extra.href}>{c.extra.label} →</a>
              </div>
            ) : null}
          </div>

          <aside className="vs-side" aria-label="What we need from you">
            <div className="vs-media" style={{ marginBottom: 20 }}>
              {c.photo ? <img src={c.photo} alt={`${c.name} example kitchen`} /> : <Blueprint label={c.name} />}
            </div>
            <div className="vs-panel">
              <span className="vs-mono">Project information we need</span>
              <ul className="vs-dash">{c.needs.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="vs-p" style={{ marginTop: 18, fontSize: 13.5 }}>Partial information is fine. If something is missing that we need to price accurately, we will ask.</p>
            </div>
          </aside>
        </div>
      </div>

      <div className="vs-sec alt">
        <div className="vs-wrap">
          <div className="vs-sec-head">
            <div className="vs-mono">Keep exploring</div>
            <h2 className="vs-h2">Where this fits</h2>
          </div>
          <div className="vs-cells c3">
            <a className="vs-cell" href="/industries"><h3 className="vs-h3" style={{ marginTop: 0 }}>Industries</h3><p className="vs-p">How supply fits the project type and the buyer.</p></a>
            <a className="vs-cell" href="/projects"><h3 className="vs-h3" style={{ marginTop: 0 }}>Projects</h3><p className="vs-p">Completed environments.</p></a>
            <a className="vs-cell" href="/case-studies"><h3 className="vs-h3" style={{ marginTop: 0 }}>Case studies</h3><p className="vs-p">How the work is executed when it gets difficult.</p></a>
          </div>
        </div>
      </div>
      <CtaBand title={[`Send the ${c.name.toLowerCase()} scope.`, 'We will price it.']} text="Plans, specifications, a finish schedule, or a bid invitation is enough to start." />
    </>
  );
}
