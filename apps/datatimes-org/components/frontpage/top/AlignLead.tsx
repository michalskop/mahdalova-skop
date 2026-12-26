'use client';

import { useEffect, useRef } from 'react';

// The lead card ends level with the two cards beside it: its excerpt (extended with text from
// the article body) gets as many whole lines as fit. On phones (one column) nothing is measured.
const MAX = 40;

export default function AlignLead() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const grid = ref.current?.parentElement;
    const excerpt = grid?.querySelector<HTMLElement>('[data-lead-excerpt]');
    const mid = grid?.querySelector<HTMLElement>('[data-mid-col]');
    if (!grid || !excerpt || !mid) return;
    let raf = 0;
    const fit = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const lh = parseFloat(getComputedStyle(excerpt).lineHeight) || 24;
        const beside = mid.getBoundingClientRect().top < excerpt.getBoundingClientRect().top;
        if (!beside) { excerpt.style.removeProperty('-webkit-line-clamp'); return; }
        excerpt.style.setProperty('-webkit-line-clamp', String(MAX));
        // bottom of the last card (the column div itself stretches to the row height)
        const bottom = (mid.lastElementChild ?? mid).getBoundingClientRect().bottom;
        const overflow = excerpt.getBoundingClientRect().bottom - bottom;
        const lines = Math.round(excerpt.getBoundingClientRect().height / lh);
        const n = overflow > 0 ? Math.max(2, lines - Math.ceil(overflow / lh)) : lines;
        excerpt.style.setProperty('-webkit-line-clamp', String(n));
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(mid);
    ro.observe(grid);
    document.fonts?.ready.then(fit);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <span ref={ref} hidden />;
}
