import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import CtaBand from '../../../components/site/CtaBand';
import { INDUSTRY_GROUPS } from '../../../lib/site/content';

export const metadata = {
  title: 'Industries',
  description:
    'How Vulpine supply fits multifamily, apartment renovations, new construction, commercial development, hospitality, senior living, residential builders, and general contractors.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Industries', href: '/industries' }])} />
      <PageHead
        crumbs={[{ label: 'Industries' }]}
        eyebrow="Industries"
        title={<>Built around the teams responsible<br />for getting projects delivered.</>}
        lede="Every market prices, schedules, and takes delivery differently. Project types and buyer roles overlap, so they are grouped separately here: what is being built, and who is buying."
      />
      <div className="vs-sec alt" style={{ borderTop: 0 }}>
        <div className="vs-wrap">
          {INDUSTRY_GROUPS.map((g, gi) => (
            <div key={g.label} style={{ marginTop: gi ? 72 : 0 }}>
              <div className="vs-sec-head" style={{ marginBottom: 24 }}>
                <div className="vs-mono">{g.label}</div>
                <p className="vs-p">{g.note}</p>
              </div>
              <div className="vs-cells c2">
                {g.items.map((it, i) => (
                  <div key={it.id} id={it.id} className="vs-cell" style={{ padding: 32 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h3 className="vs-h3" style={{ margin: 0 }}>{it.name}</h3>
                      <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <p className="vs-p" style={{ marginTop: 18 }}>{it.text}</p>
                    <ul className="vs-dash" style={{ marginTop: 18 }}>{it.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="vs-note">This page explains how supply fits each market. It is not a claim of completed work in every market. See <a href="/projects" style={{ textDecoration: 'underline' }}>Projects</a> for completed work and <a href="/capabilities" style={{ textDecoration: 'underline' }}>Capabilities</a> for what we supply.</p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
