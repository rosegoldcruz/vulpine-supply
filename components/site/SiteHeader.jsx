'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV } from '../../lib/site/content';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname() || '/';
  const current = (href) => path === href || path.startsWith(href + '/');

  return (
    <header className="vs-header">
      <div className="vs-wrap">
        <a href="/" className="vs-logo" aria-label="Vulpine home">
          Vulpine<span>.</span>
        </a>
        <div id="vs-nav" role="navigation" aria-label="Primary" className={`vs-links${open ? ' open' : ''}`}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={current(item.href) ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="vs-right">
          <a href="/contact" aria-current={current('/contact') ? 'page' : undefined}>Contact</a>
          <a href="/submit-project" className="vs-btn sm">Submit a Project</a>
          <button
            type="button"
            className="vs-menu-btn"
            aria-expanded={open}
            aria-controls="vs-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
