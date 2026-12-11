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
    let raf = 0;
    const fit = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        box.style.setProperty('--doplnit', '0px');
        // desktop (Kateřina 11. 12. 2026): Další články končí zhruba na úrovni hlavního článku a dvojice
        // vedle něj (linka nad řadou tří karet); pod nimi newsletter a Slunečnice, celé ještě v bloku
        // Výběru, než přijdou Speciály. Titulky se přidávají, dokud box nepřesáhne linku o víc než 24 px.
        const rada = grid.querySelector<HTMLElement>('[data-vox-row]');
        if (window.matchMedia('(min-width: 992px)').matches && rada) {
          const vse = Array.from(box.querySelectorAll<HTMLElement>('[data-polozka]'));
          vse.forEach((el, i) => { el.hidden = i >= 3; });
          const cil = rada.getBoundingClientRect().top;
          for (const el of vse.slice(3)) {
            el.hidden = false;
            if (box.getBoundingClientRect().bottom > cil + 24) { el.hidden = true; break; }
          }
          const viditelne = vse.filter((el) => !el.hidden);
          const zbytek = cil - box.getBoundingClientRect().bottom;
          if (zbytek > 1) box.style.setProperty('--doplnit', `${Math.floor(zbytek / viditelne.length)}px`);
          return;
        }
        box.querySelectorAll<HTMLElement>('[data-polozka]').forEach((el) => { el.hidden = el.hasAttribute('data-navic'); });
        navic.forEach((el) => { el.hidden = true; });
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
