'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// items: [{ id, cat, staged }], labels: { cat: 'Kitchens' }, base: '/projects/slug'
export default function Gallery({ project, items, order, labels, alts }) {
  const base = `/projects/${project}`;
  const cats = order.filter((c) => items.some((i) => i.cat === c));
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(-1);
  const opener = useRef(null);
  const closeBtn = useRef(null);

  const shown = useMemo(() => (filter === 'all' ? items.filter((i) => i.cat !== 'floorplan') : items.filter((i) => i.cat === filter)), [items, filter]);
  const count = (c) => items.filter((i) => i.cat === c).length;
  const allCount = items.filter((i) => i.cat !== 'floorplan').length;

  const close = useCallback(() => {
    setOpen(-1);
    opener.current?.focus();
  }, []);
  const step = useCallback((d) => setOpen((i) => (i < 0 ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open < 0) return undefined;
    closeBtn.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const f = Array.from(document.querySelectorAll('.vs-lb button'));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [open, close, step]);

  const alt = (it, n) => `${alts[it.cat]} photo ${n}`;
  const current = open >= 0 ? shown[open] : null;

  return (
    <div>
      <div className="vs-filters" role="group" aria-label="Filter gallery">
        <button type="button" className="vs-chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          All photos<span>{allCount}</span>
        </button>
        {cats.map((c) => (
          <button key={c} type="button" className="vs-chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {labels[c]}<span>{count(c)}</span>
          </button>
        ))}
      </div>
      <p className="vs-fine" aria-live="polite" style={{ marginBottom: 14 }}>
        Showing {shown.length} {shown.length === 1 ? 'image' : 'images'}
      </p>
      <ul className="vs-thumbs">
        {shown.map((it, i) => (
          <li key={it.id}>
            <button
              type="button"
              className={`vs-thumb${it.cat === 'floorplan' ? ' fp' : ''}`}
              aria-label={`Enlarge: ${alt(it, i + 1)}`}
              onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
            >
              <img src={`${base}/${it.id}-sm.webp`} alt={alt(it, i + 1)} loading="lazy" decoding="async" width="640" height="427" />
            </button>
          </li>
        ))}
      </ul>
      {current ? (
        <div className="vs-lb" role="dialog" aria-modal="true" aria-label="Enlarged image" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <button ref={closeBtn} type="button" className="close" onClick={close} aria-label="Close enlarged image">×</button>
          <button type="button" className="prev" onClick={() => step(-1)} aria-label="Previous image">‹</button>
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <img src={`${base}/${current.id}-lg.webp`} alt={alt(current, open + 1)} />
            <figcaption>{labels[current.cat]} · {open + 1} / {shown.length}</figcaption>
          </figure>
          <button type="button" className="next" onClick={() => step(1)} aria-label="Next image">›</button>
        </div>
      ) : null}
    </div>
  );
}
