'use client';

import { useEffect, useRef } from 'react';

// Hlavní karta a sloupec dvou karet vedle lícují dole (jako FeaturedHero):
// perex hlavní karty (doplněný o navazující text z těla) dostane tolik celých
// řádků, aby karta skončila co nejblíž spodku sloupce vedle, nikdy níž.
// Na mobilu (jeden sloupec) se nic nevyrovnává, zůstane výchozích 6 řádků.
const MAX = 40;

export default function LicovaniSloupcu() {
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
        const vedle = mid.getBoundingClientRect().top < excerpt.getBoundingClientRect().top;
        if (!vedle) { excerpt.style.removeProperty('-webkit-line-clamp'); return; }
        excerpt.style.setProperty('-webkit-line-clamp', String(MAX));
        // spodek poslední karty (div sloupce se v mřížce natahuje na výšku řádku)
        const spodek = (mid.lastElementChild ?? mid).getBoundingClientRect().bottom;
        const preteka = excerpt.getBoundingClientRect().bottom - spodek;
        const radky = Math.round(excerpt.getBoundingClientRect().height / lh);
        const n = preteka > 0 ? Math.max(2, radky - Math.ceil(preteka / lh)) : radky;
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
