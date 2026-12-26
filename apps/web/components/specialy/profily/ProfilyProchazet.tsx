'use client';

// Kartotéka „Všechny profily“ (Kateřina 23. a 25. 12. 2026): ve spodní části hero na landing page i v hlavičce profilu.
// Řada linií profilu (archiv.ts), jedna linie = jeden hotový díl, nejnovější vlevo. Žádné počítadlo ani karta se jménem.
// Na landing page je kartotéka propojená s obláčkem hlav: najetí na linii přiblíží hlavu v obláčku a naopak (stav drží ProfilyStena).
// V článku (bez obláčku) se nad linií pod myší ukáže jméno s popiskem; linie aktuálního profilu svítí. Klik na linii vede na profil.

import { useRef, useState } from 'react';
import { ibmPlexSans, ibmPlexSerif } from '@/app/fonts';
import { PROFIL_D as D } from './archiv';

export type PolozkaProchazeni = { slug: string; href: string; jmeno: string; popisek: string };

const INK = '#22213f';
const ZLUTA = '#ffcf02';
const LINKA = '#c8c6d8';

const H = 100;
const SC = 0.16; // linie (x 72–238, y 64–540) zmenšená na ~76 px
const KROK = 14;

const CSS = `
.pp{position:relative;background:${INK};color:#fff;padding:14px 40px 12px;font-family:${ibmPlexSans.style.fontFamily}}
.pp-hl{display:inline-block;font-size:14px;font-weight:700;margin-bottom:4px;color:#fff;text-decoration:none}
a.pp-hl:hover{text-decoration:underline;text-underline-offset:3px}
.pp svg{display:block;width:100%;height:auto;cursor:pointer;touch-action:manipulation}
.pp-tip{position:absolute;bottom:calc(100% - 22px);transform:translateX(-50%);background:#fff;color:${INK};padding:5px 10px;border-radius:4px;white-space:nowrap;pointer-events:none;box-shadow:0 2px 8px #0003;text-align:center;line-height:1.25}
.pp-tip b{display:block;font-family:${ibmPlexSerif.style.fontFamily};font-size:16px}
.pp-tip span{font-size:12.5px}
.pp a:focus-visible{outline:2px solid ${ZLUTA};outline-offset:3px}
@media (max-width:760px){.pp{padding:12px 18px 10px}}
`;

type Props = {
  polozky: PolozkaProchazeni[];
  /** slug profilu, ve kterém kartotéka je (svítí jeho linie) */
  aktivni?: string;
  /** řízené zvýraznění z obláčku hlav (landing page) */
  pod?: string | null;
  onPod?: (slug: string | null) => void;
  /** odkaz z nadpisu „Všechny profily“ (v článku na landing page) */
  odkaz?: string;
};

export default function ProfilyProchazet({ polozky, aktivni, pod: podVen, onPod, odkaz }: Props) {
  const [podVnitr, setPodVnitr] = useState<string | null>(null);
  const rizeno = onPod !== undefined;
  const pod = rizeno ? podVen ?? null : podVnitr;
  const setPod = (s: string | null) => (rizeno ? onPod!(s) : setPodVnitr(s));
  const svgRef = useRef<SVGSVGElement>(null);

  const n = polozky.length;
  const W = Math.max(400, (n - 1) * KROK + 50);
  const x0 = -72 * SC + 6;
  const y0 = H - 540 * SC - 4;

  function najdi(clientX: number): number | null {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r || !r.width) return null;
    const x = ((clientX - r.left) / r.width) * W;
    const i = Math.round((x - x0 - 150 * SC) / KROK); // střed listu ~ x 150 linie
    return i >= 0 && i < n ? i : null;
  }

  if (!n) return null;
  const iPod = pod ? polozky.findIndex((p) => p.slug === pod) : -1;
  const tip = !rizeno && iPod >= 0 ? polozky[iPod] : null;

  return (
    <nav className="pp" aria-label="Všechny profily">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {odkaz ? (
        <a className="pp-hl" href={odkaz}>
          Všechny profily
        </a>
      ) : (
        <div className="pp-hl">Všechny profily</div>
      )}
      <div style={{ position: 'relative' }}>
        {tip && (
          <div className="pp-tip" style={{ left: `clamp(80px, ${((x0 + iPod * KROK + 150 * SC) / W) * 100}%, calc(100% - 80px))` }}>
            <b>{tip.jmeno}</b>
            <span>{tip.popisek}</span>
          </div>
        )}
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Kartotéka profilů: každá linie je jeden profil."
          onPointerMove={(e) => {
            if (e.pointerType === 'touch') return;
            const i = najdi(e.clientX);
            setPod(i === null ? null : polozky[i].slug);
          }}
          onPointerLeave={() => setPod(null)}
          onClick={(e) => {
            const i = najdi(e.clientX);
            if (i === null) return;
            // na dotyku první klepnutí ukáže, kdo to je, druhé přejde na profil
            if ((e.nativeEvent as PointerEvent).pointerType === 'touch' && pod !== polozky[i].slug) return setPod(polozky[i].slug);
            window.location.href = polozky[i].href;
          }}
        >
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {polozky.map((q, i) => {
              const sviti = q.slug === aktivni || q.slug === pod;
              return (
                <path
                  key={q.slug}
                  d={D}
                  transform={`translate(${x0 + i * KROK} ${y0}) scale(${SC})`}
                  stroke={sviti ? ZLUTA : LINKA}
                  strokeWidth={(sviti ? 3.4 : 1.3) / SC}
                  opacity={sviti ? 1 : 0.75}
                />
              );
            })}
          </g>
        </svg>
      </div>
      {/* odkazy pro čtečky a klávesnici (linie samy jsou jen obrázek) */}
      <ul style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: 0, padding: 0 }}>
        {polozky.map((q) => (
          <li key={q.slug}>
            <a href={q.href} onFocus={() => setPod(q.slug)} onBlur={() => setPod(null)}>
              {q.jmeno}, {q.popisek}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
