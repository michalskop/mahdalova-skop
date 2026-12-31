// Motiv coveru: tečková Kuba s cenovkou „NA PRODEJ“ (článek: Trumpova vláda tlačila na prodej státních podniků).
const TECKY = require('./kuba.json');
const { ROZMERY } = require('../../../../../../../tools/cover-tecky.cjs');
const kx = Math.cos((21.5 * Math.PI) / 180), X0 = Math.min(...TECKY.map((p) => p[0])), X1 = Math.max(...TECKY.map((p) => p[0]));
const Y1 = Math.max(...TECKY.map((p) => p[1]));
const BARVY = { kuba: '#ff1a4a', cena: '#ffcf02', text: '#101432' }; // brand.4, brandYellow.6, brandNavy.9
const poloha = ([x, y, sirka]) => { const m = sirka / (X1 - X0); return { m, P: (lo, la) => [x + (lo * kx - X0) * m, y + (Y1 - la) * m] }; };
const ostrov = (o, barva = BARVY.kuba) => { const { m } = poloha(o);
  return TECKY.map(([a, b]) => `<circle cx="${(o[0] + (a - X0) * m).toFixed(1)}" cy="${(o[1] + (Y1 - b) * m).toFixed(1)}" r="${(m * 0.047).toFixed(1)}" fill="${barva}"/>`).join(''); };
// cenovka: [x a y dírky, šířka, natočení]; provázek vede k bodu na ostrově
function cenovka(o, [x, y, s, uhel], [lo, la], napis = ['NA', 'PRODEJ']) {
  const [kxx, kyy] = poloha(o).P(lo, la), h = s * 0.56, r = s * 0.045;
  return `<path d="M${kxx.toFixed(1)} ${kyy.toFixed(1)} Q${((kxx + x) / 2 - s * 0.12).toFixed(1)} ${(Math.min(kyy, y) - s * 0.16).toFixed(1)} ${x} ${y}" fill="none" stroke="#f8f6f0" stroke-width="${(s * 0.016).toFixed(1)}" stroke-linecap="round"/>
  <circle cx="${kxx.toFixed(1)}" cy="${kyy.toFixed(1)}" r="${(s * 0.032).toFixed(1)}" fill="#f8f6f0"/>
  <g transform="translate(${x} ${y}) rotate(${uhel})"><path fill-rule="evenodd" d="M${-s * 0.09} 0 L${s * 0.12} ${-h / 2} H${s * 0.88} Q${s * 0.93} ${-h / 2} ${s * 0.93} ${-h / 2 + s * 0.05} V${h / 2 - s * 0.05} Q${s * 0.93} ${h / 2} ${s * 0.88} ${h / 2} H${s * 0.12} Z M${r} 0 A${r} ${r} 0 1 0 ${-r} 0 A${r} ${r} 0 1 0 ${r} 0 Z" fill="${BARVY.cena}"/>
  ${napis.map((t, i) => `<text x="${s * 0.51}" y="${(i - (napis.length - 1) / 2) * s * 0.19 + s * 0.062}" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="700" font-size="${s * 0.175}" letter-spacing="${s * 0.006}" fill="${BARVY.text}">${t}</text>`).join('')}</g>`;
}
// ostrov [x, y, šířka], cenovka [x, y, velikost, natočení]
const PLOCHY = {
  homepage: [[110, 640, 1290], [1010, 590, 330, 14]], og: [[400, 325, 750], [850, 215, 250, 12]], square: [[45, 585, 990], [700, 560, 300, 12]],
  instagram: [[35, 890, 1010], [670, 800, 350, 12]], story: [[35, 1110, 1010], [660, 1000, 370, 12]], web: [[90, 470, 1320], [820, 330, 480, 14]],
};
const obal = ([W, H], s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
const svg = Object.fromEntries(Object.entries(PLOCHY).map(([k, [o, c]]) => [k, obal(ROZMERY[k] ?? [1500, 1200], ostrov(o) + cenovka(o, c, [-78.3, 22.35]))]));
module.exports = { svg, ostrov, cenovka, poloha, obal, BARVY };
