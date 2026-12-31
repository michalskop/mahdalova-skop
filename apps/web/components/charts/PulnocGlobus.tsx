'use client';

/**
 * Glóbus s příchodem nového roku: tečky pevniny se rozsvěcují podle úředního času, poledník astronomické půlnoci
 * ukazuje, kde úřady předbíhají Slunce. Během Silvestra běží živě, jinak se ovládá posuvníkem a přehráním.
 * Data: tecky.json, lide.json a svet.json (hranice států, stejné jako u GlobusScrolly) ve složce článku (`_data_pipeline/tecky.py`, `lide.py`).
 * Použití v článku: <PulnocGlobus />
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoOrthographic, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import { fixCzechTypography } from '@repo/ui/lib/remark-czech-typography';
import { MISTA, VLNY, ZASTAVKY, type Misto } from './pulnocData';

// závazná paleta DataTimes
const B = { more: '#101432', koule: '#161730', okraj: '#383d82', ceka: '#6267a3', zem: '#272a59', hranice: '#d2d8e9', slavi: '#ffcf02', napred: '#f76800', pozadu: '#b8eff6', text: '#f8f6f0', sub: '#d2d8e9', linka: '#f8f6f0' };
const OD = 10; const DO = 35; // hodiny UTC od 31. 12. 2026 0.00: první a poslední půlnoc
const START = Date.UTC(2026, 11, 31);
const RAD = Math.PI / 180;
const KODY: Record<string, string> = { EL: 'GR', UK: 'GB' };

interface Bod { v: [number, number, number]; o: number; slunce: number; stat: string; lon: number; lat: number; misto?: string }
interface Lidi { posun: number; lidi: number; podil: number }

const omez = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const vektor = (lon: number, lat: number): [number, number, number] => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
// sluneční posun místa v hodinách, na té straně datové hranice, kde platí úřední čas
const slunecni = (lon: number, o: number) => { let s = lon / 15; while (o - s > 12) s += 24; while (s - o > 12) s -= 24; return s; };
const hodiny = (h: number) => { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`; };
const den = (h: number) => (h < 24 ? '31. prosince' : '1. ledna');
const cislo = (x: number, d = 0) => x.toLocaleString('cs-CZ', { minimumFractionDigits: d, maximumFractionDigits: d });
const procenta = (p: number) => (p === 0 ? '0' : p < 0.1 ? 'méně než 0,1' : p > 99.9 && p < 100 ? '99,9' : cislo(p, p < 10 ? 1 : 0));
const T = fixCzechTypography;

function odchylka(min: number) {
  const m = Math.round(Math.abs(min));
  if (m < 5) return 'hodinky tu jdou skoro přesně podle Slunce';
  const s = m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`;
  return min > 0 ? `úřední půlnoc přijde ${s} před astronomickou` : `úřední půlnoc přijde ${s} po astronomické`;
}

export default function PulnocGlobus({ slug }: { slug: string }) {
  const obal = useRef<HTMLDivElement>(null);
  const platno = useRef<HTMLCanvasElement>(null);
  const [body, setBody] = useState<Bod[] | null>(null);
  const [lidi, setLidi] = useState<Lidi[]>([]);
  const [svet, setSvet] = useState<{ pevnina: any; hranice: any; staty: Map<string, any> } | null>(null);
  const [chyba, setChyba] = useState(false);
  const [h, setH] = useState(23);
  const [hraje, setHraje] = useState(false);
  const [zive, setZive] = useState(false);
  const [jdeZive, setJdeZive] = useState(false);
  const [zastavka, setZastavka] = useState<Misto | null>(null);
  const [tip, setTip] = useState<{ x: number; y: number; b: Bod } | null>(null);
  const cas = useRef(23);
  const pohled = useRef<[number, number]>([15, 25]);
  const cil = useRef<[number, number] | null>(null);
  const sleduje = useRef(true);
  const zoom = useRef(1);
  const [zoomCil, setZoomCil] = useState(1);
  const zoomRef = useRef(1);
  const tah = useRef<{ x: number; y: number; od: [number, number]; pohyb: boolean } | null>(null);
  const kresli = useRef<() => void>(() => {});

  const nastav = useCallback((x: number, otoc = true) => {
    cas.current = omez(x, OD, DO);
    setH(cas.current);
    if (otoc && sleduje.current) cil.current = [(24 - cas.current) * 15, 18];
    kresli.current();
  }, []);
  const tedUtc = () => (Date.now() - START) / 3600000;

  // data se stahují, až když se ke glóbu čtenář blíží
  useEffect(() => {
    const el = obal.current;
    if (!el) return undefined;
    let zivy = true;
    const io = new IntersectionObserver((z) => {
      if (!z.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const cesta = `/clanek/_articles/${slug}`;
      const nacti = (f: string) => fetch(`${cesta}/${f}`).then((r) => { if (!r.ok) throw new Error(f); return r.json(); });
      Promise.all([nacti('tecky.json'), nacti('lide.json'), nacti('svet.json')]).then(([t, l, sv]) => {
        if (!zivy) return;
        const pev: Bod[] = t.b.map(([lon, lat, i, s]: number[]) => ({ v: vektor(lon, lat), o: t.posuny[i], slunce: slunecni(lon, t.posuny[i]), stat: t.staty[s], lon, lat }));
        const ost: Bod[] = MISTA.map((m) => ({ v: vektor(m.lon, m.lat), o: m.o, slunce: slunecni(m.lon, m.o), stat: '', lon: m.lon, lat: m.lat, misto: m.nazev }));
        setBody([...pev, ...ost]); setLidi(l);
        const fc = feature(sv, sv.objects.zeme) as any;
        setSvet({ pevnina: fc, hranice: mesh(sv, sv.objects.zeme), staty: new Map(fc.features.map((f: any) => [String(f.id), f])) });
      }).catch(() => zivy && setChyba(true));
    }, { rootMargin: '800px 0px' });
    io.observe(el);
    return () => { zivy = false; io.disconnect(); };
  }, [slug]);

  // na Silvestra se glóbus otevře v aktuální chvíli
  useEffect(() => {
    const t = tedUtc();
    if (t >= OD && t <= DO) { setJdeZive(true); setZive(true); nastav(t); } else nastav(23);
  }, [nastav]);
  useEffect(() => {
    if (!zive) return undefined;
    const id = window.setInterval(() => nastav(tedUtc()), 15000);
    return () => window.clearInterval(id);
  }, [zive, nastav]);

  useEffect(() => {
    if (!hraje) return undefined;
    let raf = 0; let drive = 0;
    const krok = (t: number) => {
      const dt = drive ? Math.min(0.1, (t - drive) / 1000) : 0;
      drive = t;
      const x = cas.current + dt * 0.8;
      nastav(x);
      if (x >= DO) { setHraje(false); return; }
      raf = requestAnimationFrame(krok);
    };
    raf = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(raf);
  }, [hraje, nastav]);

  // malé státy s jediným časem: pár teček by se pod hranicemi ztratilo, proto se podbarví celé
  const male = useMemo(() => {
    const m = new Map<string, Bod[]>();
    (body || []).forEach((b) => { if (b.stat) m.set(b.stat, [...(m.get(b.stat) || []), b]); });
    return Array.from(m).filter(([, x]) => x.length < 25 && x.every((b) => b.o === x[0].o))
      .map(([stat, x]) => ({ stat, o: x[0].o, slunce: x.reduce((a, b) => a + b.slunce, 0) / x.length }));
  }, [body]);

  useEffect(() => {
    const c = platno.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return undefined;
    const klid = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const vykresli = () => {
      raf = 0;
      const w = c.clientWidth; const v = c.clientHeight;
      if (!w || !v) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(v * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(v * dpr); }
      if (cil.current && !tah.current) {
        const d = ((cil.current[0] - pohled.current[0] + 540) % 360 + 360) % 360 - 180;
        const e = cil.current[1] - pohled.current[1];
        const q = klid ? 1 : 0.09;
        pohled.current = [pohled.current[0] + d * q, pohled.current[1] + e * q];
        if (Math.abs(d) + Math.abs(e) < 0.1) cil.current = null;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, v);
      const dz = zoomRef.current - zoom.current;
      zoom.current = klid || Math.abs(dz) < 0.005 ? zoomRef.current : zoom.current + dz * 0.12;
      const R = (Math.min(w, v) / 2 - 14) * zoom.current; const cx = w / 2; const cy = v / 2;
      const [lo, la] = pohled.current;
      const sl = Math.sin(lo * RAD); const cl = Math.cos(lo * RAD); const sf = Math.sin(la * RAD); const cf = Math.cos(la * RAD);
      const P = ([x, y, z]: [number, number, number]) => { const a = cl * x + sl * y; return [cx + R * (cl * y - sl * x), cy - R * (cf * z - sf * a), sf * z + cf * a]; };
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = B.koule; ctx.fill(); ctx.strokeStyle = B.okraj; ctx.lineWidth = 1; ctx.stroke();
      const t = cas.current;
      const G = geoPath(geoOrthographic().rotate([-lo, -la]).scale(R).translate([cx, cy]).clipAngle(90).precision(0.5), ctx);
      ctx.lineJoin = 'round';
      if (svet) { ctx.beginPath(); G(svet.pevnina); ctx.fillStyle = B.zem; ctx.fill();
        ctx.globalAlpha = 0.6;
        male.forEach((m) => {
          const f = svet.staty.get(m.stat); if (!f) return;
          const u = t >= 24 - m.o - 1e-6; const sl2 = t >= 24 - m.slunce - 1e-6;
          if (!u && !sl2) return;
          ctx.beginPath(); G(f); ctx.fillStyle = u ? (sl2 ? B.slavi : B.napred) : B.pozadu; ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
      if (body) {
        const vrstvy: Record<string, number[][]> = { ceka: [], pozadu: [], napred: [], slavi: [] };
        body.forEach((b) => {
          const q = P(b.v);
          if (q[2] < 0.02) return;
          const u = t >= 24 - b.o - 1e-6; const s = t >= 24 - b.slunce - 1e-6;
          vrstvy[u ? (s ? 'slavi' : 'napred') : s ? 'pozadu' : 'ceka'].push([q[0], q[1], q[2], b.misto ? 1.35 : 1]);
        });
        (['ceka', 'pozadu', 'slavi', 'napred'] as const).forEach((k) => {
          ctx.beginPath();
          vrstvy[k].forEach(([x, y, z, n]) => { const r = R * 0.0078 * n * (0.55 + 0.45 * z); ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7); });
          ctx.fillStyle = B[k]; ctx.fill();
        });
      }
      if (svet) {
        // hranice přes tečky: tmavý lem je oddělí od žluté i oranžové, světlá čára od tmavé pevniny
        ctx.beginPath(); G(svet.hranice);
        ctx.strokeStyle = B.more; ctx.lineWidth = R > 220 ? 2.2 : 1.4; ctx.stroke();
        ctx.strokeStyle = B.hranice; ctx.lineWidth = R > 220 ? 1.1 : 0.8; ctx.stroke();
        const vybrany = tip?.b.stat ? svet.staty.get(tip.b.stat) : null;
        if (vybrany) { ctx.beginPath(); G(vybrany); ctx.strokeStyle = B.text; ctx.lineWidth = 3; ctx.stroke(); }
      }
      // poledník, na kterém je právě astronomická půlnoc
      const lonS = (24 - t) * 15;
      ctx.beginPath(); let pero = false;
      for (let f = -88; f <= 88; f += 2) { const q = P(vektor(lonS, f)); if (q[2] > 0) { if (pero) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); pero = true; } else pero = false; }
      ctx.setLineDash([5, 5]); ctx.strokeStyle = B.linka; ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
      if (zastavka) {
        const q = P(vektor(zastavka.lon, zastavka.lat));
        if (q[2] > 0) {
          ctx.beginPath(); ctx.arc(q[0], q[1], 9, 0, 7); ctx.strokeStyle = B.text; ctx.lineWidth = 2.5; ctx.stroke();
          ctx.font = `700 19px ${getComputedStyle(c).fontFamily}`; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = B.more; ctx.lineJoin = 'round';
          const s = ctx.measureText(zastavka.nazev).width / 2 + 6; const x = omez(q[0], s, w - s);
          ctx.strokeText(zastavka.nazev, x, q[1] - 18); ctx.fillStyle = B.text; ctx.fillText(zastavka.nazev, x, q[1] - 18);
        }
      }
      if (cil.current || zoom.current !== zoomRef.current) raf = requestAnimationFrame(vykresli);
    };
    const spust = () => { if (!raf) raf = requestAnimationFrame(vykresli); };
    kresli.current = spust;
    const ro = new ResizeObserver(spust);
    ro.observe(c); spust();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [body, svet, male, tip, zastavka]);

  const priblizit = (z: number) => { zoomRef.current = omez(z, 1, 4); setZoomCil(zoomRef.current); setTip(null); kresli.current(); };

  const najdi = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left; const y = e.clientY - r.top;
    const R = (Math.min(r.width, r.height) / 2 - 14) * zoom.current;
    const [lo, la] = pohled.current;
    const sl = Math.sin(lo * RAD); const cl = Math.cos(lo * RAD); const sf = Math.sin(la * RAD); const cf = Math.cos(la * RAD);
    let nej: Bod | null = null; let dal = 14 * 14;
    (body || []).forEach((b) => {
      const a = cl * b.v[0] + sl * b.v[1];
      if (sf * b.v[2] + cf * a < 0.05) return;
      const dx = r.width / 2 + R * (cl * b.v[1] - sl * b.v[0]) - x; const dy = r.height / 2 - R * (cf * b.v[2] - sf * a) - y;
      const d = dx * dx + dy * dy;
      if (d < dal) { dal = d; nej = b; }
    });
    setTip(nej ? { x: omez(x, 125, r.width - 125), y, b: nej } : null);
  };
  const zacni = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    tah.current = { x: e.clientX, y: e.clientY, od: pohled.current, pohyb: false };
  };
  const tahni = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const z = tah.current;
    if (!z) { if (e.pointerType === 'mouse') najdi(e); return; }
    const k = 115 / e.currentTarget.clientHeight / zoom.current;
    const dx = e.clientX - z.x; const dy = e.pointerType === 'touch' ? 0 : e.clientY - z.y;
    if (!z.pohyb && Math.hypot(dx, dy) < 4) return;
    z.pohyb = true; sleduje.current = false; cil.current = null; setTip(null);
    pohled.current = [z.od[0] - dx * k, omez(z.od[1] + dy * k, -85, 85)];
    kresli.current();
  };
  const pust = (e: React.PointerEvent<HTMLCanvasElement>) => { if (tah.current && !tah.current.pohyb) najdi(e); tah.current = null; };

  const rucne = (x: number) => { setHraje(false); setZive(false); setZastavka(null); setTip(null); sleduje.current = true; nastav(x); };
  const prehraj = () => {
    if (hraje) { setHraje(false); return; }
    setZive(false); setZastavka(null); setTip(null); sleduje.current = true;
    if (cas.current >= DO - 0.01) nastav(OD);
    setHraje(true);
  };
  const jdiNa = (m: Misto) => { setHraje(false); setZive(false); setTip(null); setZastavka(m); nastav(24 - m.o, false); cil.current = [m.lon, omez(m.lat, -40, 45)]; kresli.current(); };
  const ted = () => { setHraje(false); setZastavka(null); setTip(null); sleduje.current = true; setZive(true); nastav(tedUtc()); };

  const iVlny = useMemo(() => { let i = -1; VLNY.forEach((v, n) => { if (h >= 24 - v.o - 1e-6) i = n; }); return i; }, [h]);
  const vlna = VLNY[Math.max(0, iVlny)];
  const dalsi = VLNY[iVlny + 1];
  const podil = lidi.filter((l) => h >= 24 - l.posun - 1e-6).reduce((_, l) => l.podil, 0);
  const max = Math.max(1, ...lidi.map((l) => l.lidi));
  const praha = h + 1;
  const jmeno = (b: Bod) => {
    if (b.misto) return b.misto;
    const k = KODY[b.stat] || b.stat;
    if (/^X[A-JL-Z]$/.test(k)) return 'Sporné území';
    try { return new Intl.DisplayNames(['cs'], { type: 'region' }).of(k) || k; } catch { return k; }
  };

  return (
    <div ref={obal} className="dt-pul my-8">
      <style>{`
        .dt-pul { width: min(1180px, calc(100vw - 16px)); margin-left: 50%; transform: translateX(-50%); background: ${B.more}; color: ${B.text}; border-radius: 4px; padding: 24px 28px 22px; box-sizing: border-box; font-family: var(--mantine-font-family-headings); }
        .dt-pul * { box-sizing: border-box; }
        .dt-pul p { margin: 0; font-family: inherit; }
        .dt-pul-pojmy { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; padding-bottom: 20px; margin-bottom: 18px; border-bottom: 1px solid ${B.ceka}; }
        .dt-pul-pojem { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 16px; align-items: start; }
        .dt-pul-pojmy p { font-size: 17px; line-height: 1.45; color: ${B.hranice}; }
        .dt-pul-pojmy b { display: block; font-size: 21px; line-height: 1.25; margin-bottom: 4px; color: ${B.text}; }
        .dt-pul-hlava { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 28px; align-items: center; }
        .dt-pul-koule { position: relative; height: min(600px, 72vh); }
        .dt-pul canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: pan-y; font-family: var(--mantine-font-family-headings); }
        .dt-pul canvas:active { cursor: grabbing; }
        .dt-pul-zoom { position: absolute; right: 0; bottom: 0; display: grid; gap: 6px; }
        .dt-pul .dt-pul-zoom button { width: 40px; padding: 0; font-size: 22px; background: ${B.more}; }
        .dt-pul .dt-pul-zoom button:disabled { opacity: 0.4; cursor: default; }
        .dt-pul-cas { font-size: 64px; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; }
        .dt-pul-maly { font-size: 16px; line-height: 1.4; color: ${B.sub}; }
        .dt-pul-podil { margin-top: 22px !important; font-size: 21px; line-height: 1.3; font-weight: 600; }
        .dt-pul-podil b { color: ${B.slavi}; font-size: 30px; }
        .dt-pul-kdo { margin-top: 20px !important; font-size: 18px; line-height: 1.4; min-height: 5.6em; }
        .dt-pul-leg { list-style: none; margin: 18px 0 0; padding: 0; font-size: 15px; line-height: 1.35; color: ${B.sub}; }
        .dt-pul-leg li { display: grid; grid-template-columns: 20px 1fr; margin: 0 0 7px; font-size: inherit; }
        .dt-pul-leg i { width: 11px; height: 11px; border-radius: 50%; margin-top: 4px; }
        .dt-pul-leg i.c { width: 0; height: 18px; border-radius: 0; border-left: 2px dashed ${B.linka}; margin: 0 0 0 5px; }
        .dt-pul-sloupce { position: relative; height: 74px; margin: 20px 10px 0; }
        .dt-pul-sloupce span { position: absolute; bottom: 0; width: 1.5%; transform: translateX(-50%); border-radius: 1px 1px 0 0; }
        .dt-pul input[type=range] { display: block; width: 100%; height: 28px; margin: 0; accent-color: ${B.slavi}; cursor: pointer; }
        .dt-pul-osa { position: relative; height: 22px; margin: 0 10px; font-size: 14px; color: ${B.sub}; }
        .dt-pul-osa span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
        .dt-pul-radek { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; align-items: center; }
        .dt-pul button { font: 600 15px/1.2 var(--mantine-font-family-headings); min-height: 40px; padding: 8px 13px; border-radius: 4px; border: 1px solid ${B.ceka}; background: transparent; color: ${B.text}; cursor: pointer; }
        .dt-pul button:hover { border-color: ${B.sub}; }
        .dt-pul button:focus-visible, .dt-pul input:focus-visible { outline: 2px solid ${B.slavi}; outline-offset: 2px; }
        .dt-pul button.hl { background: ${B.slavi}; border-color: ${B.slavi}; color: ${B.more}; }
        .dt-pul button[aria-pressed=true]:not(.hl) { background: ${B.text}; border-color: ${B.text}; color: ${B.more}; }
        .dt-pul-tip { position: absolute; width: 250px; transform: translate(-50%, calc(-100% - 14px)); background: #f8f6f0; color: #101432; border-radius: 7px; padding: 9px 12px; font-size: 14px; line-height: 1.4; pointer-events: none; z-index: 2; }
        .dt-pul-tip.dole { transform: translate(-50%, 18px); }
        .dt-pul-pribeh { margin-top: 14px !important; font-size: 17px; line-height: 1.45; color: ${B.text}; max-width: 780px; }
        .dt-pul-zdroj { margin-top: 16px !important; font-size: 13px; line-height: 1.4; color: ${B.sub}; }
        .dt-pul-zdroj a { color: inherit; text-decoration: underline; }
        @media (max-width: 900px) {
          .dt-pul { padding: 16px 12px 18px; }
          .dt-pul-pojmy { grid-template-columns: minmax(0, 1fr); gap: 14px; padding-bottom: 16px; margin-bottom: 12px; }
          .dt-pul-pojem { grid-template-columns: 44px minmax(0, 1fr); gap: 12px; }
          .dt-pul-pojmy p { font-size: 16px; line-height: 1.4; }
          .dt-pul-pojmy b { font-size: 18px; margin-bottom: 2px; }
          .dt-pul-hlava { grid-template-columns: minmax(0, 1fr); gap: 12px; }
          .dt-pul-koule { height: min(92vw, 58vh); }
          .dt-pul-cas { font-size: 46px; }
          .dt-pul-podil { margin-top: 10px !important; font-size: 18px; }
          .dt-pul-podil b { font-size: 25px; }
          .dt-pul-kdo { margin-top: 10px !important; font-size: 16px; }
          .dt-pul-leg { margin-top: 10px; font-size: 14px; }
          .dt-pul-sloupce { height: 52px; }
        }
      `}</style>
      <div className="dt-pul-pojmy">
        <div className="dt-pul-pojem">
          <svg viewBox="0 0 64 64" aria-hidden><circle cx="32" cy="32" r="26" fill="none" stroke={B.slavi} strokeWidth="3" /><path d="M32 32V12M32 32V18" stroke={B.text} strokeWidth="4" strokeLinecap="round" /><circle cx="32" cy="32" r="3.5" fill={B.text} /></svg>
          <p><b>Úřední půlnoc</b>{T('Hodinky ukážou 0.00. Čas určuje stát, proto v Praze i v Madridu odbije půlnoc naráz, i když jsou od sebe skoro 1 800 kilometrů.')}</p>
        </div>
        <div className="dt-pul-pojem">
          <svg viewBox="0 0 64 64" aria-hidden><circle cx="11" cy="32" r="8" fill={B.slavi} /><circle cx="44" cy="32" r="14" fill={B.ceka} /><path d="M44 18a14 14 0 0 1 0 28z" fill={B.zem} /><circle cx="44" cy="32" r="14" fill="none" stroke={B.hranice} strokeWidth="1.5" /><circle cx="58" cy="32" r="4.5" fill={B.text} /></svg>
          <p><b>Astronomická půlnoc</b>{T('Slunce je přesně na opačné straně Země. Tahle půlnoc putuje plynule od východu na západ: v Praze přijde dvě minuty po úřední, v Madridu až 75 minut po ní.')}</p>
        </div>
      </div>
      <div className="dt-pul-hlava">
        <div className="dt-pul-koule">
          <canvas ref={platno} role="img" aria-label={T(`Glóbus v ${hodiny(praha)} našeho času. Rok 2027 už má ${procenta(podil)} % lidstva.`)} onPointerDown={zacni} onPointerMove={tahni} onPointerUp={pust} onPointerCancel={() => { tah.current = null; }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setTip(null); }} />
          <div className="dt-pul-zoom">
            <button type="button" aria-label="Přiblížit" disabled={zoomCil >= 4} onClick={() => priblizit(zoomCil * 1.6)}>+</button>
            <button type="button" aria-label="Oddálit" disabled={zoomCil <= 1} onClick={() => priblizit(zoomCil / 1.6)}>−</button>
          </div>
          {chyba && <p className="dt-pul-maly">Data glóbu se nepodařilo načíst. Zkuste stránku obnovit.</p>}
          {tip && (
            <div className={`dt-pul-tip${tip.y < 150 ? ' dole' : ''}`} style={{ left: tip.x, top: tip.y }}>
              <b>{jmeno(tip.b)}</b><br />
              {T(`Teď je tu ${hodiny(h + tip.b.o)}, nový rok začíná v ${hodiny(25 - tip.b.o)} našeho času.`)}<br />
              {T(`${odchylka((tip.b.o - tip.b.slunce) * 60)}.`).replace(/^./, (x: string) => x.toUpperCase())}
            </div>
          )}
        </div>
        <div>
          <p className="dt-pul-cas">{hodiny(praha)}</p>
          <p className="dt-pul-maly">{T(`${zive ? 'právě teď v Česku' : 'v Česku'}, ${den(praha)}`)}</p>
          <p className="dt-pul-podil">{T('Rok 2027 už má')} <b>{procenta(podil).replace(' ', ' ')}&nbsp;%</b> lidstva</p>
          <p className="dt-pul-kdo">
            {iVlny >= 0 && <>{T(`Naposledy odbila půlnoc: ${vlna.kdo}.`)}</>}
            {dalsi && <span className="dt-pul-maly"><br />{T(`Další v ${hodiny(25 - dalsi.o)}: ${dalsi.kratce || dalsi.kdo}.`)}</span>}
          </p>
          <ul className="dt-pul-leg">
            <li><i className="c" /><span>{T('tady je astronomická půlnoc')}</span></li>
            <li><i style={{ background: B.slavi }} /><span>{T('nový rok podle hodinek i podle Slunce')}</span></li>
            <li><i style={{ background: B.napred }} /><span>{T('hodinky už slaví, Slunce ještě ne')}</span></li>
            <li><i style={{ background: B.pozadu }} /><span>{T('Slunce už slaví, hodinky ještě ne')}</span></li>
            <li><i style={{ background: B.ceka }} /><span>{T('pořád rok 2026')}</span></li>
          </ul>
        </div>
      </div>
      <div className="dt-pul-sloupce" aria-hidden>
        {lidi.map((l) => <span key={l.posun} style={{ left: `${((24 - l.posun - OD) / (DO - OD)) * 100}%`, height: `max(2px, ${(l.lidi / max) * 100}%)`, background: h >= 24 - l.posun - 1e-6 ? B.slavi : B.ceka }} />)}
      </div>
      <input type="range" min={OD} max={DO} step={0.25} value={h} onChange={(e) => rucne(Number(e.target.value))} aria-label="Čas" aria-valuetext={T(`${hodiny(praha)}, ${den(praha)}`)} />
      <div className="dt-pul-osa" aria-hidden>
        {[12, 17, 24, 30, 36].map((x) => <span key={x} style={{ left: `${((x - 1 - OD) / (DO - OD)) * 100}%` }}>{hodiny(x)}</span>)}
      </div>
      <p className="dt-pul-maly" style={{ marginTop: 4 }}>{T('Sloupce ukazují, kolika lidem v tu chvíli začne nový rok. Časy jsou středoevropské.')}</p>
      <div className="dt-pul-radek">
        <button type="button" className="hl" onClick={prehraj}>{hraje ? 'Zastavit' : 'Přehrát celý Silvestr'}</button>
        {jdeZive && <button type="button" aria-pressed={zive} onClick={ted}>Právě teď</button>}
        {ZASTAVKY.map((m) => <button type="button" key={m.nazev} aria-pressed={zastavka === m} onClick={() => jdiNa(m)}>{m.nazev}</button>)}
      </div>
      {zastavka && <p className="dt-pul-pribeh" aria-live="polite">{T(zastavka.pribeh || '')}</p>}
      <p className="dt-pul-zdroj">
        {T('Data: ')}<a href="https://www.iana.org/time-zones">IANA, databáze časových pásem 2026f</a>, <a href="https://github.com/evansiroky/timezone-boundary-builder">hranice pásem z OpenStreetMap</a>, <a href="https://data.worldbank.org/indicator/SP.POP.TOTL">Světová banka</a>, <a href="https://www.geonames.org/">GeoNames</a>, hranice států © EuroGeographics. {T('Autoři: Kateřina Mahdalová & Michal Škop, DataTimes.cz')}
      </p>
    </div>
  );
}
