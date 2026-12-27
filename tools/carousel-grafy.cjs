// Jednoduché grafy pro slidy carouselu (1080×1350), kreslené z data/*.json článku: křivky a vodorovné pruhy.
// Použití: const { cara, pruhy, dvojice, hodnoty, svg } = require('<repo>/tools/carousel-grafy.cjs') v carousel.config.cjs článku.
const fs = require('fs');
const path = require('path');
const TEXT = '#f8f6f0', SVETLA = '#bcc4df', MRIZKA = '#40457c';
const svg = (o) => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">${o}</svg>`;
const T = (x, y, s, opt = '') => `<text x="${x}" y="${y}" font-family="IBM Plex Sans, Arial, sans-serif" ${opt}>${s}</text>`;
const hodnoty = (dir, f) => JSON.parse(fs.readFileSync(path.join(dir, '..', 'data', f), 'utf8')).data.values;

// rady: [{ data: [[rok, hodnota]…], barva, nazev?, popisky: { rok: { t, dole?, kotva? } } }]
function cara({ rady, max, osa, roky, top = 560, dole = 1170, jednotka = '' }) {
  const vse = rady.flatMap((r) => r.data.map((d) => d[0])), a = Math.min(...vse), b = Math.max(...vse);
  const X = (r) => 90 + (r - a) / (b - a) * 900, Y = (v) => dole - v / max * (dole - top);
  let s = osa.map((v) => `<line x1="90" x2="990" y1="${Y(v)}" y2="${Y(v)}" stroke="${MRIZKA}" stroke-width="2"/>` + T(90, Y(v) - 10, `${v.toLocaleString('cs-CZ')}${jednotka}`, `font-size="22" fill="${SVETLA}"`)).join('');
  s += roky.map((r) => T(X(r), dole + 42, r, `font-size="26" fill="${SVETLA}" text-anchor="${r === a ? 'start' : r === b ? 'end' : 'middle'}"`)).join('');
  for (const r of rady) {
    s += `<polyline points="${r.data.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${r.barva}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
    for (const [rok, p] of Object.entries(r.popisky)) {
      const v = r.data.find((d) => d[0] === +rok)[1];
      s += `<circle cx="${X(+rok)}" cy="${Y(v)}" r="13" fill="${r.barva}"/>`
        + T(X(+rok) + (p.dx ?? 0), Y(v) + (p.dole ? 58 : -28), p.t, `font-size="38" font-weight="700" fill="${TEXT}" text-anchor="${p.kotva ?? (+rok === a ? 'start' : +rok === b ? 'end' : 'middle')}"`);
    }
  }
  return s;
}

// radky: [{ nazev, v, t, barva }]
function pruhy({ radky, max, top = 540, krok = 90, x0 = 400, vyska = 0.62, pismo = 32 }) {
  return radky.map((r, i) => {
    const y = top + i * krok, h = krok * vyska, w = r.v / max * (850 - x0);
    return T(x0 - 20, y + h / 2 + pismo * 0.35, r.nazev, `font-size="${pismo}" font-weight="500" fill="${TEXT}" text-anchor="end"`)
      + `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="5" fill="${r.barva}"/>`
      + T(x0 + w + 16, y + h / 2 + pismo * 0.35, r.t, `font-size="${pismo}" font-weight="700" fill="${TEXT}"`);
  }).join('');
}

// radky: [{ nazev, a, ta, b, tb }]: a → b na ose 0–100, barvy [a, b]
function dvojice({ radky, barvy, top = 640, krok = 130, x0 = 340 }) {
  const X = (p) => x0 + p / 100 * (1000 - x0);
  return radky.map((r, i) => {
    const y = top + i * krok;
    return T(70, y + 12, r.nazev, `font-size="32" font-weight="500" fill="${TEXT}"`)
      + `<line x1="${X(r.a)}" x2="${X(r.b)}" y1="${y}" y2="${y}" stroke="#6267a3" stroke-width="8"/>`
      + [[r.a, r.ta, barvy[0]], [r.b, r.tb, barvy[1]]].map(([v, t, c]) => `<circle cx="${X(v)}" cy="${y}" r="17" fill="${c}"/>` + T(X(v), y - 32, t, `font-size="32" font-weight="700" fill="${TEXT}" text-anchor="middle"`)).join('');
  }).join('');
}
const legenda = (x, y, barva, s) => `<circle cx="${x}" cy="${y}" r="13" fill="${barva}"/>` + T(x + 26, y + 10, s, `font-size="28" fill="${TEXT}"`);
module.exports = { cara, pruhy, dvojice, legenda, hodnoty, svg, T };
