import { notFound } from 'next/navigation';
import PageHead, { crumbLd } from '../../../../components/site/PageHead';
import JsonLd from '../../../../components/JsonLd';
import CtaBand from '../../../../components/site/CtaBand';
import { CASE_STUDIES, caseStudyBySlug, BUILDINGCONNECTED_URL } from '../../../../lib/site/content';

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) return {};
  return { title: `${c.title} | Case Study`, description: c.summary.slice(0, 300), alternates: { canonical: `/case-studies/${c.slug}` } };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) notFound();
  const others = CASE_STUDIES.filter((x) => x.slug !== c.slug);

  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Case Studies', href: '/case-studies' }, { label: c.title, href: `/case-studies/${c.slug}` }])} />
      <PageHead
        crumbs={[{ label: 'Case Studies', href: '/case-studies' }, { label: c.title }]}
        eyebrow={`Case study · ${c.kicker}`}
        title={c.title}
        lede={c.summary}
      />
      <div className="vs-sec">
        <div className="vs-wrap" style={{ maxWidth: 820 }}>
          {c.results ? (
            <div className="vs-results" role="list" aria-label="Results">
              {c.results.map(([v, l]) => <div key={l} role="listitem"><strong>{v}</strong><span>{l}</span></div>)}
            </div>
          ) : null}
          {c.sections.map((s) => (
            <div key={s.h} style={{ marginTop: 48 }}>
              <h2 className="vs-h2">{s.h}</h2>
              <div style={{ marginTop: 16 }}>{s.p.map((t) => <p key={t} className="vs-p" style={{ fontSize: 16 }}>{t}</p>)}</div>
            </div>
          ))}
          {c.note ? <p className="vs-note">{c.note}</p> : null}
          {c.bc ? (
            <p className="vs-p" style={{ marginTop: 24 }}>
              To invite Vulpine to bid, use our <a href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>BuildingConnected profile</a>. It is a link to our profile, not a connected system.
            </p>
          ) : null}
        </div>
      </div>
      <div className="vs-sec alt">
        <div className="vs-wrap">
          <div className="vs-sec-head"><div className="vs-mono">More</div><h2 className="vs-h2">Related</h2></div>
          <div className="vs-cells c3">
            {others.map((o) => (
              <a key={o.slug} className="vs-cell" href={`/case-studies/${o.slug}`}><h3 className="vs-h3" style={{ marginTop: 0 }}>{o.title}</h3><p className="vs-p">{o.kicker}</p></a>
            ))}
            <a className="vs-cell" href="/our-process"><h3 className="vs-h3" style={{ marginTop: 0 }}>Our Process</h3><p className="vs-p">The sequence these cases sit inside.</p></a>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
