// Cover motif: the annulled first round of the 2024 Romanian presidential election. Communes won by Călin Georgescu
// in yellow, the others in blue, and the annulment as a carmine band: together the colours of the Romanian flag.
// Geometry and winners come from ../images/Rumunsko-volby-2024.svg ("Romanian Presidential Elections 2024 - Annulled
// First Round - U.A.T. level" by Cdrei, Wikimedia Commons, CC BY 4.0; redrawn and recoloured).
// The English cover (apps/datatimes-org) uses this same file, only with a different word on the band.
const fs = require('fs');
const path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'images', 'Rumunsko-volby-2024.svg'), 'utf8');

// the five greys of the source legend = Georgescu (the darker, the higher his share)
const GEORGESCU = ['#b8b8b8', '#9d9d9d', '#7f7f7f', '#c9c9c9', '#777777'];
const MIMO = ['#2d2d2d', '#404040', '#808080', '#ffffff', '#bfbfbf', 'none']; // diaspora world map, frames
const ZLUTA = '#ffcf02'; // brandYellow.6
const MODRA = '#4a51ab'; // brandRoyalBlue.6
const KARMIN = '#de1743'; // brand.6
const VINOVA = '#621d30'; // brandDeepRed.8 – band of the multicolour variant (carmine is Ciolacu there)
const NAVY = '#101432'; // brandNavy.9

// multicolour variant: winner by the colour scales of the source legend (Geoană came first in no commune in Romania)
const KANDIDATI = {
  Ciolacu: ['#f68f93', '#f8a6a9', '#f26a6f', '#f04046', '#e31118', '#b20b14'],
  Lasconi: ['#acc1dc', '#95b4d9', '#739acc', '#4c7ebf', '#1f5aa8', '#11437e'],
  'Ciucă': ['#ffef99', '#ffea65', '#ffdf35', '#efc50b', '#d3ae0a', '#a58808'],
  Simion: ['#f6ca8f', '#f2b96a', '#f0a640', '#e38b11', '#b2690b'],
  Kelemen: ['#cbf7d3', '#b5edbf', '#91db9e', '#69c97b', '#39ab4e', '#1e7b2d'],
  Georgescu: GEORGESCU,
};
// palette colours closest to the source: grey, brand.6, brandRoyalBlue.6, brandYellow.6, brandOrange.6, brandEmeraldMint.7
const BARVY = { Georgescu: '#bcbcb0', Ciolacu: '#de1743', Lasconi: '#4a51ab', 'Ciucă': '#ffcf02', Simion: '#f76800', Kelemen: '#0e926a' };

const obce = [];
const vrstva = SRC.slice(SRC.indexOf('id="layer2"'), SRC.indexOf('id="layer4"'));
for (const [tag] of vrstva.matchAll(/<path[^>]*>/g)) {
  const d = (tag.match(/\sd="([^"]+)"/) || [])[1];
  const fill = (tag.match(/[;"]fill:(#[0-9a-f]{6}|none)/) || [])[1];
  const t = (tag.match(/transform="matrix\(([^)]+)\)"/) || [])[1];
  if (!d || !fill || MIMO.includes(fill)) continue;
  let [x, y] = d.match(/-?[\d.]+(?:e-?\d+)?/g).map(Number);
  if (t) { const m = t.split(',').map(Number); [x, y] = [m[0] * x + m[4], m[3] * y + m[5]]; }
  // leave out the insets of the source: diaspora (top right), Bucharest and counties (bottom left)
  const diaspora = y < 107 && x > 468 && (x - 468) / 45 > (y - 48) / 59; // slanted frame
  if (diaspora || (x < 74.5 && y > 291) || (x < 151 && y > 361)) continue;
  const k = Object.keys(KANDIDATI).find((n) => KANDIDATI[n].includes(fill));
  if (!k) throw new Error(`neznámá barva obce ${fill}`);
  obce.push({ d, t, k, g: k === 'Georgescu' });
}
const pocet = obce.filter((o) => o.g).length;
if (obce.length < 3100 || pocet < 950) throw new Error(`mapa se nenačetla celá: ${obce.length} obcí, Georgescu ${pocet}`);

// x, y = top left corner of the map, s = scale; pas = [centre x, centre y, height, font size] of the band, u = its angle
const FORMATY = {
  homepage: { W: 1500, H: 1200, x: 290, y: 345, s: 1.9, pas: [860, 720, 146, 102], u: -17 },
  og: { W: 1200, H: 630, x: 455, y: 62, s: 1.2, pas: [800, 345, 88, 62], u: -22 },
  square: { W: 1080, H: 1080, x: 215, y: 390, s: 1.36, pas: [590, 670, 112, 78], u: -17 },
  instagram: { W: 1080, H: 1350, x: 45, y: 465, s: 1.62, pas: [540, 820, 130, 88], u: -17 },
  story: { W: 1080, H: 1920, x: 20, y: 740, s: 1.72, pas: [540, 1110, 140, 94], u: -17 },
  web: { W: 1500, H: 1200, x: 60, y: 110, s: 2.25, pas: [750, 600, 190, 136], u: -17 },
};

// the multicolour variant has a three-row legend under the headline, so its map sits lower and further right
const POSUN = {
  homepage: { x: 405, y: 415, s: 1.7, pas: [920, 755, 136, 94] },
  square: { x: 290, y: 440, s: 1.2, pas: [640, 690, 100, 70] },
  instagram: { x: 95, y: 505, s: 1.52, pas: [570, 840, 124, 84] },
  story: { y: 770, pas: [540, 1140, 140, 94] },
};

function svg(klic, slovo, vicebarevna = false) {
  const F = { ...FORMATY[klic], ...(vicebarevna ? POSUN[klic] : {}) };
  const cesty = (f) => obce.filter(f).map((o) => `<path d="${o.d}"${o.t ? ` transform="matrix(${o.t})"` : ''}/>`).join('');
  const vrstvy = vicebarevna
    ? Object.keys(BARVY).map((k) => `<g fill="${BARVY[k]}">${cesty((o) => o.k === k)}</g>`).join('')
    : `<g fill="${MODRA}">${cesty((o) => !o.g)}</g><g fill="${ZLUTA}">${cesty((o) => o.g)}</g>`;
  const [cx, cy, h, fs_] = F.pas;
  const L = F.W * 1.4;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${F.W}" height="${F.H}" viewBox="0 0 ${F.W} ${F.H}">
<g transform="translate(${F.x} ${F.y}) scale(${F.s}) translate(-6 -6)" stroke="${NAVY}" stroke-width="0.45" stroke-linejoin="round">${vrstvy}</g>
<g transform="translate(${cx} ${cy}) rotate(${F.u})"><rect x="${-L}" y="${-h / 2}" width="${2 * L}" height="${h}" fill="${vicebarevna ? VINOVA : KARMIN}"/><text x="0" y="${(fs_ * 0.35).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="700" font-size="${fs_}" letter-spacing="${(fs_ * 0.12).toFixed(1)}" fill="#ffffff">${slovo}</text></g></svg>`;
}

module.exports = { svg, FORMATY, BARVY, obce };
