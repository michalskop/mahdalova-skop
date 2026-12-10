'use client';

import { useEffect, useRef } from 'react';
import { ZAKOTVENO_EVENT } from '@/components/common/SupportPopup';

// „Další články“ lícují dole se sloupcem vedle (Kateřina 10. 12. 2026): když je
// newsletter + Slunečnice (tablet) nebo levá část bloku (desktop) delší než béžový box,
// doplní se další titulky – jen tolik, kolik se vejde, aniž by se blok prodloužil.
// Prvních 6 je vidět vždy (i bez JavaScriptu, ZAKLAD_DALSICH v TopVox), náhradní mají data-navic.

export default function DoplneniDalsich() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const box = ref.current?.closest<HTMLElement>('[data-dalsi-box]');
    const grid = box?.closest<HTMLElement>('[data-vox-grid]');
    if (!box || !grid) return;
    const navic = Array.from(box.querySelectorAll<HTMLElement>('[data-navic]'));
    if (!navic.length) return;
    let raf = 0;
    const fit = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        navic.forEach((el) => { el.hidden = true; });
        box.style.setProperty('--doplnit', '0px');
        const vyska = () => grid.getBoundingClientRect().height;
        const h0 = vyska();
        // když se titulek nevejde, zkusí se další (kratší); pořadí podle data zůstává
        for (const el of navic) {
          el.hidden = false;
          if (vyska() > h0 + 0.5) el.hidden = true;
        }
        // zbytek místa (méně než jeden titulek) rozprostřít do mezer mezi titulky
        const viditelne = Array.from(box.querySelectorAll<HTMLElement>('[data-polozka]')).filter((el) => !el.hidden);
        const posledni = viditelne[viditelne.length - 1];
        if (!posledni) return;
        const spodek = box.getBoundingClientRect().bottom - parseFloat(getComputedStyle(box).paddingBottom);
        const zbytek = spodek - posledni.getBoundingClientRect().bottom;
        if (zbytek > 1) box.style.setProperty('--doplnit', `${Math.floor(zbytek / viditelne.length)}px`);
      });
    };
    fit();
    // přepočet jen při změně šířky (ne výšky – tu měníme sami) a když se objeví Slunečnice
    let sirka = grid.getBoundingClientRect().width;
    const ro = new ResizeObserver(() => {
      const w = grid.getBoundingClientRect().width;
      if (Math.abs(w - sirka) > 0.5) { sirka = w; fit(); }
    });
    ro.observe(grid);
    const pozde = window.setTimeout(fit, 400);
    window.addEventListener(ZAKOTVENO_EVENT, fit);
    document.fonts?.ready.then(fit);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(pozde);
      window.removeEventListener(ZAKOTVENO_EVENT, fit);
    };
  }, []);
  return <span ref={ref} hidden />;
}
