'use client';
/* Kopie z apps/web/components/frontpage/zima (DataTimes) – při změně upravit obě; popisky tlačítka anglicky. */

/* Zimní hlavička titulní stránky: vlevo se střídají ilustrované zimní motivy (jemné prolínání),
   přes celou hlavičku, i za nápisem, padá sníh. Zobrazuje se jen od 1. 12. do konce února
   (rozhoduje datum v prohlížeči čtenáře, protože web je statický export).
   Přístupnost: kdo má v systému omezený pohyb, uvidí jen statický obrázek; tlačítko vpravo dole
   pohyb zastaví (WCAG 2.2.2 – pohyb delší než 5 s musí jít zastavit).
   Na mobilu je ilustrace nahoře vlevo a nadpis pod ní. */

import { useEffect, useRef, useState } from 'react';
import { NAMES, ORDER, sceneSvg } from './zimniMotivy';
import s from './WinterHero.module.css';

const D = 9.4; // délka jednoho motivu (s): 5 s plně vidět + 2 × 2,2 s prolínání
const F = 2.2; // jak dlouho trvá rozplynutí i vynoření motivu (s)
const ICE = '#e9ebfa';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};

export function jeZimniObdobi(d: Date = new Date()) {
  const m = d.getMonth();
  return m === 11 || m === 0 || m === 1;
}

type Setter = (cl: string, v: string | null, op?: number) => void;

/* drobné pohyby uvnitř ilustrací; u je poměr uplynulé doby motivu (0–1) */
function motion(t: number, set: Setter) {
  const u = t / 7;
  const b = Math.sin(Math.PI * u);
  const q = b * b;
  set('breath', 'translate(0 ' + -3 * Math.sin(2 * Math.PI * u) ** 2 + ')');
  set('cab', 'translate(' + (u - 0.5) * 208 + ' ' + (0.5 - u) * 66.56 + ')');
  set('rail', 'translate(' + (u - 0.5) * 146 + ' 6)');
  set('pupil', 'translate(' + -9 * q + ' 0)');
  set('turn', 'rotate(' + -11 * q + ' 173 116)');
  set('head', 'rotate(' + 10 * Math.sin(2 * Math.PI * u) * q + ' 189 91)');
  set('blink', null, Math.abs(t - 3) < 0.09 ? 0 : 1);
  set('star', null, 0.65 + 0.35 * Math.sin(3 * t));
  /* hýl: větvička se houpe ve větru, dvě vlny přes sebe, ať to nepůsobí jako kyvadlo */
  set('sway', 'rotate(' + (1.3 * Math.sin(2 * Math.PI * u * 2.5) + 0.5 * Math.sin(2 * Math.PI * u * 6.3 + 1)) + ' -8 198)');
  /* Za soumraku: minutová ručička se v půlce motivu na chvíli rozběhne a tiká jako vteřinová (10 tiků po 6°) */
  set('clockMin', 'rotate(' + 6 * Math.floor(10 * clamp((t - 2.5) / 3.5)) + ' 148 119)');
  /* liška: ocas se ve spánku pomalu pohupuje (asi 3 pohyby za motiv) */
  set('tail', 'rotate(' + 2.2 * Math.sin(2 * Math.PI * u * 3) + ' 85 160)');
}

/* okna městečka: jako ve skutečném městě večer se za celý motiv (20 s) změní jen pár oken
   (asi 5 %), každé jen jednou a pozvolna – rozsvícení i zhasnutí se prolne během 3 s */
const GOLD = '#ffcf02';
const INK = '#161730';
const FADE = 3; // s
const hash = (x: number) => {
  const v = Math.sin(x * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, f: number) => {
  const A = rgb(a);
  const B = rgb(b);
  return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(',') + ')';
};
/* Strom ze světel: žárovičky na řetězu jemně a nepravidelně problikávají, každá svým tempem,
   jakmile dosedne na místo (žádné společné blesky ani vlny). Záře = mírně větší poloměr a obrys
   v brandYellow.6 (#ffcf02). d = zpoždění kuličky (0 dole, 2,5 s nahoře), i = pořadí kuličky. */
function glow(t: number, d: number, _i: number) {
  /* náhoda podle místa kuličky na řetězu (d), ne podle pořadí vykreslení (to je seřazené odzadu dopředu) */
  const seat = 2 + d; // kdy kulička dosedne
  const start = seat + 0.3 + hash(d * 131.7 + 0.37) * 1.4; // bliká hned po dosednutí, už během navíjení
  if (t < start) return 0;
  const rate = 0.7 + hash(d * 71.3 + 0.7) * 1.3; // každá žárovička jiným tempem
  return 0.7 * Math.max(0, Math.sin((t - start) * rate + 0.6)) ** 18; // krátké, řídké rozsvícení
}
type Win = { el: SVGElement; from: string; to: string; start: number };

type Flake = { x: number; y: number; r: number; v: number; ph: number; amp: number; a: number };

export default function WinterHero() {
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const paintRef = useRef<(() => void) | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const snowRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (jeZimniObdobi()) setOn(true);
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    paintRef.current?.();
  }, [paused]);

  useEffect(() => {
    if (!on) return;
    const root = rootRef.current;
    const host = sceneRef.current;
    const canvas = snowRef.current;
    if (!root || !host || !canvas) return;
    const g = canvas.getContext('2d');
    if (!g) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      pausedRef.current = true;
      setPaused(true);
    }

    /* ---- střídání motivů ---- */
    const list = ORDER.slice();
    let pos = 0;
    let t = reduce ? 5 : 0.55;
    let els: Record<string, NodeListOf<Element>> = {};
    let special: [HTMLElement, number, number, number, boolean, string][] = [];
    let twinkle: Win[] = [];

    const paint = () => {
      const p = pausedRef.current;
      host.style.opacity = String(p ? 1 : smooth(Math.min((D - t) / F, t / F)));
      motion((t * 7) / D, (cl, v, op) => {
        els[cl]?.forEach((n) => {
          if (v) n.setAttribute('transform', v);
          else (n as HTMLElement).style.opacity = String(op);
        });
      });
      special.forEach(([el, d, x, r0, bead, fill0], i) => {
        const f = clamp((t - 0.3 - d) / 1.7);
        const q = bead && !p ? glow(t, d, i) : 0;
        if (bead) {
          /* bliknutí: žárovička se rozzáří do teplé bílé (brandYellow.0) a trochu zvětší, vepředu i vzadu stejně */
          el.setAttribute('fill', q > 0.01 ? mix(fill0, '#fffdf0', 0.85 * q) : fill0);
          const o0 = Number(el.getAttribute('opacity')) || 1; // přední (o0≈1) blikají výrazněji: víc zvětšení a širší záře
          el.setAttribute('r', String(r0 * (1 + (0.3 + 0.6 * o0) * q)));
          el.setAttribute('stroke-width', String((3 + 6 * o0) * q));
          el.setAttribute('stroke-opacity', String((0.3 + 0.35 * o0) * q));
        }
        el.style.opacity = String(f * (bead ? (Number(el.getAttribute('opacity')) || 1) * (1 - 0.5 * q) + 0.5 * q : Number(el.getAttribute('opacity')) || 1));
        if (x) el.setAttribute('transform', 'translate(' + x * (1 - f) ** 3 + ' ' + -48 * (1 - f) ** 3 + ')');
      });
      if (!p) {
        for (const w of twinkle) {
          const f = smooth((t - w.start) / FADE);
          w.el.setAttribute('fill', f <= 0 ? w.from : f >= 1 ? w.to : mix(w.from, w.to, f));
        }
      }
    };
    const show = (p: number, at: number) => {
      pos = p;
      t = at;
      host.innerHTML =
        '<svg viewBox="0 0 370 230" aria-hidden="true" focusable="false">' + sceneSvg(list[pos]) + '</svg>';
      const svg = host.firstElementChild as SVGSVGElement;
      els = {};
      motion(0, (c) => {
        els[c] = svg.querySelectorAll('.' + c);
      });
      special = Array.from(svg.querySelectorAll<HTMLElement>('.light,.bead')).map((e) => {
        const bead = e.classList.contains('bead');
        if (bead) e.setAttribute('stroke', GOLD);
        return [
          e,
          parseFloat(e.style.getPropertyValue('--d')),
          parseFloat(e.style.getPropertyValue('--x')),
          Number(e.getAttribute('r')) || 0,
          bead,
          e.getAttribute('fill') || GOLD,
        ];
      });
      /* vybrat asi 5 % oken; rozsvícené zhasne, tmavé se rozsvítí, každé v jiný okamžik, jakmile je motiv celý vidět */
      twinkle = Array.from(svg.querySelectorAll<SVGElement>('.light'))
        .map((el, i) => ({ el, h: hash(i + 0.5) }))
        .filter(({ h }) => h < 0.05)
        .map(({ el, h }) => {
          const from = el.getAttribute('fill') === GOLD ? GOLD : INK;
          return { el, from, to: from === GOLD ? INK : GOLD, start: F + (h / 0.05) * (D - 2 * F - FADE + 2) };
        });
      paint();
    };
    paintRef.current = paint;

    /* ---- sníh přes celou hlavičku ---- */
    let flakes: Flake[] = [];
    let sw = 0;
    let sh = 0;
    let st = 0;
    const newFlake = (init: boolean): Flake => ({
      x: Math.random() * sw,
      y: init ? Math.random() * sh : -4,
      r: 0.6 + Math.random() * 1.8,
      v: 8 + Math.random() * 16,
      ph: Math.random() * 6.3,
      amp: 3 + Math.random() * 9,
      a: 0.3 + Math.random() * 0.6,
    });
    const sizeSnow = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = r.width;
      sh = r.height;
      canvas.width = sw * dpr;
      canvas.height = sh * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((sw * sh) / 3000);
      while (flakes.length < n) flakes.push(newFlake(true));
      flakes = flakes.slice(0, n);
    };
    const drawSnow = (dt: number) => {
      st += dt;
      const wind = 5 + 4 * Math.sin(st * 0.15);
      g.clearRect(0, 0, sw, sh);
      g.fillStyle = ICE;
      for (const f of flakes) {
        f.y += f.v * dt;
        f.x += wind * dt * 0.5;
        if (f.y > sh + 5 || f.x > sw + 10) {
          Object.assign(f, newFlake(false));
          f.x = Math.random() * (sw + 20) - 20;
        }
        const x = f.x + Math.sin(st * 0.6 + f.ph) * f.amp;
        g.globalAlpha = f.a * Math.max(0, Math.min(1, (sh - f.y) / 30, (f.y + 4) / 15));
        g.beginPath();
        g.arc(x, f.y, f.r, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    };

    /* ---- jedna smyčka pro obojí; stojí, když je hlavička mimo obrazovku nebo záložka skrytá ---- */
    let visible = true;
    let last = 0;
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (pausedRef.current || !visible || document.hidden) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt;
      if (t >= D) show((pos + 1) % list.length, 0);
      else paint();
      drawSnow(dt);
    };

    const ro = new ResizeObserver(() => {
      sizeSnow();
      drawSnow(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(root);

    /* náhled konkrétního motivu: ?zima=liska (lanovka, hyl, tramvaj, soumrak, sova, strom) */
    const want = new URLSearchParams(window.location.search).get('zima');
    const strip = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const start = want ? list.findIndex((i) => strip(NAMES[i]).includes(strip(want))) : -1;
    show(Math.max(0, start), t);
    sizeSnow();
    drawSnow(0);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      paintRef.current = null;
      host.innerHTML = '';
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
    {/* na mobilu odsune nadpis pod ilustraci (na desktopu skryté) */}
    <div className={s.mobileSpace} aria-hidden="true" />
    <div ref={rootRef} className={s.root}>
      <div ref={sceneRef} className={s.scene} aria-hidden="true" />
      <canvas ref={snowRef} className={s.snow} aria-hidden="true" />
      <button
        type="button"
        className={s.pause}
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play winter animation' : 'Pause winter animation'}
        title={paused ? 'Play animation' : 'Pause animation'}
      >
        {paused ? '▶' : '❚❚'}
      </button>
    </div>
    </>
  );
}
