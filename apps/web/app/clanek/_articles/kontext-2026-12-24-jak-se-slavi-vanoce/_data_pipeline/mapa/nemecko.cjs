// Přiblížení na Německo: kdo nosí dárky podle průzkumu Univerzity Bundeswehru v Mnichově (2019),
// převzato z https://www.wissen.de/so-weihnachtet-deutschland-2019 (sever 82,9 % a východ 86,6 % Weihnachtsmann,
// západ 60,7 % a jih 68,9 % Christkind). Průzkum regiony nedefinuje; používáme obvyklé dělení podle spolkových zemí
// (sever = SH, HH, NI, HB; východ = MV, BB, BE, SN, ST, TH; jih = BY, BW; západ = NW, HE, RP, SL).
//
//   node nemecko.cjs  → images/mapa-03c-nemecko.svg (+ .png bez animace)
//
// Výsledné SVG: podklad a popisky jako vložené obrázky (písmo IBM Plex), mezi nimi vektorové regiony,
// které se barvou „naplní“ zdola do výšky podílu domácností (CSS animace, opakuje se).
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../../../../../../..');
const req = (m) => require(require.resolve(m, { paths: [root, __dirname] }));
const { chromium } = req('playwright');

const CACHE = path.join(__dirname, '.cache');
const OUT = path.resolve(__dirname, '../../images');
const SIROKA = process.env.SIROKA === '1';
const H = 1400, W = SIROKA ? 2400 : 1120, DX = W - H, PRIP = SIROKA ? '-siroka' : '';
const L = (k) => JSON.parse(fs.readFileSync(path.join(CACHE, `${k}.geojson`), 'utf8')).features;

const barvy = { more: '#101432', soused: '#2f325c', hraniceSoused: '#101432', prazdno: '#4c4f8e', hranice: '#ffffff', text: '#101432', titulek: '#ffffff', podtitulek: '#bcc4df' };
const KDO = {
  muz: { barva: '#e8412c', text: '#fdfbf7', kdo: 'čeká Vánočního muže' },
  jezisek: { barva: '#ffcf02', text: '#fdfbf7', kdo: 'čeká Ježíška' },
};
const regiony = [
  { id: 'vychod', nazev: 'Východ', zeme: ['DE8', 'DE4', 'DE3', 'DED', 'DEE', 'DEG'], podil: 86.6, kdo: 'muz', zpozdeni: 0 },
  { id: 'jih', nazev: 'Jih', zeme: ['DE1', 'DE2'], podil: 68.9, kdo: 'jezisek', zpozdeni: 1.2 },
  { id: 'sever', nazev: 'Sever', zeme: ['DEF', 'DE6', 'DE9', 'DE5'], podil: 82.9, kdo: 'muz', zpozdeni: 2.4 },
  { id: 'zapad', nazev: 'Západ', zeme: ['DEA', 'DE7', 'DEB', 'DEC'], podil: 60.7, kdo: 'jezisek', zpozdeni: 3.6 },
];
const cz = (x) => String(Math.round(x)).replace('.', ',');

function naWebp(png, alfa) {
  const r = require('child_process').spawnSync('python', ['-c', `import sys,io;from PIL import Image;b=io.BytesIO();Image.open(io.BytesIO(sys.stdin.buffer.read())).save(b,"WEBP",quality=90,method=6${alfa ? ',exact=True' : ''});sys.stdout.buffer.write(b.getvalue())`], { input: png, maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(String(r.stderr));
  return r.stdout;
}

async function main() {
  const d3 = await import(require('url').pathToFileURL(require.resolve('d3-geo', { paths: [root, __dirname] })).href);
  const n1 = L('n1').filter((f) => f.properties.CNTR_CODE === 'DE');
  const cntr = L('cntr');
  const de = { type: 'FeatureCollection', features: n1 };
  const proj = d3.geoAzimuthalEqualArea().rotate([-10.4, -51.2]).fitExtent([[DX + 150, 150], [W - 150, H - 110]], de);
  proj.clipExtent([[0, 0], [W, H]]);
  const gp = d3.geoPath(proj);
  const dZeme = Object.fromEntries(n1.map((f) => [f.properties.NUTS_ID, gp(f)]));
  const sousede = cntr.filter((f) => f.properties.CNTR_ID !== 'DE').map((f) => gp(f)).filter(Boolean);

  // vrstva 1: podklad (moře, sousedé, prázdné regiony)
  const podklad = [`<rect width="${W}" height="${H}" fill="${barvy.more}"/>`,
    `<g fill="${barvy.soused}" stroke="${barvy.hraniceSoused}" stroke-width="2">${sousede.map((d) => `<path d="${d}"/>`).join('')}</g>`,
    `<g fill="${barvy.prazdno}">${Object.values(dZeme).map((d) => `<path d="${d}"/>`).join('')}</g>`];

  // vrstva 3: hranice a popisky
  const popisky = [`<g fill="none" stroke="${barvy.hranice}" stroke-width="2.5" stroke-linejoin="round">${Object.values(dZeme).map((d) => `<path d="${d}"/>`).join('')}</g>`];
  const regionPaths = {};
  for (const r of regiony) {
    const feats = n1.filter((f) => r.zeme.includes(f.properties.NUTS_ID));
    const fc = { type: 'FeatureCollection', features: feats };
    regionPaths[r.id] = feats.map((f) => gp(f));
    const [[x0, y0], [x1, y1]] = gp.bounds(fc);
    Object.assign(r, { x0, y0, x1, y1 });
    // obrys regionu silněji
    popisky.push(`<g fill="none" stroke="#101432" stroke-width="3" stroke-linejoin="round" opacity="0.55">${regionPaths[r.id].map((d) => `<path d="${d}"/>`).join('')}</g>`);
    const [cx, cy] = gp.centroid(fc);
    const k = KDO[r.kdo];
    const halo = 'stroke="#101432" stroke-linejoin="round" paint-order="stroke"'; // krémové písmo s nočním lemem (27. 12. 2026)
    popisky.push(`<text x="${cx}" y="${cy - 30}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="600" font-size="34" fill="#fdfbf7" ${halo} stroke-width="7">${r.nazev}</text>`);
    popisky.push(`<text x="${cx}" y="${cy + 52}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="700" font-size="92" fill="${k.text}" ${halo} stroke-width="14">${cz(r.podil)} %</text>`);
    popisky.push(`<text x="${cx}" y="${cy + 100}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="600" font-size="32" fill="${k.text}" ${halo} stroke-width="8">${k.kdo}</text>`);
  }
  popisky.push(`<text x="${40 + DX}" y="70" font-family="IBM Plex Sans" font-weight="700" font-size="40" fill="${barvy.titulek}">Kdo nosí dárky v Německu</text>`);
  popisky.push(`<text x="${40 + DX}" y="114" font-family="IBM Plex Sans" font-weight="500" font-size="28" fill="${barvy.podtitulek}">podíl domácností, průzkum Univerzity Bundeswehru v Mnichově, 2019</text>`);
  popisky.push(`<text x="${W - 18}" y="${H - 16}" text-anchor="end" font-family="IBM Plex Sans" font-size="20" fill="#8f9dc9">Mapa: DataTimes.cz · data: wissen.de · hranice © EuroGeographics / Eurostat GISCO</text>`);

  const svgDoc = (inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${bg ? '' : ''}${inner}</svg>`;
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const snimek = async (inner, transparent) => {
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent}</style></head><body>${svgDoc(inner)}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    return page.screenshot({ clip: { x: 0, y: 0, width: W, height: H }, omitBackground: transparent });
  };
  const pngPodklad = await snimek(podklad.join(''), false);
  const pngPopisky = await snimek(popisky.join(''), true);

  // vrstva 2: regiony, které se naplní barvou zdola do výšky podílu
  const defs = [], vypln = [], css = [];
  for (const r of regiony) {
    defs.push(`<clipPath id="c-${r.id}">${regionPaths[r.id].map((d) => `<path d="${d}"/>`).join('')}</clipPath>`);
    const h = r.y1 - r.y0, cil = (r.podil / 100).toFixed(3);
    vypln.push(`<g clip-path="url(#c-${r.id})"><rect class="v v-${r.id}" x="${r.x0.toFixed(1)}" y="${r.y0.toFixed(1)}" width="${(r.x1 - r.x0).toFixed(1)}" height="${h.toFixed(1)}" fill="${KDO[r.kdo].barva}"/></g>`);
    css.push(`.v-${r.id}{animation-delay:${r.zpozdeni}s;--c:${cil}}`);
    css.push(`@keyframes n-${r.id}{0%{transform:scaleY(0)}18%{transform:scaleY(${cil})}100%{transform:scaleY(${cil})}}.v-${r.id}{animation-name:n-${r.id}}`);
  }
  const styl = `.v{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);animation-duration:12s;animation-timing-function:cubic-bezier(.25,.8,.3,1);animation-iteration-count:infinite;animation-fill-mode:both}${css.join('')}@media (prefers-reduced-motion:reduce){.v{animation:none}${regiony.map((r) => `.v-${r.id}{transform:scaleY(${(r.podil / 100).toFixed(3)})}`).join('')}}`;
  const img = (b) => `data:image/webp;base64,${b.toString('base64')}`;
  const vysledek = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><style>${styl}</style><defs>${defs.join('')}</defs><image width="${W}" height="${H}" href="${img(naWebp(pngPodklad))}"/>${vypln.join('')}<image width="${W}" height="${H}" href="${img(naWebp(pngPopisky, true))}"/></svg>`;
  fs.writeFileSync(path.join(OUT, `mapa-03c-nemecko${PRIP}.svg`), vysledek);
  // statická PNG verze (plně naplněné) pro kontrolu a sítě
  await page.setContent(`<!doctype html><html><body style="margin:0">${vysledek.replace('<style>', '<style>.v{animation:none!important}' + regiony.map((r) => `.v-${r.id}{transform:scaleY(${(r.podil / 100).toFixed(3)})!important}`).join('') + ' ')}</body></html>`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `mapa-03c-nemecko${PRIP}.png`), clip: { x: 0, y: 0, width: W, height: H } });
  await browser.close();
  console.log('mapa-03c-nemecko.svg + .png');
}
main().catch((e) => { console.error(e); process.exit(1); });
