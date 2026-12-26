// Motiv coveru: bublinová mapa izraelských obcí (sourozenec coveru „Proč vyhrál Lula“).
// Kolečko = obec v souřadnicích CBS (ITM), plocha ∝ počet voličů 2026; zeleně arabské obce a beduínské kmeny
// (brandForestGreen.3), ostatní tlumeně (brandNavy.4). Data: _data_pipeline/mapa_obci.py → obce-mapa.json
// (jen území uvnitř zelené linie, bez Západního břehu a Golan – viz mapa_obci.py).
// Podkres (Kateřina 26. 12. 2026): moře, pobřeží a hranice zemí jako u článku o osadách na Západním břehu, stejné barvy
// i popisky. Data: _data_pipeline/podkres.py → podkres.json (také ITM). Moře = pozadí coveru, Izrael světlejší plocha,
// Golany (okupované území) čárkovaně.
// Soubor je stejný ve všech třech webech (datatimes.cz, datajournalism.studio, datatimes.org), jazyk popisků podle webu.
// node motiv.cjs → motiv-<formát>.svg pro cover.config.cjs (motiv.typ 'svg')
const fs = require('fs');
const path = require('path');

const cti = (n) => JSON.parse(fs.readFileSync(path.join(__dirname, n), 'utf8'));
const OBCE = cti('obce-mapa.json');
const PODKRES = cti('podkres.json');
const CS = /[\\/]apps[\\/]web[\\/]/.test(__dirname);
const ARAB = '#8dd265', OSTATNI = '#8f9dc9'; // brandForestGreen.3 (Ra'am zelená, stejně jako arabské strany v predikci), brandNavy.4
// podkres: brandNavy.8 světlejší souš, hranice sousedů, plocha a obrys zvýrazněné země – hodnoty z mapy osad
const SOUS = '#2f325c', HRANICE = '#6267a3', ZEME = '#4c4f8e', OBRYS = '#d2d8e9', POZADI = '#101432';

// [šířka, výška, px na km, x poledníku ITM 200 km, y rovnoběžky ITM 798 km (severní cíp), velikost popisků,
//  popisky {klíč: [východ, sever] v km ITM, nebo true = výchozí místo}]
const FORMATY = {
  homepage: [1500, 1200, 4.14, 1020, 90, 26, { more: [92, 806], breh: true, gaza: true, jordansko: true, egypt: true, golany: true }],
  og: [1200, 630, 2.3, 930, 24, 16, { breh: true, gaza: true, jordansko: true, syrie: true }],
  square: [1080, 1080, 3.6, 800, 70, 22, { breh: true, gaza: true }],
  instagram: [1080, 1350, 4, 800, 130, 24, { breh: true, gaza: true, egypt: true }],
  story: [1080, 1920, 3.1, 600, 840, 26, { more: [75, 730], breh: true, gaza: true, jordansko: true, egypt: true, syrie: true }],
  // web: obrázek bez titulku na karty webu, legenda vlevo do moře
  web: [1500, 1200, 4.4, 850, 50, 36, { more: [98, 782], izrael: [198, 541], breh: true, gaza: true, jordansko: true, syrie: true, egypt: true, golany: true }],
};
const POPISKY = {
  more: [CS ? 'Středozemní moře' : 'Mediterranean Sea', 80, 760, { kurziva: true }],
  izrael: [CS ? 'IZRAEL' : 'ISRAEL', 178, 545, { stat: true }],
  jordansko: [CS ? 'JORDÁNSKO' : 'JORDAN', 284, 640, { stat: true }],
  egypt: ['EGYPT', 98, 545, { stat: true }],
  syrie: [CS ? 'SÝRIE' : 'SYRIA', 296, 745, { stat: true }],
  breh: [CS ? ['ZÁPADNÍ', 'BŘEH'] : ['WEST', 'BANK'], 227, 684, { tucne: true, barva: '#e9ecf4', prolozeni: 0.06, vel: 0.85 }],
  gaza: ['Gaza', 126, 607, { kotva: 'end', barva: '#bcc4df' }],
  golany: [CS ? 'Golany' : 'Golan', 272, 763, { barva: '#bcc4df', vel: 0.8 }],
};

const maxV = Math.max(...OBCE.map((o) => o[2]));
// nejdřív velké, pak malé (malé nezmizí pod velkými), arabské obce navrch
const poradi = [...OBCE].sort((a, b) => (a[3] === b[3] ? b[2] - a[2] : a[3] === 'A' ? 1 : -1));

for (const [klic, [W, H, s, x200, y798, vel, popisky]] of Object.entries(FORMATY)) {
  const P = (x, y) => [x200 + (x / 1000 - 200) * s, y798 + (798 - y / 1000) * s];
  const f = (v) => v.toFixed(1);
  const cesta = (kruhy) => kruhy.map((r) => r.map(([x, y], i) => { const [a, b] = P(x, y); return `${i ? 'L' : 'M'}${f(a)},${f(b)}`; }).join('') + 'Z').join('');
  const w = Math.max(1, s * 0.45);
  const vrstva = (kruhy, atr) => `<path d="${cesta(kruhy)}" fill-rule="evenodd" stroke-linejoin="round" ${atr}/>`;
  const podkres = vrstva(PODKRES.sous, `fill="${SOUS}" fill-opacity="0.7"`)
    + vrstva(PODKRES.sousedi, `fill="none" stroke="${HRANICE}" stroke-width="${f(w)}"`)
    + vrstva(PODKRES.gaza, `fill="none" stroke="${HRANICE}" stroke-width="${f(w)}"`)
    + vrstva(PODKRES.zapadniBreh, `fill="none" stroke="${HRANICE}" stroke-width="${f(w)}"`)
    + vrstva(PODKRES.golany, `fill="none" stroke="${HRANICE}" stroke-width="${f(w)}" stroke-dasharray="${f(w * 4)} ${f(w * 3)}"`)
    + vrstva(PODKRES.izrael, `fill="${ZEME}" fill-opacity="0.45" stroke="${OBRYS}" stroke-opacity="0.7" stroke-width="${f(w * 1.2)}"`);
  const rMax = s * 15;
  const kolecka = poradi.map(([x, y, v, k]) => {
    const [cx, cy] = P(x, y);
    const r = Math.max(rMax * 0.07, Math.sqrt(v / maxV) * rMax);
    if (cx < -r || cx > W + r || cy < -r || cy > H + r) return '';
    return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r.toFixed(2)}" fill="${k === 'A' ? ARAB : OSTATNI}" opacity="${k === 'A' ? 0.92 : 0.5}"/>`;
  }).join('');
  const texty = Object.entries(popisky).map(([k, misto]) => {
    const [text, px, py, o] = POPISKY[k];
    const [x, y] = P(...(misto === true ? [px, py] : misto).map((v) => v * 1000));
    const v = vel * (o.vel ?? 1);
    return [text].flat().map((t, i) => `<text x="${f(x)}" y="${f(y + i * v * 1.15)}" text-anchor="${o.kotva ?? 'middle'}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="${o.tucne ? 600 : 500}" font-size="${f(v)}" fill="${o.barva ?? '#8f9dc9'}"${o.kurziva ? ' font-style="italic"' : ''} letter-spacing="${f(v * (o.prolozeni ?? (o.stat ? 0.14 : 0)))}">${t}</text>`).join('');
  }).join('');
  fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${podkres}${kolecka}<g paint-order="stroke" stroke="${POZADI}" stroke-width="${f(vel * 0.22)}" stroke-linejoin="round">${texty}</g></svg>`);
}
console.log('motiv hotový,', OBCE.length, 'obcí,', CS ? 'česky' : 'anglicky');
