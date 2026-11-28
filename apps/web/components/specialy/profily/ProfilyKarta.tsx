'use client';

// Karta řady Profily: „archiv profilů“ (schválila Kateřina 27.–28. 11. 2026).
// - Přesně stejné 2D kopie jedné linie lidského profilu za sebou jako listy velké souborné knihy:
//   žádné 3D, žádné obrysy dovnitř hlavy. Linie začíná na temeni, bez čáry k okraji.
// - Jedna linka = jedna osobnost (PROFILY), za nimi tichý archiv bez jmen, který mizí do tmy.
// - Pod myší se rozsvítí jen nejbližší linka a nad jejím temenem vykoukne záložka:
//   horní třetina žlutá s fialovým „Jméno, Země“, spodní dvě třetiny tmavě ametystové se žlutou funkcí,
//   každé období na vlastním řádku, vše na střed. Ostatní linky zůstávají beze změny.
// - Barevnost „zlato na ametystu“ (brandYellow × brandAmethyst), žádná karmínová/navy.
// - Rozsvícená linka se kreslí navrch: na temeni leží kopie skoro na sobě a přední by ji jinak zakryly.
// - Karta bývá uvnitř odkazu dlaždice: klik na hotový profil vede na článek, jinak projde na odkaz dlaždice.
//   Na dotyku první klepnutí jen ukáže záložku, druhé na stejnou linku teprve přejde dál.

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ibmPlexSans } from '@/app/fonts';
import { PROFILY } from './profily';

const D =
  'M 238 64 C 170 66 124 110 114 174 C 110 198 112 220 106 236 C 98 252 86 268 72 290 C 66 300 74 308 90 310 C 88 322 84 332 94 340 C 86 348 88 360 98 366 C 94 388 100 408 130 418 C 150 424 166 422 174 442 L 182 540';
const TEMENO: [number, number] = [238, 64];
const ARCHIV = 25; // tiché linky bez jmen za osobnostmi
const N = PROFILY.length + ARCHIV;
const ROZESTUP = 5; // vodorovný posun další kopie (jednotky viewBoxu 600×600)
const STOUPANI = ROZESTUP * 0.16;
const OFFY = 40; // celé linky o 40 níž, ať je nad temenem místo na záložku

// paleta (ThemeProvider.tsx): brandYellow.6, brandAmethyst.7–9, brandAmethyst.0/.3
const C = {
  bg: '#351040',
  glow: '#522a7a',
  front: '#ffcf02',
  back: '#6e227d',
  hi: '#ffe680',
  tab: '#ffcf02',
  tabTxt: '#351040',
  tabLow: '#351040',
  tabSub: '#ffcf02',
};

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, k) => Math.round(v + (pb[k] - v) * t).toString(16).padStart(2, '0')).join('');
}

const LINKY = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  return {
    i,
    dx: i * ROZESTUP,
    dy: OFFY - i * STOUPANI,
    barva: i === 0 ? C.front : mix(C.front, C.back, Math.min(1, 0.35 + t * 1.2)),
    pruhlednost: i === 0 ? 1 : i < PROFILY.length ? 0.8 : 0.85 * Math.pow(1 - t, 1.6),
  };
});

export default function ProfilyKarta({ ariaLabel = 'Profily: archiv profilů. Najeďte na linku a ukáže se jméno osobnosti.' }: { ariaLabel?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const zakladRef = useRef<SVGPathElement>(null);
  const textyRef = useRef<SVGGElement>(null);
  const body = useRef<[number, number][]>([]);
  const dotykem = useRef<{ i: number | null; potlacitKlik: boolean }>({ i: null, potlacitKlik: false });
  const [aktivni, setAktivni] = useState<number | null>(null);
  const [meritko, setMeritko] = useState(1); // jednotek viewBoxu na 1 px obrazovky
  const [sirkaZalozky, setSirkaZalozky] = useState(0);

  // body základní linie pro hledání nejbližší linky
  useEffect(() => {
    const p = zakladRef.current;
    if (!p) return;
    const L = p.getTotalLength();
    body.current = Array.from({ length: 91 }, (_, k) => {
      const q = p.getPointAtLength((L * k) / 90);
      return [q.x, q.y];
    });
  }, []);

  // na malé dlaždici zvětšit písmo záložky, aby na obrazovce nemělo méně než ~10 px
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setMeritko(600 / w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const k = Math.min(2.2, Math.max(1, (meritko * 10) / 13));
  const kdo = aktivni === null ? null : PROFILY[aktivni];

  // šířka záložky podle nejdelšího řádku
  useLayoutEffect(() => {
    const g = textyRef.current;
    if (!g) return;
    let m = 0;
    g.querySelectorAll('text').forEach((t) => {
      m = Math.max(m, t.getComputedTextLength());
    });
    setSirkaZalozky(m + 20 * k);
  }, [aktivni, k]);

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
      const { dx, dy } = LINKY[i];
      for (const [x, y] of body.current) {
        const d = Math.hypot(x + dx - q.x, y + dy - q.y);
        if (d < bd) {
          bd = d;
          bi = i;
        }
      }
    }
    return bd < Math.max(6, 8 * meritko) ? bi : null;
  }

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType === 'touch') return;
    setAktivni(najdi(e.clientX, e.clientY));
  }

  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType === 'mouse') return;
    const i = najdi(e.clientX, e.clientY);
    // první klepnutí na linku jen ukáže záložku, druhé na tutéž přejde dál
    dotykem.current = { i, potlacitKlik: i !== null && i !== aktivni };
    setAktivni(i);
  }

  function onClick(e: React.MouseEvent) {
    if (dotykem.current.potlacitKlik) {
      e.preventDefault();
      e.stopPropagation();
      dotykem.current.potlacitKlik = false;
      return;
    }
    if (kdo?.href) {
      e.preventDefault();
      e.stopPropagation();
      window.location.href = kdo.href;
    }
  }

  // záložka
  let zalozka: React.ReactNode = null;
  if (kdo && aktivni !== null) {
    const { dx, dy } = LINKY[aktivni];
    const top: [number, number] = [TEMENO[0] + dx, TEMENO[1] + dy];
    const NH = 22 * k;
    const LH = 14 * k;
    const H = NH + kdo.funkce.length * LH + 8 * k;
    const y0 = Math.max(4, top[1] - 1 - H);
    const w = sirkaZalozky || 160 * k;
    const x0 = Math.max(10, Math.min(top[0] - 10 * k, 590 - w));
    const R = 4 * k;
    zalozka = (
      <g style={{ pointerEvents: 'none' }}>
        <path
          d={`M ${x0} ${y0 + NH} V ${y0 + R} Q ${x0} ${y0} ${x0 + R} ${y0} H ${x0 + w - R} Q ${x0 + w} ${y0} ${x0 + w} ${y0 + R} V ${y0 + NH} Z`}
          fill={C.tab}
        />
        <rect x={x0} y={y0 + NH} width={w} height={H - NH} fill={C.tabLow} stroke={C.tab} strokeOpacity={0.55} strokeWidth={k} />
        <g ref={textyRef} fontFamily={ibmPlexSans.style.fontFamily} textAnchor="middle">
          <text x={x0 + w / 2} y={y0 + 15.5 * k} fontSize={13 * k} fontWeight={700} fill={C.tabTxt}>
            {kdo.jmeno}, {kdo.zeme}
          </text>
          {kdo.funkce.map((f, j) => (
            <text key={f} x={x0 + w / 2} y={y0 + NH + 15 * k + j * LH} fontSize={11.5 * k} fill={C.tabSub}>
              {f}
            </text>
          ))}
        </g>
      </g>
    );
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={kdo ? `${kdo.jmeno}, ${kdo.zeme}: ${kdo.funkce.join(', ')}` : ariaLabel}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', cursor: kdo?.href ? 'pointer' : 'crosshair' }}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerLeave={(e) => e.pointerType !== 'touch' && setAktivni(null)}
      onClick={onClick}
    >
      <defs>
        <radialGradient id="profilyZare" cx="62%" cy="40%" r="70%">
          <stop offset="0" stopColor={C.glow} />
          <stop offset="1" stopColor={C.bg} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width="600" height="600" fill={C.bg} />
      <rect width="600" height="600" fill="url(#profilyZare)" />
      <g fill="none" strokeWidth={2.2} strokeLinecap="round">
        {LINKY.slice()
          .reverse()
          .map((l) => (
            <path
              key={l.i}
              ref={l.i === 0 ? zakladRef : undefined}
              d={D}
              transform={`translate(${l.dx} ${l.dy})`}
              stroke={l.barva}
              opacity={l.pruhlednost}
            />
          ))}
      </g>
      {aktivni !== null && (
        <path
          d={D}
          transform={`translate(${LINKY[aktivni].dx} ${LINKY[aktivni].dy})`}
          fill="none"
          stroke={C.hi}
          strokeWidth={2.8 * Math.min(k, 1.6)}
          strokeLinecap="round"
          style={{ pointerEvents: 'none' }}
        />
      )}
      {zalozka}
    </svg>
  );
}
