// Společný styl coverů Data pro budoucí premiérku (spojená verze, schválila Kateřina 20. 12. 2026).
// Celoplošná barva z palety, IBM Plex, titulek na střed se zvýrazněným slovem, JEDNA grafika (inspirace KATAPULT),
// nanejvýš dvě ručně psané poznámky se šipkou (Caveat), slunečnice u rubriky, logo vlevo dole, zdroj vpravo dole.
//
// Použití v covery-NN.cjs:
//   const S = require('./styl.cjs');
//   const KRESBY = { nazev: (T) => ({ vb: [1000, 560], o: '<svg prvky>' }) };          // T = barvy tématu
//   const DEF = { 'slug-clanku': { barvy: 'ametyst', tema: 'Majetek v Česku', titulek: 'Rovnostářské Česko? [U majetku] to neplatí',
//                                  pod: 'volitelný podtitulek', kresba: 'nazev', zdroj: 'WID, PAQ Research' } };
//   S.vyrobit({ kapitola: '06-ekonomicka-nerovnost', DEF, KRESBY });
//
// node covery-NN.cjs <id|id1,id2|all> [homepage square instagram story og]
// ARCH=<složka> node covery-NN.cjs all   → navíc přehledové archy arch-<formát>.png
const path = require('path');
const fs = require('fs');

const WEB = path.join(__dirname, '..', '..', '..', '..');            // apps/web
const REPO = path.join(WEB, '..', '..');
const { chromium } = require(path.join(REPO, 'node_modules', 'playwright'));
const topo = require(path.join(REPO, 'node_modules', 'topojson-client'));

const NAVY = '#101432', BILA = '#ffffff', ZLUTA = '#ffcf02', ORANZ = '#f76800', CERVENA = '#de1743';

// barvy tématu: bg pozadí, fg text, box [pozadí, text] zvýrazněného slova, akcent = data, která nesou zprávu,
// tlum = ostatní data, znak = druhá barva slunečnice
const tema = (bg, box, akcent, tlum, fg = BILA, znak = ZLUTA) => ({ bg, fg, box, akcent, tlum, znak });
const BARVY = {
  ametyst: tema('#522a7a', [ZLUTA, NAVY], ZLUTA, '#c49ad8'),
  petrol: tema('#06677d', [ORANZ, BILA], ZLUTA, '#044d5e'),
  zluta: tema('#ffcf02', [CERVENA, BILA], CERVENA, '#fff0b3', NAVY, ORANZ),
  navy: tema('#101432', [CERVENA, BILA], ZLUTA, '#8f9dc9'),
  modra: tema('#383d82', [ZLUTA, NAVY], ZLUTA, '#8cdfef'),
  smaragd: tema('#0b6b4e', [ZLUTA, NAVY], ZLUTA, '#9be8d4'),
  oranzova: tema('#f76800', [NAVY, BILA], NAVY, '#ffe0c7', NAVY, BILA),
  rubin: tema('#de1743', [ZLUTA, NAVY], ZLUTA, '#ffb3c0'),
  more: tema('#023440', [ZLUTA, NAVY], ZLUTA, '#5fcce6'),
  vino: tema('#431320', [ZLUTA, NAVY], ZLUTA, '#e87c91'),
  noc: tema('#101432', [ZLUTA, NAVY], ZLUTA, '#8f9dc9'),
  les: tema('#2a3f04', [ORANZ, BILA], ORANZ, '#acde8b'),
  cokolada: tema('#53361e', [ZLUTA, NAVY], ZLUTA, '#d4b89e'),
  karmin: tema('#a81134', [ZLUTA, NAVY], ZLUTA, '#ff8099'),
  hlubina: tema('#272a59', [ORANZ, BILA], ORANZ, '#a9b5f0'),
};

// ---------- kreslicí pomůcky (SVG řetězce) ----------
const n = (v) => Number(v).toFixed(1);
const text = (x, y, s, txt, { c = BILA, w = 700, f = 'IBM Plex Sans', a = 'middle', extra = '' } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-family="${f}" font-weight="${w}" font-size="${s}" fill="${c}" ${extra}>${txt}</text>`;
// ručně psaná poznámka, i víc řádků
const rucne = (x, y, radky, c = BILA, s = 50, a = 'middle') => [].concat(radky).map((r, i) => text(x, y + i * s * 0.98, s, r, { c, f: 'Caveat', a })).join('');
// šipka k poznámce: odkud, ohyb, kam
function sipka([x1, y1], [cx, cy], [x2, y2], c = BILA) {
  const u = Math.atan2(y2 - cy, x2 - cx), l = 24;
  const h = (d) => `${n(x2 - l * Math.cos(u + d))} ${n(y2 - l * Math.sin(u + d))}`;
  return `<path d="M ${n(x1)} ${n(y1)} Q ${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)} M ${h(0.55)} L ${n(x2)} ${n(y2)} L ${h(-0.55)}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
// slunečnice: tečky na Vogelově spirále, prvních `plnych` od středu má barvu zprávy
function slunecnice(cx, cy, pocet, plnych, c1, c2, R, r) {
  let o = '';
  for (let i = 0; i < pocet; i++) {
    const a = i * 2.39996323, d = R * Math.sqrt((i + 0.5) / pocet);
    o += `<circle cx="${n(cx + d * Math.cos(a))}" cy="${n(cy + d * Math.sin(a))}" r="${r}" fill="${i < plnych ? c1 : c2}"/>`;
  }
  return o;
}

let klip = 0;
const kolecko = (x, y, r, vnitrek) => { const id = 'k' + (++klip); return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g clip-path="url(#${id})">${vnitrek}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="4"/>`; };
// vlaječka v kroužku: us se cz (další přidej stejným způsobem)
function vlajka(x, y, r, kod) {
  const obd = (dx, dy, w, h, c) => `<rect x="${n(x + dx)}" y="${n(y + dy)}" width="${n(w)}" height="${n(h)}" fill="${c}"/>`;
  let v = '';
  if (kod === 'us') { for (let i = 0; i < 7; i++) v += obd(-r, -r + (i * 2 * r) / 7, 2 * r, (2 * r) / 7 + 0.5, i % 2 ? '#fff' : '#b22234'); v += obd(-r, -r, r * 1.05, r * 1.05, '#3c3b6e'); }
  if (kod === 'se') v = obd(-r, -r, 2 * r, 2 * r, '#006aa7') + obd(-r * 0.45, -r, r * 0.36, 2 * r, '#fecc00') + obd(-r, -r * 0.18, 2 * r, r * 0.36, '#fecc00');
  if (kod === 'cz') v = obd(-r, -r, 2 * r, r, '#fff') + obd(-r, 0, 2 * r, r, '#d7141a') + `<path d="M ${x - r} ${y - r} L ${n(x + r * 0.1)} ${y} L ${x - r} ${y + r} Z" fill="#11457e"/>`;
  if (!v) throw new Error('Neznámá vlajka ' + kod);
  return kolecko(x, y, r, v);
}
// obličej: 'vesele' | 'rovne' | 'smutne'
function oblicej(x, y, r, nalada) {
  const my = y + r * 0.34, dy = nalada === 'vesele' ? r * 0.34 : nalada === 'smutne' ? -r * 0.3 : 0;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${NAVY}" stroke-width="3"/><circle cx="${n(x - r * 0.33)}" cy="${n(y - r * 0.18)}" r="${n(r * 0.1)}" fill="${NAVY}"/><circle cx="${n(x + r * 0.33)}" cy="${n(y - r * 0.18)}" r="${n(r * 0.1)}" fill="${NAVY}"/><path d="M ${n(x - r * 0.4)} ${n(my - dy * 0.3)} Q ${x} ${n(my + dy)} ${n(x + r * 0.4)} ${n(my - dy * 0.3)}" fill="none" stroke="${NAVY}" stroke-width="${n(r * 0.11)}" stroke-linecap="round"/>`;
}
// svislé sloupce: data = [x, hodnota, barva, popisek nad, jméno pod (řetězec nebo pole řádků), značka(x,y,r)?]
function sloupce(T, data, { base, k, sirka, nad = 50, pod = 33 }) {
  let o = '';
  for (const [x, v, c, popisek, jmeno, znacka] of data) {
    const h = v * k;
    o += `<rect x="${n(x - sirka / 2)}" y="${n(base - h)}" width="${sirka}" height="${n(h)}" rx="6" fill="${c}"/>`;
    o += text(x, base - h - 18, nad, popisek, { c: T.fg });
    if (znacka && h > 100) o += znacka(x, base - 62, 44);
    [].concat(jmeno).forEach((r, i) => { o += text(x, base + pod + 15 + i * pod * 1.2, pod, r, { c: T.fg }); });
  }
  return o;
}
// mapa (Mercator) z world-countries-110m. zvyrazni = { France: '#f76800', Czechia: '#ffcf02' }; názvy musí existovat
function mapa({ zvyrazni = {}, zeme, cary, okno = [-14, 26, 40, 56], vys = 640 }) {
  const [lon0, lon1, lat0, lat1] = okno;
  const w = JSON.parse(fs.readFileSync(path.join(WEB, 'public', 'specialy', 'dpbp', 'data', 'world-countries-110m.json'), 'utf8'));
  const F = topo.feature(w, w.objects.countries).features;
  const my = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const sc = Math.min(1000 / (((lon1 - lon0) * Math.PI) / 180), vys / (my(lat1) - my(lat0)));
  const ox = (1000 - (((lon1 - lon0) * Math.PI) / 180) * sc) / 2;
  const P = ([lon, lat]) => [ox + (((lon - lon0) * Math.PI) / 180) * sc, (my(lat1) - my(Math.max(-80, Math.min(84, lat)))) * sc];
  const cesta = (ring) => 'M ' + ring.map((p) => P(p).map(n).join(' ')).join(' L ') + ' Z';
  let pod = '', nad = '';
  const nalezeno = new Set();
  for (const f of F) {
    const g = f.geometry; if (!g) continue;
    const polys = (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).filter((p) => p[0].some(([lon, lat]) => lon > lon0 - 20 && lon < lon1 + 20 && lat > lat0 - 10 && lat < lat1 + 10));
    const d = polys.map((p) => p.map(cesta).join(' ')).join(' ');
    const c = zvyrazni[f.properties.name];
    if (c) { nalezeno.add(f.properties.name); nad += `<path d="${d}" fill="${c}" stroke="#fff" stroke-width="2.5"/>`; }
    else pod += d;
  }
  for (const jm of Object.keys(zvyrazni)) if (!nalezeno.has(jm)) throw new Error('Země v mapě nenalezena: ' + jm);
  const id = 'm' + (++klip);
  return { svg: `<clipPath id="${id}"><rect width="1000" height="${vys}"/></clipPath><g clip-path="url(#${id})" stroke-linejoin="round"><path d="${pod}" fill="${zeme}" stroke="${cary}" stroke-width="2"/>${nad}</g>`, P };
}

// ---------- formáty a šablona ----------
const FM = {
  homepage: { W: 1500, H: 1200, top: 44, bot: 40, side: 70, ctx: 32, t: 74, sub: 34, foot: 38, src: 22 },
  square: { W: 1080, H: 1080, top: 32, bot: 30, side: 44, ctx: 25, t: 56, sub: 26, foot: 30, src: 17 },
  og: { W: 1200, H: 630, top: 18, bot: 18, side: 40, ctx: 20, t: 42, sub: 21, foot: 24, src: 13 },
  instagram: { W: 1080, H: 1350, top: 70, bot: 56, side: 56, ctx: 28, t: 62, sub: 30, foot: 34, src: 20 },
  story: { W: 1080, H: 1920, top: 230, bot: 300, side: 60, ctx: 32, t: 72, sub: 34, foot: 38, src: 22 },
};
const typo = (s) => s
  .replace(/(^|[\s>\[])([vkszouaiVKSZOUAI]) /g, '$1$2&nbsp;')
  .replace(/([A-Za-zÁ-ž]) (\d)/g, '$1&nbsp;$2')
  .replace(/(\d) (%|tisíc|mil\.|mld\.|let|km)/g, '$1&nbsp;$2');

const donut = () => fs.readFileSync(path.join(WEB, 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');

function html(F, d, T) {
  const delka = d.titulek.replace(/[\[\]]/g, '').length;
  const k = delka > 66 ? 0.92 : delka < 46 ? 1.1 : 1;
  const titulek = typo(d.titulek).replace(/\[(.*?)\]/, (_, s) => `<span style="background:${T.box[0]};color:${T.box[1]};padding:0 .16em;border-radius:.12em;white-space:nowrap">${s}</span>`);
  const znak = `<svg width="${F.ctx * 1.45}" height="${F.ctx * 1.45}" viewBox="0 0 46 46">${slunecnice(23, 23, 40, 22, T.fg, T.znak, 20, 2.7)}</svg>`;
  return `<div style="width:${F.W}px;height:${F.H}px;box-sizing:border-box;padding:${F.top}px ${F.side}px ${F.bot}px;background:${T.bg};color:${T.fg};font-family:'IBM Plex Sans',sans-serif;display:flex;flex-direction:column;overflow:hidden">
    <div style="display:flex;justify-content:center;align-items:center;gap:${F.ctx * 0.4}px;font:700 ${F.ctx}px 'IBM Plex Sans';flex:none">${znak}<span>${d.tema}</span></div>
    <div style="margin-top:${F.t * 0.28}px;text-align:center;font:700 ${F.t * k}px/1.28 'IBM Plex Sans';letter-spacing:-.012em;text-wrap:balance;flex:none">${titulek}</div>
    ${d.pod ? `<div style="margin-top:${F.sub * 0.45}px;text-align:center;font:500 ${F.sub}px/1.35 'IBM Plex Sans';text-wrap:balance;flex:none">${typo(d.pod)}</div>` : ''}
    <div id="motiv" style="flex:1;min-height:0;margin:${F.sub * 0.85}px 0 ${F.sub * 0.5}px"></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex:none">
      <div style="display:flex;align-items:center;gap:${F.foot * 0.3}px;font:700 ${F.foot}px 'IBM Plex Serif';white-space:nowrap"><span style="width:${F.foot * 1.28}px;height:${F.foot * 1.28}px;display:block;background:#fff;border-radius:50%">${donut()}</span>DataTimes.cz</div>
      <div style="text-align:right;font:500 ${F.src}px/1.45 'IBM Plex Sans';opacity:.85">Zdroj: ${d.zdroj}<br>Data pro budoucí premiérku</div>
    </div>
  </div>`;
}

// hlídač: texty v grafice se nesmí překrývat ani vylézat z plochy
function kontrolaTextu() {
  const svg = document.querySelector('#motiv svg');
  const [, , vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number);
  const b = [...svg.querySelectorAll('text')].map((e) => {
    const s = +e.getAttribute('font-size'), w = e.getComputedTextLength(), x = +e.getAttribute('x'), y = +e.getAttribute('y'), a = e.getAttribute('text-anchor');
    const l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x;
    return { t: e.textContent, l, r: l + w, h: y - 0.68 * s, d: y + 0.16 * s };
  });
  const chyby = [];
  b.forEach((p, i) => {
    if (!e_transform(i) && (p.l < -2 || p.r > vw + 2 || p.h < -2 || p.d > vh + 4)) chyby.push(`mimo plochu: „${p.t}“`);
    for (const q of b.slice(i + 1)) if (Math.min(p.r, q.r) - Math.max(p.l, q.l) > 4 && Math.min(p.d, q.d) - Math.max(p.h, q.h) > 4) chyby.push(`překryv: „${p.t}“ × „${q.t}“`);
  });
  function e_transform(i) { return !!svg.querySelectorAll('text')[i].closest('[transform]'); }
  return chyby;
}

const FONTY = '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@500;700&family=IBM+Plex+Serif:wght@700&family=Caveat:wght@700&display=swap" rel="stylesheet">';

async function uloz(pg, file) {
  for (let pokus = 0; ; pokus++) {
    try { fs.writeFileSync(file, await pg.screenshot(file.endsWith('.jpg') ? { type: 'jpeg', quality: 90 } : {})); return; }
    catch (e) { if (pokus >= 5) throw e; await new Promise((r) => setTimeout(r, 1500)); }
  }
}

async function vyrobit({ kapitola, DEF, KRESBY }) {
  const [, , which = 'all', ...fm] = process.argv;
  const ids = which === 'all' ? Object.keys(DEF) : which.split(',');
  const formats = fm.length ? fm : ['homepage', 'square', 'og', 'instagram', 'story'];
  const outroot = path.join(WEB, 'public', 'specialy', 'dpbp', 'og', kapitola);
  const b = await chromium.launch({ channel: 'msedge' });
  const hotove = {};
  let varovani = 0;
  for (const id of ids) {
    const d = DEF[id];
    if (!d) throw new Error('Neznámé id ' + id);
    const T = BARVY[d.barvy];
    if (!T) throw new Error(id + ': neznámé barvy ' + d.barvy);
    const dir = path.join(outroot, id);
    fs.mkdirSync(dir, { recursive: true });
    for (const fmt of formats) {
      const F = FM[fmt];
      const pg = await b.newPage({ viewport: { width: F.W, height: F.H } });
      await pg.setContent(`<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8">${FONTY}<style>body{margin:0;width:${F.W}px;height:${F.H}px;overflow:hidden}</style></head><body>${html(F, d, T)}</body></html>`, { waitUntil: 'networkidle' });
      await pg.evaluate(async () => { await Promise.all(['700 40px "IBM Plex Sans"', '500 40px "IBM Plex Sans"', '700 40px Caveat', '700 40px "IBM Plex Serif"'].map((f) => document.fonts.load(f, 'ěščřžýáíéůúďťň'))); await document.fonts.ready; });
      const [w, h] = await pg.evaluate(() => { const m = document.querySelector('#motiv'); return [m.clientWidth, m.clientHeight]; });
      const k = KRESBY[d.kresba](T, d);
      await pg.evaluate((s) => { document.querySelector('#motiv').innerHTML = s; }, `<svg width="${w}" height="${h}" viewBox="0 0 ${k.vb[0]} ${k.vb[1]}" preserveAspectRatio="xMidYMid meet" style="display:block;overflow:visible">${k.o}</svg>`);
      await pg.waitForTimeout(200);
      if (fmt === formats[0]) for (const c of await pg.evaluate(kontrolaTextu)) { console.log(`VAROVÁNÍ ${id}: ${c}`); varovani++; }
      if (h < F.H * 0.3) { console.log(`VAROVÁNÍ ${id} ${fmt}: na grafiku zbývá jen ${h} px (zkrať titulek nebo podtitulek)`); varovani++; }
      const file = path.join(dir, fmt === 'og' ? 'cover-og.jpg' : `cover-${fmt}.png`);
      await uloz(pg, file);
      (hotove[fmt] = hotove[fmt] || []).push({ id, file, F });
      await pg.close();
    }
    console.log('hotovo ' + id);
  }
  if (process.env.ARCH) {
    fs.mkdirSync(process.env.ARCH, { recursive: true });
    for (const [fmt, list] of Object.entries(hotove)) {
      const F = list[0].F, sw = 390, sh = Math.round((sw * F.H) / F.W);
      const pg = await b.newPage({ viewport: { width: 4 * (sw + 12) + 12, height: 400 } });
      await pg.setContent(`<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:12px;padding:12px;font:14px sans-serif">${list.map((x) => `<div><img style="width:${sw}px;height:${sh}px;display:block" src="data:image/${x.file.endsWith('jpg') ? 'jpeg' : 'png'};base64,${fs.readFileSync(x.file).toString('base64')}">${x.id}</div>`).join('')}</body>`, { waitUntil: 'load' });
      fs.writeFileSync(path.join(process.env.ARCH, `arch-${fmt}.png`), await pg.screenshot({ fullPage: true }));
      await pg.close();
    }
  }
  await b.close();
  console.log(`${ids.length} coverů × ${formats.length} formátů, varování: ${varovani}`);
}

module.exports = { BARVY, NAVY, BILA, ZLUTA, ORANZ, CERVENA, n, text, rucne, sipka, slunecnice, kolecko, vlajka, oblicej, sloupce, mapa, vyrobit, WEB };
