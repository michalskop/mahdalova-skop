'use client';

// Mapa změny volební účasti v komunálních volbách 2026 proti 2022 po obcích. Tři pohledy: šipky po obcích,
// šipky po okresech (součet obcí okresu) a stínování; filtr velikosti obce (na mobilu výchozí 5 000+).
// Šipka vzhůru doprava = účast vzrostla, dolů doprava = klesla, délka = rozdíl v p. b. (strop 25 p. b.).
// Podklad = sdílená geometrie obcí (ObceKandidatkyMap / ObceStranyMap / ObceVoliciMap: volební okrsky ČSÚ 2022
// sloučené do obcí). Data: <článek>/ucast-mapa.json z _data_pipeline/postav.py (článek o účasti 2022–2026).

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoIdentity, geoPath } from 'd3-geo';
import { feature, merge, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, Geometry } from 'geojson';
import ChartCard from './ChartCard';

const INK = '#101432';      // brandNavy.9
const MUTED = '#4c4f8e';    // brandNavy.7
const LAND = '#e9e9dd';     // background.5
const LINE = '#e8e8dc';     // background.6
const MID = '#d4d4c8';      // background.7 – změna do ±2 p. b. ve stínování, aktivní tlačítko
const EMPTY = '#bcbcb0';    // background.9 – v jednom z roků se nevolilo
// šipky a stínování: brandForestGreen a brand (stejné jako body v grafu měst; schválená výjimka z červené × zelené)
const UP = '#6ec53f';       // brandForestGreen.4
const DOWN = '#ff1a4a';     // brand.4
const UP_TEXT = '#507e08';  // brandForestGreen.6 – čitelný text a pruh popisku
const DOWN_TEXT = '#c5143c'; // brand.7
const FONT = 'var(--font-roboto-condensed), Arial, sans-serif';

const CAP = 25; // p. b. – delší šipky se zkracují
const BINS = [
  { lo: -Infinity, hi: -10, c: '#c5143c', t: 'pod −10' },
  { lo: -10, hi: -5, c: '#ff1a4a', t: '−10 až −5' },
  { lo: -5, hi: -2, c: '#ff8099', t: '−5 až −2' },
  { lo: -2, hi: 2, c: MID, t: '±2' },
  { lo: 2, hi: 5, c: '#acde8b', t: '+2 až +5' },
  { lo: 5, hi: 10, c: '#6ec53f', t: '+5 až +10' },
  { lo: 10, hi: Infinity, c: '#507e08', t: 'nad +10' },
];
const binColor = (v: number) => (BINS.find((b) => v >= b.lo && v < b.hi) ?? BINS[BINS.length - 1]).c;

const SENAT = ['do Senátu se nevolilo ani v jednom roce', 'souběžné senátní volby jen v roce 2022', 'souběžné senátní volby jen letos', 'souběžné senátní volby v obou letech'];

// obec: [název, okres, voliči22, obálky22, voliči26, obálky26, senát 0–3]
type Raw = [string, string, number, number, number, number, number];
type Row = { id: string; n: string; o: string; s22: number; v22: number; s26: number; v26: number; sen: number; t22: number; t26: number; d: number };
type Okres = { n: string; s22: number; v22: number; s26: number; v26: number; t22: number; t26: number; d: number; cnt: number; up: number; ids: string[] };
type Mode = 'arr' | 'okr' | 'fill';

const f1 = (v: number) => v.toLocaleString('cs-CZ', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pct = (v: number) => `${f1(v)} %`;
const pp = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : '±'}${f1(Math.abs(v))} p. b.`;
const nf = (v: number) => v.toLocaleString('cs-CZ');

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

// šipka jako vyplněný mnohoúhelník (dřík + hrot), aby šly šipky jedné barvy sloučit do jedné cesty
function arrow(x: number, y: number, d: number, unit: number, lw: number) {
  if (!d) return '';
  const h = Math.max(2, lw * 2.2);
  const L = Math.max(Math.min(Math.abs(d), CAP) * unit, h * 3.2);
  const a = (d > 0 ? -1 : 1) * Math.PI * 0.36; // 65° od vodorovné
  const ux = Math.cos(a), uy = Math.sin(a), nx = -uy * lw / 2, ny = ux * lw / 2;
  const x2 = x + ux * L, y2 = y + uy * L;
  const sx = x2 - ux * h * 1.2, sy = y2 - uy * h * 1.2; // konec dříku pod hrotem
  const hx = Math.cos(a + Math.PI - 0.45) * h * 1.4, hy = Math.sin(a + Math.PI - 0.45) * h * 1.4;
  const kx = Math.cos(a + Math.PI + 0.45) * h * 1.4, ky = Math.sin(a + Math.PI + 0.45) * h * 1.4;
  const r = (v: number) => Math.round(v * 10) / 10;
  return `M${r(x + nx)},${r(y + ny)}L${r(sx + nx)},${r(sy + ny)}L${r(sx - nx)},${r(sy - ny)}L${r(x - nx)},${r(y - ny)}Z` +
    `M${r(x2)},${r(y2)}L${r(x2 + hx)},${r(y2 + hy)}L${r(x2 + kx)},${r(y2 + ky)}Z`;
}

const ArrowIcon = ({ dir, c }: { dir: 1 | -1; c: string }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden style={{ flex: 'none' }}>
    <path d={arrow(5, dir > 0 ? 17 : 3, dir * 10, 1.4, 1.8)} fill={c} />
  </svg>
);

export interface ObceUcastMapProps {
  geoUrl: string;
  dataUrl: string;
  title?: string;
  subtitle?: string;
  source?: string;
}

export default function ObceUcastMap({ geoUrl, dataUrl, title, subtitle, source }: ObceUcastMapProps) {
  const [wrapRef, width] = useWidth<HTMLDivElement>();
  const [topo, setTopo] = useState<Topology | null>(null);
  const [raw, setRaw] = useState<Record<string, Raw> | null>(null);
  const [mode, setMode] = useState<Mode>('arr');
  const [minV, setMinV] = useState(1000);
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);

  useEffect(() => {
    let alive = true;
    Promise.all([fetch(geoUrl).then((r) => r.json()), fetch(dataUrl).then((r) => r.json())]).then(([g, d]) => {
      if (!alive) return;
      setTopo(g as Topology);
      setRaw((d as { obce: Record<string, Raw> }).obce);
    });
    return () => { alive = false; };
  }, [geoUrl, dataUrl]);

  // na mobilu se otevře jen s obcemi nad 5 000 voličů (malé obce mají velké výkyvy a šipky by se slily)
  const mobileSet = useRef(false);
  useEffect(() => {
    if (!width || mobileSet.current) return;
    mobileSet.current = true;
    if (width < 560) setMinV(5000);
  }, [width]);

  const data = useMemo(() => {
    if (!raw) return null;
    const rows = new Map<string, Row>();
    for (const [id, r] of Object.entries(raw)) {
      if (!r[2] || !r[4]) continue; // v jednom z roků se nevolilo
      const t22 = (r[3] / r[2]) * 100, t26 = (r[5] / r[4]) * 100;
      rows.set(id, { id, n: r[0], o: r[1], s22: r[2], v22: r[3], s26: r[4], v26: r[5], sen: r[6], t22, t26, d: t26 - t22 });
    }
    const all = Array.from(rows.values());
    const sum = (a: Row[], k: 's22' | 'v22' | 's26' | 'v26') => a.reduce((s, x) => s + x[k], 0);
    const byOkres = new Map<string, Row[]>();
    for (const r of all) if (r.o) byOkres.set(r.o, [...(byOkres.get(r.o) ?? []), r]);
    const okresy = new Map<string, Okres>();
    byOkres.forEach((a, n) => {
      const s22 = sum(a, 's22'), v22 = sum(a, 'v22'), s26 = sum(a, 's26'), v26 = sum(a, 'v26');
      const t22 = (v22 / s22) * 100, t26 = (v26 / s26) * 100;
      okresy.set(n, { n, s22, v22, s26, v26, t22, t26, d: t26 - t22, cnt: a.length, up: a.filter((r) => r.d > 0).length, ids: a.map((r) => r.id) });
    });
    const T22 = (sum(all, 'v22') / sum(all, 's22')) * 100, T26 = (sum(all, 'v26') / sum(all, 's26')) * 100;
    return {
      rows, okresy, T22, T26,
      nUp: all.filter((r) => r.d > 0).length, nDown: all.filter((r) => r.d < 0).length,
      big: all.filter((r) => r.s26 >= 10000).sort((a, b) => b.d - a.d),
    };
  }, [raw]);

  const geo = useMemo(() => {
    if (!topo) return null;
    const obce = feature(topo, topo.objects.obce as GeometryCollection) as unknown as { features: Feature<Geometry, { id?: string }>[] };
    const kraje = mesh(topo, topo.objects.kraje as GeometryCollection, (a: unknown, b: unknown) => a !== b);
    const outline = mesh(topo, topo.objects.kraje as GeometryCollection, (a: unknown, b: unknown) => a === b);
    return { obce: obce.features, kraje, outline };
  }, [topo]);

  // S-JTSK East-North: rovinné souřadnice, stačí otočit osu y a vměstnat; výška podle tvaru republiky
  const { path, height } = useMemo(() => {
    if (!geo || !width) return { path: null, height: Math.round(width * 0.56) };
    const fc = { type: 'FeatureCollection' as const, features: geo.obce };
    const probe = geoIdentity().reflectY(true).fitWidth(width - 16, fc);
    const [[, y0], [, y1]] = geoPath(probe).bounds(fc);
    const h = Math.round(y1 - y0 + 16);
    return { path: geoPath(geoIdentity().reflectY(true).fitExtent([[8, 8], [width - 8, h - 8]], fc)), height: h };
  }, [geo, width]);

  const shapes = useMemo(() => {
    if (!geo || !path) return [];
    return geo.obce.map((f) => ({ id: String(f.id ?? f.properties?.id), d: path(f) ?? '', c: path.centroid(f) }));
  }, [geo, path]);
  const centroid = useMemo(() => new Map(shapes.map((s) => [s.id, s.c])), [shapes]);

  // těžiště okresu vážené voliči obcí
  const okresC = useMemo(() => {
    const out = new Map<string, [number, number]>();
    if (!data || !shapes.length) return out;
    data.okresy.forEach((o) => {
      let x = 0, y = 0, w = 0;
      for (const id of o.ids) {
        const c = centroid.get(id), r = data.rows.get(id)!;
        if (!c || Number.isNaN(c[0])) continue;
        x += c[0] * r.s26; y += c[1] * r.s26; w += r.s26;
      }
      if (w) out.set(o.n, [x / w, y / w]);
    });
    return out;
  }, [data, shapes, centroid]);

  // přibližování: Ctrl/⌘ + kolečko, dva prsty, tlačítka; posun tažením, když je přiblíženo (vzor OkrskyKvMapa)
  const [tf, setTf] = useState({ k: 1, x: 0, y: 0 });
  useEffect(() => { setTf({ k: 1, x: 0, y: 0 }); }, [width]);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomAt = useCallback((factor: number, cx: number, cy: number) => {
    setHover(null);
    setTf((t) => {
      const k = Math.max(1, Math.min(14, t.k * factor));
      if (k === 1) return { k: 1, x: 0, y: 0 };
      const f = k / t.k;
      return { k, x: cx - (cx - t.x) * f, y: cy - (cy - t.y) * f };
    });
  }, []);
  useEffect(() => {
    const el = svgRef.current; if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const b = el.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.004), e.clientX - b.left, e.clientY - b.top);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [path, zoomAt]);
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const gest = useRef<{ moved: boolean; dist?: number }>({ moved: false });
  const loc = (e: React.PointerEvent) => { const b = svgRef.current!.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const onDown = (e: React.PointerEvent) => {
    ptrs.current.set(e.pointerId, loc(e));
    gest.current = { moved: false };
    if (ptrs.current.size === 2) { const [a, b] = Array.from(ptrs.current.values()); gest.current.dist = Math.hypot(a.x - b.x, a.y - b.y); }
  };
  const onMove = (e: React.PointerEvent) => {
    const prev = ptrs.current.get(e.pointerId); if (!prev) return;
    const p = loc(e); ptrs.current.set(e.pointerId, p);
    if (ptrs.current.size === 2 && gest.current.dist) {
      const [a, b] = Array.from(ptrs.current.values()); const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt(d / gest.current.dist, (a.x + b.x) / 2, (a.y + b.y) / 2); gest.current.dist = d; gest.current.moved = true;
    } else if (tf.k > 1 && (e.buttons || e.pointerType !== 'mouse')) {
      const dx = p.x - prev.x, dy = p.y - prev.y;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) { gest.current.moved = true; setHover(null); setTf((t) => ({ ...t, x: t.x + dx, y: t.y + dy })); }
    }
  };
  const onUp = (e: React.PointerEvent) => { ptrs.current.delete(e.pointerId); };

  // ťuknutí mimo mapu zavře popisek (na dotykových zařízeních nepřijde mouseleave)
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setHover(null);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [wrapRef]);

  const onShape = (e: React.MouseEvent) => {
    const id = (e.target as SVGElement).dataset?.id;
    if (!id || (e.type === 'click' && gest.current.moved)) return;
    const box = wrapRef.current?.getBoundingClientRect();
    if (box) setHover({ id, x: e.clientX - box.left, y: e.clientY - box.top });
  };

  // podklad: obce (ve stínování barva podle změny), hranice krajů, obrys
  const base = useMemo(() => {
    if (!data || !path || !geo) return null;
    return (
      <>
        <g>
          {shapes.map(({ id, d }) => {
            const r = data.rows.get(id);
            const fill = !r ? EMPTY : mode === 'fill' ? (r.s26 >= minV ? binColor(r.d) : LAND) : LAND;
            return <path key={id} data-id={id} d={d} fill={fill} stroke="#fff" strokeWidth={mode === 'fill' ? 0.25 : 0.3} vectorEffect="non-scaling-stroke" />;
          })}
        </g>
        <path d={path(geo.kraje) ?? ''} fill="none" stroke="#fff" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
        <path d={path(geo.outline) ?? ''} fill="none" stroke={EMPTY} strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
      </>
    );
  }, [data, path, geo, shapes, mode, minV]);

  // šipky v obrazovkových souřadnicích: při přiblížení se prodlužují jen s odmocninou měřítka
  const arrows = useMemo(() => {
    if (!data || !width || mode === 'fill') return null;
    const z = Math.sqrt(tf.k), b = width / 1000;
    const groups = new Map<string, { c: string; o: number; d: string[] }>();
    const add = (c: string, o: number, d: string) => {
      const key = `${o.toFixed(2)}|${c}`;
      if (!groups.has(key)) groups.set(key, { c, o, d: [] });
      groups.get(key)!.d.push(d);
    };
    if (mode === 'arr') {
      const list = Array.from(data.rows.values()).filter((r) => r.s26 >= minV).sort((a, c) => a.s26 - c.s26);
      for (const r of list) {
        const c = centroid.get(r.id);
        if (!c || Number.isNaN(c[0])) continue;
        const lg = Math.log10(r.s26);
        const o = Math.round(Math.min(1, 0.6 + 0.1 * lg) * 20) / 20; // malé obce o něco slaběji, velká města plně
        const lw = (0.7 + 0.35 * lg) * Math.min(z, 2.2) * Math.max(0.8, b);
        add(r.d > 0 ? UP : DOWN, o, arrow(c[0] * tf.k + tf.x, c[1] * tf.k + tf.y, r.d, 1.2 * b * z, lw));
      }
    } else {
      data.okresy.forEach((o) => {
        const c = okresC.get(o.n);
        if (c) add(o.d > 0 ? UP : DOWN, 1, arrow(c[0] * tf.k + tf.x, c[1] * tf.k + tf.y, o.d, 21 * b * z, 3.6 * Math.max(0.7, b)));
      });
    }
    return Array.from(groups.values()).sort((a, c) => a.o - c.o)
      .map((g) => <path key={`${g.o}${g.c}`} d={g.d.join('')} fill={g.c} fillOpacity={g.o} pointerEvents="none" />);
  }, [data, width, mode, minV, tf, centroid, okresC]);

  // obrys zvýrazněné obce, v pohledu po okresech celého okresu
  const focus = hover && data ? data.rows.get(hover.id) : undefined;
  const focusOkres = mode === 'okr' && focus ? data?.okresy.get(focus.o) : undefined;
  const outlineD = useMemo(() => {
    if (!hover || !path || !topo) return null;
    if (focusOkres) {
      const ids = new Set(focusOkres.ids);
      const gs = (topo.objects.obce as GeometryCollection).geometries.filter((g) => ids.has(String(g.id)));
      return path(merge(topo, gs as never)) ?? null;
    }
    return shapes.find((s) => s.id === hover.id)?.d ?? null;
  }, [hover, path, topo, focusOkres, shapes]);

  const btn = (on: boolean): React.CSSProperties => ({
    fontFamily: FONT, fontSize: 14, padding: '4px 10px', borderRadius: 4, cursor: 'pointer', whiteSpace: 'nowrap',
    border: `1px solid ${on ? EMPTY : MID}`, background: on ? MID : '#fff', color: INK, fontWeight: on ? 700 : 400,
  });
  const seg = <T,>(label: string, items: [T, string][], cur: T, set: (v: T) => void) => (
    <div role="group" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
      <span style={{ fontSize: 13, color: MUTED, marginRight: 4 }}>{label}:</span>
      {items.map(([v, t]) => (
        <button key={String(v)} type="button" aria-pressed={v === cur} style={btn(v === cur)} onClick={() => { set(v); setHover(null); }}>{t}</button>
      ))}
    </div>
  );

  const tipItem = focusOkres ?? focus;
  const stripC = !tipItem ? EMPTY : tipItem.d > 0 ? UP_TEXT : DOWN_TEXT;
  const noData = hover && !focus && raw?.[hover.id];

  const zbtn: React.CSSProperties = { width: 30, height: 30, border: `1px solid ${LINE}`, background: '#fff', color: INK, borderRadius: 4, cursor: 'pointer', fontSize: 17, lineHeight: 1, padding: 0 };
  const th: React.CSSProperties = { fontWeight: 400, fontSize: 12.5, color: MUTED, textAlign: 'right', padding: '4px 6px', borderBottom: `1px solid ${MID}` };
  const td: React.CSSProperties = { textAlign: 'right', padding: '4px 6px', borderBottom: `1px solid ${LINE}`, whiteSpace: 'nowrap' };
  const chg = (d: number) => <td style={{ ...td, fontWeight: 700, color: d > 0 ? UP_TEXT : DOWN_TEXT }}>{pp(d)}</td>;
  const cityTable = (list: Row[], head: string) => (
    <div style={{ minWidth: 0 }}>
      <div style={{ fontWeight: 700, fontSize: 15, margin: '0 0 4px' }}>{head}</div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>
        <thead><tr><th style={{ ...th, textAlign: 'left' }}>Obec</th><th style={th}>2022</th><th style={th}>2026</th><th style={th}>Změna</th></tr></thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.id}>
              <td style={{ ...td, textAlign: 'left', whiteSpace: 'normal' }}>{r.n === 'Praha hl.m.' ? 'Praha' : r.n} {r.o && r.o !== r.n && <span style={{ color: MUTED, fontSize: 12 }}>{r.o}</span>}</td>
              <td style={td}>{pct(r.t22)}</td><td style={td}>{pct(r.t26)}</td>{chg(r.d)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <ChartCard title={title} subtitle={subtitle} source={source}>
      <div style={{ fontFamily: FONT, color: INK }}>
        {data && (
          <div style={{ fontSize: 15, lineHeight: 1.4, marginBottom: 10 }}>
            Účast <strong>{pct(data.T22)}</strong> → <strong>{pct(data.T26)}</strong>{' '}
            (<strong style={{ color: data.T26 >= data.T22 ? UP_TEXT : DOWN_TEXT }}>{pp(data.T26 - data.T22)}</strong>).
            {' '}Vyšší ve <strong style={{ color: UP_TEXT }}>{nf(data.nUp)}</strong> obcích, nižší ve <strong style={{ color: DOWN_TEXT }}>{nf(data.nDown)}</strong>.
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px', marginBottom: 10 }}>
          {seg<Mode>('Zobrazení', [['arr', 'Šipky – obce'], ['okr', 'Šipky – okresy'], ['fill', 'Stínování']], mode, setMode)}
          {mode !== 'okr' && seg<number>('Velikost obce', [[0, 'Všechny'], [1000, '1 000+ voličů'], [5000, '5 000+'], [20000, '20 000+']], minV, setMinV)}
        </div>

        {/* legenda */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 16px', fontSize: 13.5, color: '#333', marginBottom: 6 }}>
          {mode === 'fill' ? (
            <>
              <span>Změna účasti (p. b.):</span>
              <span style={{ display: 'inline-flex', gap: 2 }}>
                {BINS.map((b) => (
                  <span key={b.t} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontSize: 11.5 }}>
                    <span style={{ width: 46, height: 11, background: b.c }} />{b.t}
                  </span>
                ))}
              </span>
            </>
          ) : (
            <>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><ArrowIcon dir={1} c={UP} />účast vzrostla</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><ArrowIcon dir={-1} c={DOWN} />účast klesla</span>
              <span>délka = rozdíl v p. b.{mode === 'arr' ? ' (nejvýš 25)' : ', součet obcí okresu'}</span>
            </>
          )}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 12, height: 12, background: EMPTY, borderRadius: 2 }} />nevolilo se, bez srovnání
          </span>
        </div>

        <div ref={wrapRef} style={{ position: 'relative', width: '100%' }} onMouseLeave={() => setHover(null)}>
          {!path && <div style={{ height: Math.max(height, 240), display: 'flex', alignItems: 'center', justifyContent: 'center', color: MUTED }}>Načítám mapu obcí…</div>}
          {path && data && (
            <>
              <svg
                ref={svgRef} width={width} height={height} role="img"
                aria-label="Mapa obcí: změna volební účasti v komunálních volbách 2026 proti roku 2022. Šipka vzhůru doprava znamená vyšší účast, dolů doprava nižší."
                style={{ display: 'block', touchAction: tf.k > 1 ? 'none' : 'pan-y', cursor: tf.k > 1 ? 'grab' : 'default' }}
                onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
              >
                <g transform={`translate(${tf.x},${tf.y}) scale(${tf.k})`}>
                  {/* najetí přes delegaci (data-id), aby podklad zůstal memoizovaný a nepřekresloval se */}
                  <g onMouseMove={onShape} onClick={onShape}>{base}</g>
                  {outlineD && <path d={outlineD} fill="none" stroke={INK} strokeWidth={1.6} vectorEffect="non-scaling-stroke" pointerEvents="none" />}
                </g>
                {arrows}
              </svg>
              <div style={{ position: 'absolute', top: 6, right: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <button type="button" aria-label="Přiblížit" style={zbtn} onClick={() => zoomAt(1.6, width / 2, height / 2)}>+</button>
                <button type="button" aria-label="Oddálit" style={zbtn} onClick={() => zoomAt(1 / 1.6, width / 2, height / 2)}>−</button>
                {tf.k > 1 && <button type="button" aria-label="Zobrazit celou republiku" style={{ ...zbtn, fontSize: 14 }} onClick={() => setTf({ k: 1, x: 0, y: 0 })}>⟲</button>}
              </div>
            </>
          )}

          {hover && (tipItem || noData) && (
            <div
              style={{
                position: 'absolute', pointerEvents: 'none',
                top: Math.min(Math.max(0, hover.y + 14), Math.max(0, height - 150)),
                left: hover.x > width - 250 ? undefined : hover.x + 14,
                right: hover.x > width - 250 ? width - hover.x + 14 : undefined,
                background: 'rgba(248,246,240,0.97)', border: '1px solid #e8e3d2', borderRadius: 7, overflow: 'hidden',
                fontSize: 13, lineHeight: 1.5, boxShadow: '0 4px 14px rgba(16,20,50,.10)', width: 230, zIndex: 2, fontVariantNumeric: 'tabular-nums',
              }}
            >
              <div style={{ background: stripC, color: tipItem ? '#fff' : INK, fontWeight: 700, fontSize: 14, padding: '5px 10px' }}>
                {tipItem ? (focusOkres ? `okres ${focusOkres.n}` : focus!.n === 'Praha hl.m.' ? 'Praha' : focus!.n) : raw![hover.id][0]}
              </div>
              <div style={{ padding: '6px 10px 8px' }}>
                {tipItem ? (
                  <>
                    {focusOkres ? <div style={{ color: MUTED }}>{nf(focusOkres.cnt)} obcí, vyšší účast v {nf(focusOkres.up)}</div>
                      : focus!.o && focus!.o !== focus!.n && <div style={{ color: MUTED }}>okres {focus!.o}</div>}
                    {([['Účast 2022', pct(tipItem.t22)], ['Účast 2026', pct(tipItem.t26)]] as const).map(([k, v]) => (
                      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><span>{k}</span><strong>{v}</strong></div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><span>Změna</span><strong>{pp(tipItem.d)}</strong></div>
                    <div style={{ color: MUTED, fontSize: 12.5, marginTop: 2 }}>voličů 2022 / 2026: {nf(tipItem.s22)} / {nf(tipItem.s26)}</div>
                    {!focusOkres && <div style={{ color: MUTED, fontSize: 12.5 }}>{SENAT[focus!.sen]}</div>}
                  </>
                ) : (
                  <div style={{ color: MUTED }}>V jednom z obou let se tu nevolilo, obec do srovnání nevstupuje.</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div style={{ fontSize: 12.5, color: MUTED, marginTop: 8 }}>
          Přiblížíte Ctrl + kolečkem, dvěma prsty nebo tlačítky. Účast = vydané úřední obálky / voliči v seznamu, za celé zastupitelstvo obce (Praha a statutární města s městskými částmi jako celek). Rok 2022 jen řádné volby 23.–24. 9. 2022. Senát = většina voličů obce ten den hlasovala i v 1. kole senátních voleb.
        </div>

        {data && (
          <details style={{ marginTop: 14 }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>Žebříčky: města s 10 000 a více voliči a všech {data.okresy.size} okresů</summary>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 10 }}>
              {cityTable(data.big.slice(0, 15), 'Největší nárůst účasti')}
              {cityTable(data.big.slice(-15).reverse(), 'Největší pokles účasti')}
            </div>
            <div style={{ overflowX: 'auto', marginTop: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 15, margin: '0 0 4px' }}>Okresy podle změny účasti</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>
                <thead><tr><th style={{ ...th, textAlign: 'left' }}>Okres</th><th style={th}>Obcí</th><th style={th}>z toho vyšší účast</th><th style={th}>2022</th><th style={th}>2026</th><th style={th}>Změna</th></tr></thead>
                <tbody>
                  {Array.from(data.okresy.values()).sort((a, b) => b.d - a.d).map((o) => (
                    <tr key={o.n}>
                      <td style={{ ...td, textAlign: 'left' }}>{o.n}</td><td style={td}>{nf(o.cnt)}</td><td style={td}>{nf(o.up)}</td>
                      <td style={td}>{pct(o.t22)}</td><td style={td}>{pct(o.t26)}</td>{chg(o.d)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
      </div>
    </ChartCard>
  );
}
