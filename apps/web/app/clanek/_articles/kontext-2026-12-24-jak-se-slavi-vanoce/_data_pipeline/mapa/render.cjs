// Scrolly mapa „Kdo nosí dárky“ – vykreslí jednotlivé kroky mapy Evropy do PNG.
//
//   node render.cjs            → images/mapa-NN-<krok>.png (1400×1400) + kontrolní SVG v .cache/
//
// Hranice: Eurostat GISCO (země 2020, regiony NUTS 2021, měřítko 1:10 mil.), stahuje se do .cache/.
// Co se kde nadělí, je v mapa.config.cjs (kategorie, přiřazení regionů, popisky, kroky).
// Projekce: Lambertova azimutální stejnoplochá (jako evropská ETRS89-LAEA), střed 10° v. d., 52° s. š.
const fs = require('fs');
const path = require('path');
const https = require('https');
const root = path.resolve(__dirname, '../../../../../../..');
const req = (m) => require(require.resolve(m, { paths: [root, __dirname] }));
let d3; // d3-geo je ES modul – načte se v main()
const { chromium } = req('playwright');
const CFG = require('./mapa.config.cjs');

const CACHE = path.join(__dirname, '.cache');
const OUT = path.resolve(__dirname, '../../images');
const GISCO = 'https://gisco-services.ec.europa.eu/distribution/v2';
const ZDROJE = {
  cntr: `${GISCO}/countries/geojson/CNTR_RG_10M_2020_4326.geojson`,
  n1: `${GISCO}/nuts/geojson/NUTS_RG_10M_2021_4326_LEVL_1.geojson`,
  n2: `${GISCO}/nuts/geojson/NUTS_RG_10M_2021_4326_LEVL_2.geojson`,
  n3: `${GISCO}/nuts/geojson/NUTS_RG_10M_2021_4326_LEVL_3.geojson`,
};

const stahni = (url, file) => new Promise((ok, ko) => {
  if (fs.existsSync(file)) return ok();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  https.get(url, (r) => {
    if (r.statusCode !== 200) return ko(new Error(`${url} → ${r.statusCode}`));
    const w = fs.createWriteStream(file); r.pipe(w); w.on('finish', () => w.close(ok));
  }).on('error', ko);
});

// Dva formáty: výchozí na výšku pro mobil (1120 × 1400, soubory *.svg) a SIROKA=1 pro desktop
// (2400 × 1400, Evropa vpravo, vlevo moře pod textovými kartami, soubory *-siroka.*).
// Evropa vyplní plochu co nejvíc: okraje (východ Ukrajiny, západ Portugalska, Grónsko, Afrika) se smí oříznout.
const SIROKA = process.env.SIROKA === '1';
const SLABE = 1; // už ukázané kategorie zůstávají v plné barvě jako ve vzoru (27. 12. 2026); průhlednost na noční modři kalila barvy
const H = CFG.velikost, W = SIROKA ? 2400 : 1120, PRIP = SIROKA ? '-siroka' : '';
const BOX = SIROKA ? [640, 0, W, H] : [0, 0, W, H]; // kam se vejde rámec Evropy
const RAMEC = SIROKA ? CFG.ramecSiroka : CFG.ramecMobil;
let KOTVA = (xy) => xy; // převod poloh ze staré čtvercové mapy (ciferník, legenda) na novou projekci

// d3-geo chce u polygonů opačné pořadí vrcholů než GeoJSON (RFC 7946) – otočíme kruhy.
function rewind(g) { return g;
  const rw = (poly) => poly.map((ring) => ring.slice().reverse());
  if (g.type === 'Polygon') return { type: 'Polygon', coordinates: rw(g.coordinates) };
  if (g.type === 'MultiPolygon') return { type: 'MultiPolygon', coordinates: g.coordinates.map(rw) };
  return g;
}

// Ciferník pro kroky „kdo začne rozbalovat první“. krok.hodiny = { h, m, den, popis }
// Ciferník pro noční kroky: tenké linky, řetěz světýlek na obvodu ukazuje, kolik času od 15 h uplynulo.
function cifernik({ h, m = 0, den, popis }, jenRucicky = false, pred = null) {
  const { r } = CFG.hodiny;
  const [cx, cy] = KOTVA([CFG.hodiny.cx, CFG.hodiny.cy]);
  const N = CFG.noc, ink = '#101432';
  const p = [];
  const bod = (a, rr) => [(cx + rr * Math.sin(a)).toFixed(1), (cy - rr * Math.cos(a)).toFixed(1)];
  p.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${ink}" fill-opacity="0.72" stroke="${N.cifernik}" stroke-width="2"/>`);
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * 2 * Math.PI, hl = i % 5 === 0;
    const [x1, y1] = bod(a, r - (hl ? 16 : 8)), [x2, y2] = bod(a, r - 3);
    p.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${N.cifernik}" stroke-width="${hl ? 2.4 : 1}" stroke-linecap="round" opacity="${hl ? 1 : 0.6}"/>`);
  }
  for (const n of [12, 3, 6, 9]) {
    const [x, y] = bod((n / 12) * 2 * Math.PI, r - 38);
    p.push(`<text x="${x}" y="${(+y + 9).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="500" font-size="26" fill="${N.cifernik}">${n}</text>`);
  }
  const tx = cx + r + 36, halo = 'stroke="#101432" stroke-linejoin="round" paint-order="stroke"';
  p.push(`<text x="${tx}" y="${cy - 14}" font-family="IBM Plex Sans" font-weight="600" font-size="30" fill="#d2d8e9" ${halo} stroke-width="8">${den}</text>`);
  p.push(`<text x="${tx}" y="${cy + 48}" font-family="IBM Plex Sans" font-weight="700" font-size="46" fill="#ffdc33" ${halo} stroke-width="12">${popis}</text>`);
  if (!jenRucicky) return p.join('');
  // Překryvná vrstva (samostatné SVG nad mapou): ručičky se od času předchozího kroku zrychleně
  // protočí na čas tohoto kroku a světýlka na obvodu se postupně rozsvítí. Spouští se znovu
  // při každém zobrazení kroku (ScrollyTelling content.overlay).
  const min = (hh, mm) => ((hh - 15 + 24) % 24) * 60 + mm; // minuty od 15:00
  const [ph, pm] = pred ? [pred.h, pred.m || 0] : [15, 0];
  const od = min(ph, pm), doo = min(h, m), delta = doo - od;
  const dur = Math.min(4.2, Math.max(1.6, 0.45 * delta / 60 + 1));
  const ah0 = ((ph % 12) + pm / 60) * 30, am0 = pm * 6;
  const ah1 = ah0 + delta * 0.5, am1 = am0 + delta * 6;
  const o = [];
  const zar = [];
  for (let i = 0; i < 24; i++) {
    const a = (((15 * 60 + i * 30) % 720) / 720) * 2 * Math.PI;
    const [x, y] = bod(a, r + 16);
    const t = i * 30 + 30; // kdy se žárovka rozsvítí (minuty od 15:00)
    const barva = N.zarovky[i % N.zarovky.length];
    zar.push(`<circle cx="${x}" cy="${y}" r="3.5" fill="#4c4f8e"/>`);
    if (t <= od) zar.push(`<circle cx="${x}" cy="${y}" r="5.5" fill="${barva}"/>`);
    else if (t <= doo) zar.push(`<circle class="zs" style="animation-delay:${(0.4 + dur * (t - od) / delta).toFixed(2)}s" cx="${x}" cy="${y}" r="5.5" fill="${barva}"/>`);
  }
  const ruka = (delka, sirka, tr) => `<g class="${tr}"><line x1="${cx}" y1="${cy + 12}" x2="${cx}" y2="${cy - delka}" stroke="${N.ruce}" stroke-width="${sirka}" stroke-linecap="round"/></g>`;
  const kf = (n, a0, a1) => `.${n}{transform-box:view-box;transform-origin:${cx}px ${cy}px;transform:rotate(${a1}deg);animation:${n} ${dur.toFixed(2)}s cubic-bezier(.35,.05,.25,1) .4s both}@keyframes ${n}{from{transform:rotate(${a0}deg)}to{transform:rotate(${a1}deg)}}`;
  const css = kf('hh', ah0, ah1) + kf('mm', am0, am1) + '.zs{opacity:0;animation:zs .35s ease-out both}@keyframes zs{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){.hh,.mm,.zs{animation:none;opacity:1}}';
  o.push(`<style>${css}</style><defs><filter id="zarovka" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`);
  o.push(`<g filter="url(#zarovka)">${zar.join('')}</g>`);
  o.push(ruka(r * 0.5, 7, 'hh'));
  o.push(ruka(r * 0.74, 3.5, 'mm'));
  o.push(`<circle cx="${cx}" cy="${cy}" r="7" fill="${N.ruce}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${o.join('')}</svg>`;
}

// V prohlížeči: body po obrysech zvýrazněných jednotek; vnitřní hranice (obě strany uvnitř) se vynechají.
function spocitejZarovky({ rozestup }) {
  const cesty = [...document.querySelectorAll('#hl path')];
  const svg = document.querySelector('svg');
  const uvnitr = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return cesty.some((c) => c.isPointInFill(p)); };
  // žárovičky nesmí zakrýt popisky ani ciferník
  const kryt = [...document.querySelectorAll('text')].map((t) => t.getBBox()).map((r) => [r.x - 8, r.y - 8, r.x + r.width + 8, r.y + r.height + 8]);
  const podPopiskem = (x, y) => kryt.some(([a, b, c, d]) => x > a && x < c && y > b && y < d);
  const body = [];
  const mrizka = new Map();
  const blizko = (x, y) => {
    const gx = Math.floor(x / rozestup), gy = Math.floor(y / rozestup);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const q of mrizka.get(`${gx + a},${gy + b}`) || []) if (Math.hypot(q[0] - x, q[1] - y) < rozestup * 0.8) return true;
    return false;
  };
  for (const c of cesty) {
    const L = c.getTotalLength();
    for (let t = 0; t < L; t += rozestup / 3) {
      const b = c.getPointAtLength(t), b2 = c.getPointAtLength(Math.min(L, t + 1.5));
      let nx = -(b2.y - b.y), ny = b2.x - b.x; const n = Math.hypot(nx, ny) || 1; nx /= n; ny /= n;
      if (uvnitr(b.x + nx * 6, b.y + ny * 6) && uvnitr(b.x - nx * 6, b.y - ny * 6)) continue; // vnitřní hranice
      if (b.x < 8 || b.y < 8 || b.x > 1392 || b.y > 1392 || blizko(b.x, b.y) || podPopiskem(b.x, b.y)) continue;
      body.push([+b.x.toFixed(1), +b.y.toFixed(1)]);
      const k = `${Math.floor(b.x / rozestup)},${Math.floor(b.y / rozestup)}`;
      if (!mrizka.has(k)) mrizka.set(k, []); mrizka.get(k).push([b.x, b.y]);
    }
  }
  return body;
}

// PNG → WebP (Pillow), kvůli velikosti souborů na webu
function naWebp(png) {
  const r = require('child_process').spawnSync('python', ['-c', 'import sys,io;from PIL import Image;b=io.BytesIO();Image.open(io.BytesIO(sys.stdin.buffer.read())).save(b,"WEBP",quality=88,method=6);sys.stdout.buffer.write(b.getvalue())'], { input: png, maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(String(r.stderr));
  return r.stdout;
}

// Výsledné SVG pro web: mapa jako vložený obrázek + žárovičky, které se rozsvěcejí ve vlnách a jemně třpytí.
function svgSeZarovkami(png, body, barvy, noc) {
  const n = body.length, perioda = 4.5, vln = Math.max(1, Math.round(n / 90));
  const z = body.map(([x, y], i) => {
    const d = (-(i / n) * perioda * vln % perioda).toFixed(2), c = barvy[i % barvy.length];
    return `<g class="z" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="11" fill="${c}" opacity="0.32"/><circle cx="${x}" cy="${y}" r="4.6" fill="${c}" stroke="${noc ? '#101432' : '#ffffff'}" stroke-width="1.2"/><circle cx="${(x - 1.4).toFixed(1)}" cy="${(y - 1.4).toFixed(1)}" r="1.3" fill="#ffffff" opacity="0.85"/></g>`;
  }).join('');
  const css = `.z{animation:zar ${perioda}s ease-in-out infinite;opacity:.25}@keyframes zar{0%{opacity:.25}12%{opacity:1}55%{opacity:.85}100%{opacity:.25}}@media (prefers-reduced-motion:reduce){.z{animation:none;opacity:1}}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><style>${css}</style><image width="${W}" height="${H}" href="data:image/webp;base64,${naWebp(png).toString('base64')}"/>${z}</svg>`;
}

async function main() {
  d3 = await import(require('url').pathToFileURL(require.resolve('d3-geo', { paths: [root, __dirname] })).href);
  for (const [k, url] of Object.entries(ZDROJE)) await stahni(url, path.join(CACHE, `${k}.geojson`));
  const L = (k) => JSON.parse(fs.readFileSync(path.join(CACHE, `${k}.geojson`), 'utf8')).features;
  const cntr = L('cntr');
  const nuts = { 1: L('n1'), 2: L('n2'), 3: L('n3') };

  // Jednotky mapy: celé země, u rozdělených zemí regiony NUTS dané úrovně.
  const jednotky = [];
  for (const f of cntr) {
    const id = f.properties.CNTR_ID;
    const lvl = CFG.rozdeleni[id];
    if (lvl) {
      for (const r of nuts[lvl].filter((n) => n.properties.CNTR_CODE === id)) {
        jednotky.push({ id: r.properties.NUTS_ID, zeme: id, geo: rewind(r.geometry) });
      }
    } else jednotky.push({ id, zeme: id, geo: rewind(f.geometry) });
  }

  const proj = d3.geoAzimuthalEqualArea().rotate([-CFG.stred[0], -CFG.stred[1]]);
  // stará čtvercová projekce jen kvůli převodu poloh ciferníku a legendy
  const stara = d3.geoAzimuthalEqualArea().rotate([-CFG.stred[0], -CFG.stred[1]])
    .fitExtent([[CFG.okraj, CFG.okraj], [CFG.velikost - CFG.okraj, CFG.velikost - CFG.okraj]], { type: 'MultiPoint', coordinates: CFG.ramec });
  const ramec = { type: 'MultiPoint', coordinates: RAMEC };
  proj.fitExtent([[BOX[0], BOX[1]], [BOX[2], BOX[3]]], ramec);
  proj.clipExtent([[0, 0], [W, H]]);
  KOTVA = (xy) => proj(stara.invert(xy));
  const gp = d3.geoPath(proj);
  const geoFor = Object.fromEntries(cntr.map((f) => [f.properties.CNTR_ID, rewind(f.geometry)]));

  // Předpočítané cesty
  const dJ = jednotky.map((j) => ({ ...j, d: gp(j.geo) })).filter((j) => j.d);
  const dZeme = Object.entries(geoFor).map(([id, g]) => ({ id, d: gp(g) })).filter((z) => z.d);

  // nejdelší shoda prefixu kódu NUTS (DE71 → DE7 → DE), nakonec kód země
  const kat = (id, zeme, mapa) => {
    for (let k = id; k.length >= 2; k = k.slice(0, -1)) if (mapa[k]) return mapa[k];
    return mapa[zeme] ?? null;
  };

  function svgKroku(krok) {
    const prirazeni = CFG.prirazeni[krok.vrstva];
    const kategorie = CFG.kategorie[krok.vrstva];
    const noc = krok.vrstva === 'cas';
    const B = noc ? CFG.noc : CFG.slavnostni; // všechny denní mapy na slavnostní noční modři
    const zem = (j) => (CFG.evropa.includes(j.zeme) ? B.zem : B.mimo);
    // šrafy pro rozdělené země: dvě barvy (nebo barva + šedá) v šikmých pruzích
    const vzory = new Map();
    const sraf = (a, b) => {
      const id = `s${vzory.size}`;
      const key = `${a}|${b}`;
      if (!vzory.has(key)) vzory.set(key, { id, a, b });
      return `url(#${vzory.get(key).id})`;
    };
    const fill = (j) => {
      const k = kat(j.id, j.zeme, prirazeni);
      if (noc) {
        if (!k) return zem(j);
        const [od, vsichni] = String(k).split('/').map(Number);
        const plne = vsichni ?? od;
        const barvaPro = (m) => (m === krok.moment ? B.novy : B.sviti);
        if (krok.moment >= plne) return barvaPro(plne);
        if (krok.moment >= od) return sraf(barvaPro(od), B.zem);
        return zem(j);
      }
      if (k && String(k).includes('|')) {
        const [a, b] = k.split('|');
        const barva = (x) => (krok.silne.includes(x) || krok.silne.includes('*') ? kategorie[x].barva
          : krok.slabe.includes(x) || krok.slabe.includes('*') ? (SLABE < 1 ? `${kategorie[x].barva}@${SLABE}` : kategorie[x].barva) : B.zem);
        const ca = barva(a), cb = barva(b);
        return ca === cb ? ca : sraf(ca, cb);
      }
      if (!k || !kategorie[k]) return zem(j);
      if (krok.silne.includes(k) || krok.silne.includes('*')) return kategorie[k].barva;
      if (krok.slabe.includes(k) || krok.slabe.includes('*')) return SLABE < 1 ? `${kategorie[k].barva}@${SLABE}` : kategorie[k].barva;
      return zem(j);
    };
    const parts = [];
    // barva „#hex@0.5“ = hex s průhledností (už ukázané kategorie), pod ní se kreslí pevnina
    const bv = (c, co = 'fill') => { const [h, o] = String(c).split('@'); return `${co}="${h}"${o ? ` ${co}-opacity="${o}"` : ''}`; };
    parts.push(`<rect width="${W}" height="${H}" fill="${B.more}"/>`);
    // výplně – obrys ve stejné barvě schová švy mezi regiony téže země
    const vyplne = dJ.map((j) => ({ j, c: fill(j) }));
    if (noc && B.zare) {
      // záře pod zeměmi, které se rozsvítily právě teď (a slabší pod dříve rozsvícenými)
      const zare = (barva, sila, op) => vyplne.filter((v) => v.c === barva || (v.c.startsWith('url') && [...vzory.values()].some((z) => `url(#${z.id})` === v.c && z.a === barva)))
        .map((v) => `<path d="${v.j.d}" fill="${B.zare}" stroke="${B.zare}" stroke-width="${sila}" stroke-linejoin="round"/>`).join('');
      parts.push(`<defs><filter id="rozmaz" filterUnits="userSpaceOnUse" x="-100" y="-100" width="${W + 200}" height="${H + 200}"><feGaussianBlur stdDeviation="14"/></filter><filter id="zarovka" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`);
      parts.push(`<g opacity="0.3" filter="url(#rozmaz)">${zare(B.sviti, 8)}</g>`);
      parts.push(`<g opacity="0.9" filter="url(#rozmaz)">${zare(B.novy, 28)}</g>`);
    }
    if (krok.svitani) {
      parts.push(`<defs><radialGradient id="svitani" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffc89f" stop-opacity="0.55"/><stop offset="0.5" stop-color="#8f9dc9" stop-opacity="0.25"/><stop offset="1" stop-color="#101432" stop-opacity="0"/></radialGradient></defs>`);
      { const [sx, sy] = KOTVA([330, 700]); parts.push(`<ellipse cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" rx="320" ry="420" fill="url(#svitani)"/>`); }
    }
    // barevné (denní) mapy ztlumené jako na coveru: barvy z palety s mírnou průhledností na noční modři
    const tlum = noc ? 1 : (CFG.ztlumeni ?? 1);
    parts.push(`<g opacity="${tlum}">`);
    for (const { j, c } of vyplne) {
      if (String(c).includes('@')) parts.push(`<path d="${j.d}" fill="${zem(j)}" stroke="${zem(j)}" stroke-width="0.8"/>`);
      parts.push(`<path d="${j.d}" ${bv(c)} ${bv(c, 'stroke')} stroke-width="0.8" stroke-linejoin="round"/>`);
    }
    parts.push('</g>');

    parts.splice(1, 0, `<defs>${[...vzory.values()].map((v) => noc
      ? `<pattern id="${v.id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="14" height="14" fill="${v.b}"/><circle cx="7" cy="7" r="3.6" fill="${v.a}"/></pattern>`
      : `<pattern id="${v.id}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="${B.zem}"/><rect width="18" height="18" ${bv(v.b)}/><rect width="9" height="18" fill="${B.zem}"/><rect width="9" height="18" ${bv(v.a)}/></pattern>`).join('')}</defs>`);
    // hranice států
    parts.push(`<g fill="none" stroke="${B.hranice}" stroke-width="1.4" stroke-linejoin="round">${dZeme.map((z) => `<path d="${z.d}"/>`).join('')}</g>`);
    // popisky
    const pop = (CFG.popisky[krok.vrstva] || []).filter((p) => krok.vrstva === 'cas' ? p.m === krok.moment : krok.popisky === '*' ? (krok.silne.includes(p.k) || krok.silne.includes('*')) && (!krok.skupiny || !p.g || krok.skupiny.includes(p.g)) : (krok.popisky || []).includes(p.t));
    for (const p of pop) {
      const [x, y] = proj([p.lon, p.lat]);
      const fs_ = Math.round((p.s ?? CFG.pismo) * CFG.meritkoPisma);
      const radky = p.t.split('\n');
      const barva = noc ? B.text : kategorie[p.k]?.text ?? CFG.barvy.text;
      const lem = '#101432'; // krémový popisek s tenkým nočním lemem čte se na všech výplních
      radky.forEach((r, i) => {
        const yy = y + (i - (radky.length - 1) / 2) * fs_ * 1.08 + fs_ * 0.35;
        parts.push(`<text x="${x.toFixed(1)}" y="${yy.toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="${p.w ?? 600}" font-size="${fs_}" font-style="${p.i ? 'italic' : 'normal'}" fill="#fdfbf7" stroke="${lem}" stroke-width="${(fs_ * 0.18).toFixed(1)}" stroke-linejoin="round" paint-order="stroke">${r}</text>`);
      });
    }
    // legenda: jeden sloupec, menší a mírně průsvitná, v moři západně od Islandu a pod ním
    if (krok.legenda) {
      const polozky = Object.values(kategorie);
      const rad = 40, sirka = Math.max(CFG.legendaSirka, Math.round(krok.legenda.length * 12.4 + 30));
      const isl = gp.bounds(geoFor.IS); // [[x0, y0], [x1, y1]] Islandu v pixelech
      const lx = Math.max(24, Math.min(W - sirka - 24, isl[0][0] - CFG.legendaOdsazeniZapad));
      const ly = Math.max(84, isl[1][1] + 52);
      parts.push(`<text x="${lx}" y="${ly - 16}" font-family="IBM Plex Sans" font-weight="600" font-size="21" letter-spacing="3" fill="#ffcf02">${krok.legenda.toUpperCase()}</text>`);
      polozky.forEach((k, i) => {
        const y = ly + i * rad;
        parts.push(`<rect x="${lx}" y="${y}" width="26" height="26" rx="4" fill="${k.barva}" opacity="${tlum}"/>`);
        parts.push(`<text x="${lx + 38}" y="${y + 20}" font-family="IBM Plex Sans" font-weight="400" font-size="24" fill="#e9ecf4">${k.kratce ?? k.nazev}</text>`);
      });
    }
    // neviditelná vrstva zvýrazněných jednotek: po jejich vnějším obrysu prohlížeč rozmístí žárovičky
    const svitiNove = (j) => {
      const k = kat(j.id, j.zeme, prirazeni);
      if (!k) return false;
      if (noc) { const [od, vsichni] = String(k).split('/').map(Number); return od === krok.moment || vsichni === krok.moment; }
      if (krok.slavnostni) return true; // slavnostní souhrn: světýlka kolem celé Evropy
      if (krok.silne.includes('*')) return false; // ostatní souhrnné mapy bez žároviček
      return String(k).split('|').some((x) => krok.silne.includes(x));
    };
    parts.push(`<g id="hl" opacity="0">${dJ.filter(svitiNove).map((j) => `<path d="${j.d}"/>`).join('')}</g>`);
    // cifernik (kroky s časem nadílky): dvě ručičky, den a čas uprostřed dole
    if (krok.hodiny) parts.push(cifernik(krok.hodiny));
    // zdroj hranic
    parts.push(`<text x="${W - 18}" y="${H - 16}" text-anchor="end" font-family="IBM Plex Sans" font-size="20" fill="#8f9dc9">Mapa: DataTimes.cz · hranice © EuroGeographics / Eurostat GISCO</text>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('')}</svg>`;
  }

  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const jen = process.argv[2]; // volitelně jen kroky, jejichž soubor obsahuje tento text
  let predHodiny = null;
  for (const [i, krok] of CFG.kroky.entries()) {
    const pred = predHodiny; if (krok.hodiny) predHodiny = krok.hodiny;
    if (jen && !krok.soubor.includes(jen)) continue;
    const svg = svgKroku(krok);
    fs.writeFileSync(path.join(CACHE, `${krok.soubor}.svg`), svg);
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0;padding:0}</style></head><body>${svg}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ path: path.join(OUT, `${krok.soubor}${PRIP}.png`), clip: { x: 0, y: 0, width: W, height: H } });
    const zarovky = CFG.zarovky.vypnuto ? [] : await page.evaluate(spocitejZarovky, { rozestup: CFG.zarovky.rozestup });
    fs.writeFileSync(path.join(OUT, `${krok.soubor}${PRIP}.svg`), svgSeZarovkami(png, zarovky, krok.vrstva === 'cas' ? CFG.noc.zarovky : CFG.zarovky.barvy, krok.vrstva === 'cas'));
    if (krok.hodiny) fs.writeFileSync(path.join(OUT, `${krok.soubor}${PRIP}-hodiny.svg`), cifernik(krok.hodiny, true, pred));
    console.log(`${String(i + 1).padStart(2)} ${krok.soubor}.png + .svg (${zarovky.length} žároviček)`);
  }
  await browser.close();

  // kontrola: které evropské jednotky nemají přiřazenou kategorii v žádné vrstvě
  for (const [vrstva, mapa] of Object.entries(CFG.prirazeni)) {
    const chybi = [...new Set(dJ.filter((j) => CFG.evropa.includes(j.zeme) && !kat(j.id, j.zeme, mapa)).map((j) => j.zeme))];
    if (chybi.length) console.log(`[${vrstva}] bez kategorie: ${chybi.join(' ')}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
