'use client';

// Hlavička stránky /specialy/profily (v2, schválila Kateřina 28. 11. 2026):
// - nízký pás (viewBox 1000×270): menší hlava a linky natažené doprava přes celou šířku;
//   počítá se se stovkami profilů – šířka zůstává, linky jen houstnou (rozestup = šířka / počet),
// - vpravo PEVNÝ panel (žádná poskakující bublina): při najetí osobnost pod myší, po kliknutí
//   na hotový díl zůstane vybraný s titulkem a odkazem „Číst profil“,
// - nad linkami šipka (žádný křížek), ručička jen na tlačítkách a odkazu,
// - pod pásem jména hotových dílů jako tlačítka (později třeba abecední záložky), šipky ← → přepínají díly.

import { useEffect, useMemo, useRef, useState } from 'react';
import { ibmPlexSans, ibmPlexSerif } from '@/app/fonts';
import { PROFILY } from './profily';
import { BARVY as C, PROFIL_D as D, bodyLinie, vzhledLinky } from './archiv';

export type HotovyDil = { href: string; titulek: string; dil: number };

const W = 1000;
const H = 270;
const SC = 0.47; // zmenšení hlavy
const X0 = -25;
const Y0 = 26;
const ARCHIV = 20;
const STOUPANI_CELKEM = 50;

export default function ProfilyHlavicka({ dily }: { dily: HotovyDil[] }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const zakladRef = useRef<SVGPathElement>(null);
  const body = useRef<[number, number][]>([]);

  const hotove = useMemo(
    () =>
      PROFILY.map((p, i) => ({ p, i, dil: dily.find((d) => d.href === p.href) }))
        .filter((x) => x.p.href && x.dil),
    [dily]
  );
  const [vybrany, setVybrany] = useState<number | null>(hotove[0]?.i ?? null);
  const [pod, setPod] = useState<number | null>(null);

  const n = PROFILY.length + ARCHIV;
  const s = Math.min(14, (W - 150) / n);
  const dy = STOUPANI_CELKEM / n;
  const linky = useMemo(
    () => Array.from({ length: n }, (_, i) => ({ i, x: X0 + i * s, y: Y0 - i * dy, ...vzhledLinky(i, n, PROFILY.length) })),
    [n, s, dy]
  );
  const tloustka = (2.2 / SC) * Math.max(0.45, Math.min(1, s / 5));

  useEffect(() => {
    if (zakladRef.current) body.current = bodyLinie(zakladRef.current);
  }, []);

  function najdi(clientX: number, clientY: number): number | null {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm || !body.current.length) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const q = pt.matrixTransform(ctm.inverse());
    let bi = -1;
    let bd = Infinity;
    for (let i = 0; i < PROFILY.length; i++) {
      for (let j = 0; j < body.current.length; j += 2) {
        const [bx, by] = body.current[j];
        const d = Math.hypot(linky[i].x + bx * SC - q.x, linky[i].y + by * SC - q.y);
        if (d < bd) {
          bd = d;
          bi = i;
        }
      }
    }
    const naPx = W / svg.getBoundingClientRect().width;
    return bd < 9 * naPx ? bi : null;
  }

  function prepni(smer: 1 | -1) {
    if (!hotove.length) return;
    const k = Math.max(0, hotove.findIndex((h) => h.i === vybrany));
    setVybrany(hotove[(k + smer + hotove.length) % hotove.length].i);
  }

  const ukazany = pod ?? vybrany;
  const osoba = ukazany === null ? null : PROFILY[ukazany];
  const dil = osoba ? dily.find((d) => d.href === osoba.href) : undefined;

  const cesta = (i: number, barva: string, sirka: number) => (
    <path
      d={D}
      transform={`translate(${linky[i].x} ${linky[i].y}) scale(${SC})`}
      fill="none"
      stroke={barva}
      strokeWidth={sirka}
      strokeLinecap="round"
      style={{ pointerEvents: 'none' }}
    />
  );

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') prepni(1);
        if (e.key === 'ArrowLeft') prepni(-1);
      }}
    >
      <style>{`
        .profily-hl{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:stretch}
        .profily-tl{font-weight:600;font-size:13px;border:1px solid ${C.tab};background:transparent;color:${C.tab};border-radius:999px;padding:5px 12px;cursor:pointer}
        .profily-tl[aria-selected=true]{background:${C.tab};color:${C.tabTxt}}
        .profily-tl:focus-visible,.profily-cist:focus-visible{outline:2px solid ${C.text};outline-offset:2px}
        @media (max-width:760px){.profily-hl{grid-template-columns:1fr}}
      `}</style>
      <div className="profily-hl">
        <div style={{ minWidth: 0 }}>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Archiv profilů: každá linka je jedna osobnost. Najeďte na linku a vpravo se ukáže, kdo to je."
            style={{ display: 'block', width: '100%', height: 'auto', cursor: 'default', touchAction: 'manipulation', borderRadius: 10 }}
            onPointerMove={(e) => e.pointerType !== 'touch' && setPod(najdi(e.clientX, e.clientY))}
            onPointerLeave={() => setPod(null)}
            onClick={(e) => {
              const i = najdi(e.clientX, e.clientY);
              if (i === null) return;
              if (PROFILY[i].href && dily.some((d) => d.href === PROFILY[i].href)) {
                setVybrany(i);
                setPod(null);
              } else setPod(i);
            }}
          >
            <defs>
              <radialGradient id="profilyHlZare" cx="40%" cy="40%" r="75%">
                <stop offset="0" stopColor={C.glow} />
                <stop offset="1" stopColor={C.bg} stopOpacity={0} />
              </radialGradient>
            </defs>
            <rect width={W} height={H} fill={C.bg} />
            <rect width={W} height={H} fill="url(#profilyHlZare)" />
            <g fill="none" strokeLinecap="round">
              {linky
                .slice()
                .reverse()
                .map((l) => (
                  <path
                    key={l.i}
                    ref={l.i === 0 ? zakladRef : undefined}
                    d={D}
                    transform={`translate(${l.x} ${l.y}) scale(${SC})`}
                    stroke={l.barva}
                    strokeWidth={tloustka}
                    opacity={l.pruhlednost}
                  />
                ))}
            </g>
            {vybrany !== null && cesta(vybrany, C.hi, tloustka * 1.35)}
            {pod !== null && pod !== vybrany && cesta(pod, C.hi, tloustka * 1.35)}
          </svg>
        </div>

        <div
          aria-live="polite"
          style={{ background: '#2a0d33', border: `1px solid ${C.back}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: 180, fontFamily: ibmPlexSans.style.fontFamily }}
        >
          {osoba && (
            <>
              <div style={{ background: C.tab, color: C.tabTxt, fontWeight: 700, fontSize: 16, padding: '8px 14px', textAlign: 'center' }}>
                {osoba.jmeno}, {osoba.zeme}
              </div>
              <div style={{ color: C.tabSub, fontSize: 14, lineHeight: 1.55, textAlign: 'center', padding: '8px 14px 10px', borderBottom: `1px solid ${C.back}` }}>
                {osoba.funkce.map((f) => (
                  <div key={f}>{f}</div>
                ))}
              </div>
              <div style={{ padding: '10px 14px 14px', display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                {dil ? (
                  <>
                    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: C.plan }}>Profily · díl {dil.dil}</div>
                    <div style={{ fontFamily: ibmPlexSerif.style.fontFamily, fontWeight: 700, fontSize: 16, lineHeight: 1.3, color: C.text }}>{dil.titulek}</div>
                    <a
                      className="profily-cist"
                      href={dil.href}
                      style={{ alignSelf: 'flex-start', marginTop: 'auto', background: C.tab, color: C.tabTxt, fontWeight: 700, textDecoration: 'none', padding: '6px 14px', borderRadius: 6 }}
                    >
                      Číst profil →
                    </a>
                  </>
                ) : (
                  <div style={{ color: C.plan, fontSize: 13 }}>Profil zatím nemáme. Hotové díly najdete pod pásem.</div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {hotove.length > 0 && (
        <div role="tablist" aria-label="Hotové profily" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, fontFamily: ibmPlexSans.style.fontFamily }}>
          {hotove.map(({ p, i }) => (
            <button
              key={p.jmeno}
              type="button"
              role="tab"
              className="profily-tl"
              aria-selected={i === vybrany}
              onClick={() => {
                setVybrany(i);
                setPod(null);
              }}
            >
              {p.jmeno}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
