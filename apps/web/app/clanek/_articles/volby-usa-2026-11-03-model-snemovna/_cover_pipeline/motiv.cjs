// Motiv coveru „Model podcenil demokraty o 24 křesel“: tečkový graf 20 000 simulací (1 tečka = 50 simulací),
// sloupec = tři křesla. Modře simulace s demokratickou většinou (218+), červeně s republikánskou, žlutá svislice
// s popiskem = skutečný výsledek. Data: histogram v ../simulace.html (stejný graf jako v článku).
// node motiv.cjs → motiv-<formát>.svg (mimo git), pak tools/cover-generator.cjs cover.config.cjs
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'simulace.html'), 'utf8');
const H = JSON.parse(html.match(/var H = (\{[^}]*\})/)[1]);
const SKUTECNOST = H.actual_d;
const NA_TECKU = 50, KROK = 3, OD = 182, DO = 290;
const sloupce = new Map();
for (const [rozdil, pocet] of H.bins) {
  const kresla = Math.min(DO, Math.max(OD, (435 + rozdil) / 2));
  const i = Math.floor((kresla - 218) / KROK); // hranice většiny vždy mezi sloupci
  sloupce.set(i, (sloupce.get(i) || 0) + pocet);
}
const indexy = [...sloupce.keys()].sort((a, b) => a - b);
const i0 = indexy[0], i1 = indexy[indexy.length - 1];
const max = Math.max(...[...sloupce.values()].map((v) => Math.round(v / NA_TECKU)));
// [šířka, výška, levý okraj, pravý okraj, spodek, krok teček svisle]
const P = {
  homepage: [1500, 1200, 560, 1440, 1130, 20],
  og: [1200, 630, 500, 1170, 596, 12.4],
  square: [1080, 1080, 330, 1040, 1030, 16.2],
  instagram: [1080, 1350, 60, 1040, 1080, 16.5],
  story: [1080, 1920, 60, 1040, 1330, 18],
};
const f = (v) => v.toFixed(1);
for (const [k, [W, HH, x0, x1, dno, sy]] of Object.entries(P)) {
  const sx = (x1 - x0) / (i1 - i0 + 1), r = Math.min(sx, sy) * 0.43;
  const X = (kresla) => x0 + ((kresla - 218) / KROK - i0) * sx;
  let g = '';
  for (const i of indexy) {
    const n = Math.round(sloupce.get(i) / NA_TECKU);
    for (let j = 0; j < n; j++) g += `<circle cx="${f(x0 + (i - i0 + 0.5) * sx)}" cy="${f(dno - (j + 0.5) * sy)}" r="${f(r)}" fill="${i >= 0 ? '#697fe6' : '#d85a74'}"/>`;
  }
  const xs = X(SKUTECNOST + 0.5), fs0 = { homepage: 40, og: 24, square: 32, instagram: 36, story: 40 }[k];
  const vrch = dno - (max * 0.72) * sy;
  g += `<line x1="${f(xs)}" x2="${f(xs)}" y1="${f(vrch)}" y2="${f(dno)}" stroke="#ffdc33" stroke-width="${f(fs0 * 0.14)}"/>`;
  g += `<text x="${f(xs + fs0 * 0.35)}" y="${f(vrch + fs0 * 1.15)}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="700" font-size="${f(fs0 * 1.5)}" fill="#ffdc33">${SKUTECNOST}</text>`;
  g += `<text x="${f(xs + fs0 * 0.35)}" y="${f(vrch + fs0 * 2.1)}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="600" font-size="${f(fs0 * 0.72)}" fill="#ffdc33">skutečnost</text>`;
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${HH}" viewBox="0 0 ${W} ${HH}">${g}</svg>`);
}
console.log(`motiv: skutečnost ${SKUTECNOST}, většina demokratů ${(H.p_dmaj * 100).toFixed(1)} %, sloupců ${indexy.length}, nejvyšší ${max} teček`);
