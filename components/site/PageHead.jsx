export default function PageHead({ crumbs = [], eyebrow, title, lede, children }) {
  return (
    <div className="vs-pagehead">
      <div className="vs-wrap">
        <ol className="vs-crumbs vs-mono" aria-label="Breadcrumb" style={{ listStyle: 'none', padding: 0 }}>
          <li><a href="/">Home</a></li>
          {crumbs.map((c, i) => (
            <li key={c.label} style={{ display: 'flex', gap: 8 }}>
              <span aria-hidden="true">/</span>
              {c.href && i < crumbs.length - 1 ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
            </li>
          ))}
        </ol>
        {eyebrow ? <span className="vs-kicker vs-mono">{eyebrow}</span> : null}
        <h1 className="vs-h1">{title}</h1>
        {lede ? <p className="vs-lede">{lede}</p> : null}
        {children}
      </div>
    </div>
  );
}

export const crumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.label || it.name,
    item: `https://vulpinehomes.com${it.href || it.path || ''}`,
  })),
});
