// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Přepracováno 26. 10. 2026 podle tools/COVER-VIZUALNI-IDENTITA.md (dávka 1 volby 2026); dřív fotka radnice.
// Motiv: čtyři řádky postav (tools/cover-tecky.cjs, piktogramy žena/muž), 1 postava = 5 % – oranžově ženy
// (genderová barva brandOrange.6), ztlumeně muži. Čím vyšší funkce, tím méně oranžových postav. Data/zeny_muzi.json.
const path = require('path');
const { vrstva, mrizka } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'cover-tecky.cjs'));
const data = require(path.join(__dirname, '..', 'data', 'zeny_muzi.json'));

const ORANZ = '#f76800'; // brandOrange.6 – ženy
const RING = '#8f9dc9'; // brandNavy.4
const KREM = '#f8f6f0';
const NAVY = '#101432';
const v = (panel, radek) => Math.round(data.panely[panel].skupiny[0].radky[radek].zeny); // panel 0 = obce, 1 = kraje; řádek 0 kandidátky, 1 zastupitelky, 2 v čele
const SLOUPCE = [['kandidátky', v(0, 0)], ['zastupitelky', v(0, 1)], ['starostky', v(0, 2)], ['hejtmanky', v(1, 2)]];

// řádky postav (Kateřina 26. 10.: piktogramy, gender rozlišený tvarem i barvou): 1 postava = 5 %, 20 postav na funkci,
// oranžové ženy zleva, ztlumení muži. Plocha [x0, y0, šířka, postav v řádku] – OG vpravo od textu, 2 řádky po 10.
const PLOCHA = { homepage: [520, 610, 860, 20], square: [70, 600, 940, 20], instagram: [70, 760, 940, 20], story: [80, 960, 920, 20], og: [780, 110, 340, 10] };

function radky(k) {
  const [x0, y0, w, vRadku] = PLOCHA[k];
  const krok = w / vRadku, fs = Math.max(13, krok * (vRadku === 10 ? 0.62 : 0.5)), radku = 20 / vRadku;
  return SLOUPCE.map(([popis, pct], j) => {
    const zen = Math.round(pct / 5);
    const y = y0 + j * (radku * krok + fs * 1.9);
    const text = `<text x="${x0}" y="${(y - fs * 0.45).toFixed(1)}" font-family="IBM Plex Sans, Arial, sans-serif" font-size="${fs.toFixed(1)}" font-weight="600" fill="${KREM}" stroke="${NAVY}" stroke-width="${(fs * 0.25).toFixed(1)}" paint-order="stroke">${popis} ${pct} %</text>`;
    return text + mrizka({ x: x0 + krok / 2, y: y + krok / 2, sloupcu: vRadku, n: 20, krok, styl: (i) => (i < zen ? { ikona: 'zena', fill: ORANZ } : { ikona: 'muz', ring: RING }) });
  }).join('');
}

module.exports = {
  vystup: path.join(__dirname, '..', 'social', 'covery'), // mimo git, na web z CDN; staré covery v images/ zůstávají kvůli už sdíleným odkazům
  kicker: { cervene: 'Analýza', dal: 'Ženy na radnicích' },
  // titulek: coverTitulek ve frontmatteru článku
  format: { homepage: { t: 78 }, og: { t: 56 }, square: { t: 80 }, instagram: { t: 92 }, story: { t: 92 } },
  pod: 'Mezi kandidáty tvoří třetinu.<br>Čím vyšší funkce, tím méně žen',
  legenda: [[ORANZ, 'ženy'], [`${RING};opacity:.45`, 'muži'], ['transparent', '1 postava = 5 %']],
  legendaPodTextem: true,
  logo: 'vlevo',
  ogScrim: false,
  // brandTeal.8 / brandAmethyst.8 záře (Kateřina 26. 10.), brandTeal.1 štítek coveru
  barvy: { glowA: '#044d5e', glowB: '#522a7a', kick: '#b8eff6', sub: '#d2d8e9', stitek: '#de1743' },
  motiv: { typ: 'svg', opacityOg: 1, svg: vrstva((k) => radky(k)) },
};
