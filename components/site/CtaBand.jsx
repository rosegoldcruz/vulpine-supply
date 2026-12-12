import { BUILDINGCONNECTED_URL } from '../../lib/site/content';

export default function CtaBand({ title = ['Have a project?', 'Send us the plans.'], text = 'Send the plans, specifications, or scope and we will come back on the supply side.' }) {
  return (
    <div className="vs-dark vs-grid-bg" style={{ padding: '96px 0' }}>
      <div className="vs-wrap">
        <h2 className="vs-h1" style={{ color: '#fff', fontSize: 'clamp(34px,4.6vw,56px)' }}>
          {title[0]}<br />{title[1]}
        </h2>
        <p className="vs-lede">{text}</p>
        <div className="vs-btnrow">
          <a className="vs-btn orange" href="/submit-project">Submit a Project</a>
          <a className="vs-btn ghost" href={BUILDINGCONNECTED_URL} target="_blank" rel="noopener noreferrer">Invite Vulpine to Bid <span className="vs-sr">(opens BuildingConnected)</span></a>
          <a className="vs-btn ghost" href="/contact">Contact Vulpine</a>
        </div>
      </div>
    </div>
  );
}
