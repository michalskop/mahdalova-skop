'use client';

/**
 * Rolovací glóbus: karty s textem jedou přes živě kreslený glóbus, který se mezi zeměmi plynule
 * otáčí a přibližuje přesně podle posunu stránky (dopředu i zpátky). Glóbus jde chytit a pootočit,
 * při dalším rolování se sám vrátí k zemi, o které je řeč.
 * Data: scrollytelling.yaml (`zeme`, `steps[].ted`) + topojson hranic se složkou článku (`dataFile`).
 * Použití v článku: <GlobusScrolly dataFile="svet.json" />
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoDistance, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import { fixCzechTypography } from '@repo/ui/lib/remark-czech-typography';

type LL = [number, number];
interface Zeme { nazev: string; obdobi: string; popisek: LL; stred: LL; nepocitat?: boolean }
interface Krok { text: string; ted?: string; alt?: string }
export interface GlobusContent { zeme: Record<string, Zeme>; prehled?: LL; alt?: string; steps: Krok[] }
interface Pohled { stred: LL; zoom: number; ted?: string; hotove: string[] }

// závazná paleta DataTimes
const B = { more: '#101432', koule: '#272a59', zem: '#4c4f8e', drive: '#f76800', ted: '#de1743', text: '#f8f6f0', sub: '#d2d8e9' };
const HLAVICKA = 60;
const MOBIL = 1024;

// měkký rozjezd i dojezd bez prudkého středu
const jemne = (t: number) => t * t * (3 - 2 * t);
// doba (s), za kterou glóbus dožene posun stránky; větší = pomalejší a hladší
const DOJEZD = 0.55;
const mezi = (a: number, b: number, t: number) => a + (b - a) * t;
const omez = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const html = (s: string) => s.split(/(<[^>]*>)/).map((c) => (c.startsWith('<') ? c : fixCzechTypography(c))).join('');

export default function GlobusScrolly({ content, dataFile, slug }: { content: GlobusContent; dataFile: string; slug: string }) {
  const { zeme, steps } = content;
  const obal = useRef<HTMLDivElement>(null);
  const platno = useRef<HTMLCanvasElement>(null);
  const karty = useRef<(HTMLDivElement | null)[]>([]);
  const kresli = useRef<() => void>(() => {});
  const posun = useRef<LL>([0, 0]);
  const vraceni = useRef(false);
  const tazeni = useRef<{ x: number; y: number; od: LL } | null>(null);
  const [svet, setSvet] = useState<{ zeme: { id: string; f: any }[]; pevnina: any; hranice: any } | null>(null);
  const [mobil, setMobil] = useState(false);
  const [otoceno, setOtoceno] = useState(false);
  const [vyzkouseno, setVyzkouseno] = useState(false);

  const pohledy = useMemo<Pohled[]>(() => {
    const prehled = content.prehled || ([-13, 17] as LL);
    const hotove: string[] = [];
    const out: Pohled[] = [{ stred: prehled, zoom: 1, hotove: [] }];
    steps.forEach((s) => {
      const z = s.ted ? zeme[s.ted] : undefined;
      out.push(z ? { stred: z.stred, zoom: 1.75, ted: s.ted, hotove: hotove.filter((h) => h !== s.ted) } : { stred: prehled, zoom: 1, hotove: [...hotove] });
      if (s.ted && z && !z.nepocitat && !hotove.includes(s.ted)) hotove.push(s.ted);
    });
    return out;
  }, [content.prehled, steps, zeme]);

  // hranice se stahují, až když se k mapě čtenář blíží
  useEffect(() => {
    const el = obal.current;
    if (!el) return undefined;
    let zivy = true;
    const io = new IntersectionObserver((z) => {
      if (!z.some((e) => e.isIntersecting)) return;
      io.disconnect();
      fetch(`/clanek/_articles/${slug}/${dataFile}`).then((r) => r.json()).then((t) => {
        if (!zivy) return;
        const fc = feature(t, t.objects.zeme) as any;
        // pevnina a hranice jako jeden tvar: kreslí se naráz, takže glóbus běží plynule i na slabším stroji
        setSvet({
          zeme: fc.features.map((f: any) => ({ id: String(f.id), f })).filter((z: any) => zeme[z.id]),
          pevnina: fc,
          hranice: mesh(t, t.objects.zeme),
        });
      }).catch(() => {});
    }, { rootMargin: '1500px 0px' });
    io.observe(el);
    return () => { zivy = false; io.disconnect(); };
  }, [dataFile, slug, zeme]);

  useEffect(() => {
    const zmer = () => setMobil(window.innerWidth < MOBIL);
    zmer();
    window.addEventListener('resize', zmer);
    return () => window.removeEventListener('resize', zmer);
  }, []);

  useEffect(() => {
    const c = platno.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx || !svet) return undefined;
    const klid = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pismo = getComputedStyle(c).fontFamily;
    let raf = 0;
    let ukazane = -1; // plynulá poloha 0…počet kroků
    let vidimyKrok = -2;
    let rychlost = 0;
    let cas = 0;
    // popisky: strana názvu se určí jednou podle cílového pohledu, drobné popisky se na nové místo posunou
    const strany = new Map<string, boolean>();
    const stopy = new Map<string, { dx: number; dy: number; kr: number }>();
    let popiskyBezi = false;

    // Kde ve vyprávění čtenář je: přelet běží, když karta odjela ze středu a další teprve přijíždí.
    const cil = () => {
      const vh = window.innerHeight;
      let p = 0;
      for (let i = 0; i < steps.length; i++) {
        const nova = karty.current[i]?.getBoundingClientRect();
        if (!nova) break;
        const stara = i > 0 ? karty.current[i - 1]?.getBoundingClientRect() : undefined;
        const konec = nova.top - vh * 0.82; // ≤ 0: přelet hotový
        const mezera = stara ? nova.top - stara.bottom : vh * 0.8;
        const delka = Math.max(vh * 0.3, mezera - vh * 0.22);
        const t = omez(1 - konec / delka, 0, 1);
        p = i + t;
        if (t < 1) break;
      }
      return p;
    };

    const vykresli = (p: number, dt: number) => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); strany.clear(); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const i = Math.min(Math.floor(p), pohledy.length - 1);
      const a = pohledy[i];
      const b = pohledy[Math.min(i + 1, pohledy.length - 1)];
      const t = jemne(p - i);
      const dal = geoDistance(a.stred, b.stred);
      const st = dal > 0.001 ? (geoInterpolate(a.stred, b.stred)(t) as LL) : a.stred;
      // při přeletu se glóbus oddálí (tím víc, čím je cesta delší), aby bylo vidět odkud kam
      const odlet = Math.sin(Math.PI * t) * Math.min(0.62, 0.12 + dal * 0.55) * (Math.min(a.zoom, b.zoom) > 1 && dal > 0.001 ? 1 : 0);
      const zaklad = Math.min(h * 0.46, w * (mobil ? 0.47 : 0.3));
      const R = zaklad * (mobil ? 1.15 : 1) * (mezi(a.zoom, b.zoom, t) - odlet);
      const cx = mobil ? w / 2 : w * 0.64;
      const cy = h * 0.5;
      const rot: LL = [-st[0] + posun.current[0], omez(-st[1] + posun.current[1], -85, 85)];
      const P = geoOrthographic().rotate([rot[0], rot[1]]).scale(R).translate([cx, cy]).clipAngle(90).precision(0.4);
      const G = geoPath(P, ctx);
      const stredTed: LL = [-rot[0], -rot[1]];

      ctx.fillStyle = B.more; ctx.fillRect(0, 0, w, h);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = '#1b1e45'; ctx.fill();
      ctx.lineJoin = 'round';
      const cesta = (f: any) => { ctx.beginPath(); G(f); };
      const vaha = (id: string) => {
        const na = a.ted === id ? 1 : 0; const nb = b.ted === id ? 1 : 0;
        const ha = a.hotove.includes(id) ? 1 : 0; const hb = b.hotove.includes(id) ? 1 : 0;
        return { ted: mezi(na, nb, t), hot: mezi(ha, hb, t) };
      };
      cesta(svet.pevnina); ctx.fillStyle = B.zem; ctx.fill();
      cesta(svet.hranice); ctx.strokeStyle = B.koule; ctx.lineWidth = 0.8; ctx.stroke();
      const nase = svet.zeme.map((z) => ({ ...z, ...vaha(z.id) })).filter((z) => z.ted + z.hot > 0.01).sort((x, y) => x.ted - y.ted);
      nase.forEach((z) => {
        cesta(z.f);
        if (z.hot > 0) { ctx.globalAlpha = Math.min(1, z.hot + (z.ted > 0 ? z.ted : 0)); ctx.fillStyle = B.drive; ctx.fill(); }
        if (z.ted > 0) {
          ctx.globalAlpha = z.ted;
          if (zeme[z.id].nepocitat) {
            ctx.save(); ctx.clip(); ctx.strokeStyle = B.sub; ctx.lineWidth = 2.2;
            const [[x0, y0], [x1, y1]] = G.bounds(z.f);
            ctx.beginPath(); for (let x = x0 - (y1 - y0); x < x1; x += 6) { ctx.moveTo(x, y1); ctx.lineTo(x + (y1 - y0), y0); } ctx.stroke(); ctx.restore();
            cesta(z.f);
          } else { ctx.fillStyle = B.ted; ctx.fill(); }
        }
        ctx.globalAlpha = Math.max(z.ted, z.hot); ctx.strokeStyle = B.text; ctx.lineWidth = 1.3; ctx.stroke(); ctx.globalAlpha = 1;
      });

      // popisky: nejdřív země, o které je řeč, ostatní jen tam, kde se nepřekryjí
      const obsazeno: number[][] = [];
      const pis = (s: string, x: number, y: number, v: number, tl: number, barva: string, kr: number, zar: CanvasTextAlign = 'center') => {
        ctx.font = `${tl} ${v}px ${pismo}`; ctx.textAlign = zar; ctx.globalAlpha = kr;
        ctx.strokeStyle = B.more; ctx.lineWidth = v * 0.26; ctx.strokeText(s, x, y); ctx.fillStyle = barva; ctx.fillText(s, x, y); ctx.globalAlpha = 1;
        return ctx.measureText(s).width;
      };
      const videt = (ll: LL) => geoDistance(ll, stredTed) < 1.4;
      const vel = mobil ? 26 : 32;
      nase.filter((z) => z.ted > 0.02).forEach((z) => {
        const Z = zeme[z.id];
        if (!videt(Z.popisek)) return;
        const [[x0, y0], [x1, y1]] = G.bounds(z.f);
        const [px, py] = P(Z.popisek) as LL;
        const r = omez(Math.max(x1 - x0, y1 - y0) * 0.62, 34, 150);
        if (!Z.nepocitat) [1, 1.28].forEach((q, n) => { ctx.beginPath(); ctx.arc(px, py, r * q, 0, 7); ctx.strokeStyle = '#ff1a4a'; ctx.globalAlpha = z.ted * [0.8, 0.35][n]; ctx.lineWidth = 2.5; ctx.stroke(); ctx.globalAlpha = 1; });
        // název stojí pod zemí; když by tam ležel přes jinou napadenou zemi, přejde nad ni
        if (!strany.has(z.id)) {
          const cilovy = pohledy.find((q) => q.ted === z.id) as Pohled;
          const Pc = geoOrthographic().rotate([-cilovy.stred[0], -cilovy.stred[1]]).scale(zaklad * (mobil ? 1.15 : 1) * cilovy.zoom).translate([cx, cy]).clipAngle(90);
          const Gc = geoPath(Pc);
          const [[a0, b0], [a1, b1]] = Gc.bounds(z.f);
          const [qx, qy] = Pc(Z.popisek) as LL;
          const rc = omez(Math.max(a1 - a0, b1 - b0) * 0.62, 34, 150) * 1.28;
          const sousede = svet.zeme.filter((q) => cilovy.hotove.includes(q.id)).map((q) => Gc.bounds(q.f));
          const prekryv = (yy: number) => sousede.some(([p0, p1]) => p0[0] < qx + vel * 3.4 && p1[0] > qx - vel * 3.4 && p0[1] < yy + vel && p1[1] > yy - vel);
          const nahore = qy - rc - vel * 0.95;
          strany.set(z.id, prekryv(qy + rc + vel) && !prekryv(nahore) && nahore > 90);
        }
        const y = strany.get(z.id) ? py - r * 1.28 - vel * 0.95 : py + r * 1.28 + vel;
        const kr = omez(z.ted * 2 - 1, 0, 1);
        const s1 = pis(Z.nazev, px, y, vel, 700, B.text, kr);
        const s2 = pis(Z.obdobi, px, y + vel * 0.75, vel * 0.56, 500, B.sub, kr);
        const s = Math.max(s1, s2) / 2 + 8;
        obsazeno.push([px - s, y - vel, px + s, y + vel]);
      });
      const v2 = mobil ? 13 : 16;
      nase.filter((z) => z.hot > 0.4 && z.ted < 0.3).forEach((z) => {
        const Z = zeme[z.id];
        if (!videt(Z.popisek)) return;
        ctx.font = `600 ${v2}px ${pismo}`;
        const s = ctx.measureText(Z.nazev).width;
        const [[x0, y0], [x1, y1]] = G.bounds(z.f);
        const [px, py] = P(Z.popisek) as LL;
        const mista: [number, number][] = [[x0 - s - 6, py + v2 / 3], [x1 + 6, py + v2 / 3], [px - s / 2, y1 + v2 + 3], [px - s / 2, y0 - 6]];
        if (x1 - x0 > s + 8 && y1 - y0 > v2 * 1.6) mista.unshift([px - s / 2, py + v2 / 3]);
        const jinde = nase.filter((q) => q.id !== z.id).map((q) => G.bounds(q.f)).filter((q) => Number.isFinite(q[0][0])).map((q) => [q[0][0], q[0][1], q[1][0], q[1][1]]);
        const kryje = (x: number, y: number, k: number[][]) => k.some((o) => x < o[2] && x + s > o[0] && y - v2 < o[3] && y + 4 > o[1]);
        const m = mista.find(([x, y]) => x > 4 && x + s < w - 4 && !kryje(x, y, obsazeno) && !kryje(x, y, jinde));
        // místo popisku se nemění skokem: posouvá se a prolíná
        const st0 = stopy.get(z.id);
        const cilX = m ? m[0] - px : st0?.dx ?? 0;
        const cilY = m ? m[1] - py : st0?.dy ?? 0;
        const cilK = m ? (z.hot - 0.4) / 0.6 : 0;
        const q = 1 - Math.exp(-dt * 7);
        const n = st0 ? { dx: mezi(st0.dx, cilX, q), dy: mezi(st0.dy, cilY, q), kr: mezi(st0.kr, cilK, q) } : { dx: cilX, dy: cilY, kr: 0 };
        if (Math.abs(n.dx - cilX) + Math.abs(n.dy - cilY) > 0.4 || Math.abs(n.kr - cilK) > 0.01) popiskyBezi = true;
        stopy.set(z.id, n);
        if (m) obsazeno.push([m[0] - 3, m[1] - v2, m[0] + s + 3, m[1] + 4]);
        if (n.kr > 0.02) pis(Z.nazev, px + n.dx, py + n.dy, v2, 600, B.text, n.kr, 'left');
      });
    };

    const smycka = (ted: number) => {
      raf = 0;
      const q = obal.current?.getBoundingClientRect();
      if (!q || q.bottom < -200 || q.top > window.innerHeight + 200) { ukazane = -1; rychlost = 0; cas = 0; stopy.clear(); return; }
      const dt = cas ? Math.min(0.05, (ted - cas) / 1000) : 1 / 60;
      cas = ted;
      const g = klid ? Math.round(cil()) : cil();
      const drive = ukazane;
      if (ukazane < 0 || klid) { ukazane = g; rychlost = 0; } else {
        // po velkém skoku na stránce se neprolétají všechny země
        if (Math.abs(g - ukazane) > 1.6) ukazane = g - Math.sign(g - ukazane) * 1.6;
        // kriticky tlumená pružina podle času: rychlost se mění spojitě, bez cuknutí při každém otočení kolečka
        const om = 2 / DOJEZD;
        const x = om * dt;
        const e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
        const rozdil = ukazane - g;
        const pom = (rychlost + om * rozdil) * dt;
        rychlost = (rychlost - om * pom) * e;
        ukazane = g + (rozdil + pom) * e;
      }
      if (Math.abs(g - ukazane) < 0.0006 && Math.abs(rychlost) < 0.004) { ukazane = g; rychlost = 0; }
      // rolování (nebo tlačítko) vrátí pootočený glóbus zpátky k zemi, o které je řeč
      const pootoceno = posun.current[0] !== 0 || posun.current[1] !== 0;
      if (pootoceno && !tazeni.current && (vraceni.current || (drive >= 0 && Math.abs(ukazane - drive) > 0.001))) {
        vraceni.current = true;
        const u = Math.exp(-dt * 4.5);
        posun.current = [posun.current[0] * u, posun.current[1] * u];
        if (Math.hypot(...posun.current) < 0.05) { posun.current = [0, 0]; vraceni.current = false; setOtoceno(false); }
      }
      const vk = Math.round(ukazane) - 1;
      if (vk !== vidimyKrok) { vidimyKrok = vk; c.setAttribute('aria-label', steps[vk]?.alt || content.alt || 'Glóbus'); }
      popiskyBezi = false;
      vykresli(ukazane, dt);
      if (ukazane !== g || rychlost !== 0 || popiskyBezi || vraceni.current) raf = requestAnimationFrame(smycka); else cas = 0;
    };
    const spust = () => { if (!raf) raf = requestAnimationFrame(smycka); };
    kresli.current = spust;
    window.addEventListener('scroll', spust, { passive: true });
    window.addEventListener('resize', spust);
    const ro = new ResizeObserver(spust);
    ro.observe(c);
    document.fonts?.ready.then(spust);
    spust();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('scroll', spust); window.removeEventListener('resize', spust); };
  }, [svet, mobil, pohledy, steps, zeme, content.alt]);

  const zacni = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    vraceni.current = false;
    tazeni.current = { x: e.clientX, y: e.clientY, od: posun.current };
  };
  const tahni = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const z = tazeni.current;
    if (!z) return;
    const k = 90 / Math.max(200, e.currentTarget.clientHeight * 0.6);
    // na dotyku otáčí jen vodorovný tah, svislý posouvá stránku
    const dy = e.pointerType === 'touch' ? 0 : e.clientY - z.y;
    posun.current = [z.od[0] + (e.clientX - z.x) * k, omez(z.od[1] - dy * k, -80, 80)];
    if (!otoceno && Math.hypot(e.clientX - z.x, dy) > 4) { setOtoceno(true); setVyzkouseno(true); }
    kresli.current();
  };
  const pust = () => { tazeni.current = null; };
  const vrat = useCallback(() => { vraceni.current = true; kresli.current(); }, []);

  const texty = useMemo(() => steps.map((q) => html(q.text)), [steps]);
  const sloupec = mobil ? 'min(calc(100% - 16px), 500px)' : '380px';

  return (
    <div ref={obal} className="dt-globus my-8" style={{ width: 'calc(100vw - 16px)', marginLeft: '50%', transform: 'translateX(-50%)', background: B.more, display: 'flow-root' }}>
      <style>{`
        .dt-globus canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: pan-y; font-family: var(--mantine-font-family-headings); }
        .dt-globus canvas:active { cursor: grabbing; }
        .dt-globus-karty { pointer-events: none; }
        .dt-scrolly-box { pointer-events: auto; }
        .dt-globus .dt-scrolly-box p { margin: 0 0 0.6em; font-size: inherit; line-height: inherit; }
        .dt-globus .dt-scrolly-box p:last-child { margin-bottom: 0; }
        .dt-globus .dt-step-kicker { display: block; margin: 0 0 2px; font-family: var(--font-roboto-condensed), Arial, sans-serif; font-size: 0.8em; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--mantine-color-brand-6); }
        .dt-globus .dt-scrolly-box .dt-step-title { margin: 0 0 0.5em; font-family: var(--mantine-font-family-headings); font-size: 1.25em; font-weight: 700; line-height: 1.2; color: #101432; }
        .dt-globus-pokyn { position: absolute; bottom: 14px; right: 18px; font: 500 14px var(--mantine-font-family-headings); color: #d2d8e9; }
        button.dt-globus-pokyn { background: #f8f6f0; color: #101432; border: 0; border-radius: 4px; padding: 8px 12px; cursor: pointer; }
      `}</style>
      <div style={{ position: 'sticky', top: 0, height: '100vh', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: HLAVICKA, bottom: 0, left: 0, right: 0 }}>
          <canvas ref={platno} role="img" aria-label={content.alt || 'Glóbus'} onPointerDown={zacni} onPointerMove={tahni} onPointerUp={pust} onPointerCancel={pust} />
          {otoceno
            ? <button type="button" className="dt-globus-pokyn" onClick={vrat}>Vrátit glóbus zpátky</button>
            : !vyzkouseno && svet && <span className="dt-globus-pokyn" aria-hidden>Glóbem můžete otáčet</span>}
        </div>
      </div>
      <div className="dt-globus-karty" style={{ position: 'relative', zIndex: 1, marginTop: '-100vh', display: 'flow-root' }}>
        {steps.map((s, i) => (
          <div
            key={i}
            ref={(el) => { karty.current[i] = el; }}
            className="dt-scrolly-box"
            style={{
              margin: `${i === 0 ? 105 : 0}vh auto ${i === steps.length - 1 ? 75 : 130}vh ${mobil ? 'auto' : 'max(16px, 4vw)'}`,
              width: sloupec, maxWidth: '100%', padding: '1rem', fontSize: mobil ? 16 : 17, lineHeight: 1.45,
              background: '#fff', border: '1px solid #ccc', borderRadius: 4, position: 'relative',
            }}
          >
            <div dangerouslySetInnerHTML={{ __html: texty[i] }} />
          </div>
        ))}
      </div>
    </div>
  );
}
