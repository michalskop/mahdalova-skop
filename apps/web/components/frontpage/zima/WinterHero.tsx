'use client';

/* Zimní hlavička titulní stránky: vlevo se střídají ilustrované zimní motivy (jemné prolínání),
   přes celou hlavičku, i za nápisem, padá sníh. Zobrazuje se jen od 1. 12. do konce února
   (rozhoduje datum v prohlížeči čtenáře, protože web je statický export).
   Přístupnost: kdo má v systému omezený pohyb, uvidí jen statický obrázek; tlačítko vlevo dole
   pohyb zastaví (WCAG 2.2.2 – pohyb delší než 5 s musí jít zastavit). */

import { useEffect, useRef, useState } from 'react';
import { ORDER, sceneSvg } from './zimniMotivy';
import s from './WinterHero.module.css';

const D = 20; // jak dlouho zůstane jeden motiv (s)
const F = 2.2; // jak dlouho trvá rozplynutí i vynoření motivu (s)
const ICE = '#dce6ff';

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
}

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
    let special: [HTMLElement, number, number][] = [];

    const paint = () => {
      const p = pausedRef.current;
      host.style.opacity = String(p ? 1 : smooth(Math.min((D - t) / F, t / F)));
      motion((t * 7) / D, (cl, v, op) => {
        els[cl]?.forEach((n) => {
          if (v) n.setAttribute('transform', v);
          else (n as HTMLElement).style.opacity = String(op);
        });
      });
      for (const [el, d, x] of special) {
        const f = clamp((t - 0.3 - d) / 1.7);
        el.style.opacity = String(f * (Number(el.getAttribute('opacity')) || 1));
        if (x) el.setAttribute('transform', 'translate(' + x * (1 - f) ** 3 + ' ' + -48 * (1 - f) ** 3 + ')');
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
      special = Array.from(svg.querySelectorAll<HTMLElement>('.light,.bead')).map((e) => [
        e,
        parseFloat(e.style.getPropertyValue('--d')),
        parseFloat(e.style.getPropertyValue('--x')),
      ]);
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

    show(0, t);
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
    <div ref={rootRef} className={s.root} aria-hidden="false">
      <div ref={sceneRef} className={s.scene} aria-hidden="true" />
      <canvas ref={snowRef} className={s.snow} aria-hidden="true" />
      <button
        type="button"
        className={s.pause}
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Spustit zimní animaci' : 'Zastavit zimní animaci'}
        title={paused ? 'Spustit animaci' : 'Zastavit animaci'}
      >
        {paused ? '▶' : '❚❚'}
      </button>
    </div>
  );
}
