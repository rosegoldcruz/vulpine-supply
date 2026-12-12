import { notFound } from 'next/navigation';
import PageHead, { crumbLd } from '../../../../components/site/PageHead';
import JsonLd from '../../../../components/JsonLd';
import Gallery from '../../../../components/site/Gallery';
import CtaBand from '../../../../components/site/CtaBand';
import { PROJECTS, projectBySlug, CATEGORY_LABELS, CATEGORY_ORDER, CATEGORY_ALT } from '../../../../lib/site/content';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name} | Completed Project`,
    description: `${p.name}: a completed project gallery. ${p.summary}`.slice(0, 300),
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [`/projects/${p.slug}/${p.cover}-lg.webp`] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const stagedCount = p.items.filter((i) => i.staged).length;

  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Projects', href: '/projects' }, { label: p.name, href: `/projects/${p.slug}` }])} />
      <PageHead
        crumbs={[{ label: 'Projects', href: '/projects' }, { label: p.name }]}
        eyebrow={`Completed project · ${p.status}`}
        title={p.name}
        lede={p.summary}
      />
      <div className="vs-sec">
        <div className="vs-wrap">
          <Gallery project={p.slug} items={p.items} order={CATEGORY_ORDER} labels={CATEGORY_LABELS} alts={Object.fromEntries(Object.entries(CATEGORY_ALT).map(([k, v]) => [k, `${p.name} ${v}`]))} />
          <div className="vs-note">
            {stagedCount ? 'Some photographs show a “Virtually Staged” label. Those labels are part of the original photography and are left in place. ' : ''}
            The photographs show the completed environment. They do not identify which products Vulpine supplied. Quantities, dates, location, and contract details are not published here.
          </div>
        </div>
      </div>
      <div className="vs-sec alt">
        <div className="vs-wrap">
          <div className="vs-sec-head"><div className="vs-mono">Next</div><h2 className="vs-h2">Keep going</h2></div>
          <div className="vs-cells c3">
            <a className="vs-cell" href="/projects"><h3 className="vs-h3" style={{ marginTop: 0 }}>All projects</h3><p className="vs-p">Back to completed work.</p></a>
            <a className="vs-cell" href="/capabilities"><h3 className="vs-h3" style={{ marginTop: 0 }}>Capabilities</h3><p className="vs-p">What we supply.</p></a>
            <a className="vs-cell" href="/case-studies"><h3 className="vs-h3" style={{ marginTop: 0 }}>Case studies</h3><p className="vs-p">Operational execution.</p></a>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
