import { FOOTER } from '../../lib/site/content';

export default function SiteFooter() {
  return (
    <div className="vs-foot" role="contentinfo">
      <div className="vs-wrap">
        <div className="vs-foot-grid">
          <div>
            <div className="vs-foot-logo">Vulpine<span>.</span></div>
            <p className="tag">Built on supply. Backed by service.</p>
            <p className="blurb">
              Vulpine supplies interior finish products for builders, developers, general contractors, and project
              teams nationwide, with project-focused sourcing, coordination, logistics, and service.
            </p>
          </div>
          <div>
            <h3>Company</h3>
            <ul>{FOOTER.company.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Supply</h3>
            <ul>{FOOTER.supply.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul><li><a className="msg" href="/contact">Send a message</a></li></ul>
          </div>
        </div>
        <div className="vs-foot-bottom vs-mono">
          <span>© 2026 Vulpine. All rights reserved.</span>
          <span><a href="/terms">Terms</a> · <a href="/privacy">Privacy</a> · Interior finishes supply</span>
        </div>
      </div>
    </div>
  );
}
