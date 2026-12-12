import PageHead, { crumbLd } from '../../../components/site/PageHead';
import JsonLd from '../../../components/JsonLd';
import CtaBand from '../../../components/site/CtaBand';
import { PROCESS } from '../../../lib/site/content';

export const metadata = {
  title: 'Our Process',
  description:
    'The Vulpine procurement sequence from project information to delivery: scope review, clarification, category pricing, proposal, award, orders, and coordinated releases.',
  alternates: { canonical: '/our-process' },
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd schema={crumbLd([{ label: 'Our Process', href: '/our-process' }])} />
      <PageHead
        crumbs={[{ label: 'Our Process' }]}
        eyebrow="Our Process"
        title="From plans to project delivery."
        lede="The same sequence runs on every project, whether it is one building or a portfolio. For each stage: what we receive, what we do, and what moves forward."
      />
      <div className="vs-sec">
        <div className="vs-wrap">
          <ol className="vs-steps">
            {PROCESS.map((s, i) => (
              <li key={s.title}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="vs-h3" style={{ fontSize: 22 }}>{s.title}</h2>
                  <p className="vs-p" style={{ marginTop: 12 }}>{s.text}</p>
                </div>
                <div className="cols">
                  <div><span className="vs-mono">We receive</span><ul className="vs-dash">{s.receive.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  <div><span className="vs-mono">We do</span><ul className="vs-dash">{s.do.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  <div><span className="vs-mono">Moves forward</span><ul className="vs-dash">{s.next.map((x) => <li key={x}>{x}</li>)}</ul></div>
                </div>
              </li>
            ))}
          </ol>
          <div className="vs-note">
            <strong>Schedule and commitments.</strong> The sequence above is how we work, not a promise of dates. A proposed schedule is a plan built from the information we have. It becomes a confirmed supplier commitment only when we state it as one, in writing, for a defined scope.
          </div>
          <p className="vs-p" style={{ marginTop: 28 }}>
            See how this works in practice in the <a href="/case-studies" style={{ textDecoration: 'underline' }}>case studies</a>, or start with <a href="/submit-project" style={{ textDecoration: 'underline' }}>project intake</a>.
          </p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
