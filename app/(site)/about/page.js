import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import CtaBand from '../../../components/site/CtaBand';
import Blueprint from '../../../components/site/Blueprint';
import { PRINCIPLES } from '../../../lib/site/content';

export const metadata = {
  title: 'About',
  description:
    'Vulpine is an interior finishes supply company. We exist to make interior-finish procurement simpler and more dependable for the teams responsible for getting projects built.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'About', href: '/about' }])} />
      <PageHead
        crumbs={[{ label: 'About' }]}
        eyebrow="About"
        title="An interior finishes supply company."
        lede="Vulpine supplies interior finish products for builders, developers, general contractors, and project teams nationwide, including cabinets, countertops, doors, windows, flooring, and more."
      />
      <div className="vs-sec">
        <div className="vs-wrap vs-split wide-l">
          <div>
            <div className="vs-sec-head"><div className="vs-mono">01 / What we do</div><h2 className="vs-h2">Between project demand<br />and product supply.</h2></div>
            <p className="vs-p">Every project needs the same categories of interior finish material, and almost every project sources them the same way: separately. Cabinets from one vendor, countertops from another, doors and trim from somewhere else, each with its own quote, its own lead time, and its own delivery date.</p>
            <p className="vs-p">Vulpine sits between that demand and the supply that serves it. We take the plans, specifications, and schedules a project is already working from, source the categories in scope, and return pricing the project team can use, then coordinate procurement and delivery against the real schedule.</p>
            <p className="vs-p">We are a supplier. We do not perform the construction work, manage the project, or carry the installation scope. We work alongside the builder and the installation team. What we carry is the material side, and the coordination that makes it dependable.</p>
          </div>
          <div className="vs-panel" style={{ padding: 0 }}>
            <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--vs-line)', display: 'flex', justifyContent: 'space-between' }} className="vs-mono"><span>Mission</span></div>
            <p className="vs-h3" style={{ padding: 24, fontWeight: 500, fontSize: 19, lineHeight: 1.35 }}>Make interior-finish procurement simpler, faster, and more dependable for the teams responsible for getting projects built.</p>
            <div className="vs-media" style={{ border: 0, borderTop: '1px solid var(--vs-line)', background: 'var(--vs-bg)' }}><Blueprint /></div>
          </div>
        </div>
      </div>
      <div className="vs-sec alt">
        <div className="vs-wrap">
          <div className="vs-sec-head">
            <div className="vs-mono">02 / How we operate</div>
            <h2 className="vs-h2">Six things the work actually runs on.</h2>
            <p className="vs-lede">None of this is complicated. It is the part that gets skipped when supply is treated as a transaction instead of a relationship.</p>
          </div>
          <div className="vs-cells c3">
            {PRINCIPLES.map(([t, d], i) => (
              <div key={t} className="vs-cell"><span className="n">{String(i + 1).padStart(2, '0')}</span><h3 className="vs-h3">{t}</h3><p className="vs-p">{d}</p></div>
            ))}
          </div>
          <p className="vs-p" style={{ marginTop: 28 }}>See the sequence in <a href="/our-process" style={{ textDecoration: 'underline' }}>Our Process</a> and the practice in the <a href="/case-studies" style={{ textDecoration: 'underline' }}>case studies</a>.</p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
