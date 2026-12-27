// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Grafy se kreslí z data/*.json článku.
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
const path = require('path');
const cover = require('./cover.config.cjs');
const { cara, pruhy, dvojice, legenda, hodnoty, svg } = require('../../../../../../../tools/carousel-grafy.cjs');
const data = (f) => hodnoty(__dirname, f);
const tip = (titulek, pod, t = 72) => ({ cover: { ...cover, legenda: null, titulek, pod, format: { instagram: { t, sub: 34 } } } });
const vyzva = (otazka) => ({ titulek: 'Jak to máte vy?', html: `<p class="velke">${otazka}</p><p class="velke" style="color:#ffe0c7">Celý článek najdete na DataTimes.cz</p>` });
const Z = 'Zdroj: ČSÚ, Česko od roku 1989 v číslech';
const r = (f) => data(f).map((x) => [x.rok, x.v]);

module.exports = { vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 470, slidy: [
  tip('Kolikrát méně lidí<br>umírá na infarkt<br>než v&#160;roce 1994?', 'Tipněte si. Odpověď najdete<br>na dalších slidech.'),
  { titulek: 'Skoro šestkrát', pod: 'Zemřelí na akutní infarkt myokardu za rok', velikost: 80, zdroj: Z,
    svg: svg(cara({ max: 15000, osa: [0, 5000, 10000], roky: [1994, 2010, 2024], rady: [{ data: r('infarkt.json'), barva: '#de1743', popisky: { 1994: { t: '14 834' }, 2024: { t: '2 575', dole: true } } }] })) },
  { titulek: 'Kojenecká úmrtnost<br>je čtvrtinová', pod: 'Děti zemřelé do jednoho roku na 1 000 živě narozených', zdroj: Z,
    svg: svg(cara({ max: 12, osa: [0, 4, 8], roky: [1989, 2000, 2010, 2025], rady: [{ data: r('kojenecka-umrtnost.json'), barva: '#f76800', popisky: { 1989: { t: '10,0', dole: true, dx: -16 }, 2025: { t: '2,5', dole: true } } }] })) },
  { titulek: 'Potratů je pětkrát méně', pod: 'Všechny potraty za rok včetně samovolných', velikost: 60, zdroj: Z,
    svg: svg(cara({ max: 130000, osa: [0, 50000, 100000], roky: [1989, 2000, 2010, 2023], rady: [{ data: r('potraty.json'), barva: '#1a9fbd', popisky: { 1989: { t: '126 507' }, 2023: { t: '24 940', dole: true } } }] })) },
  { titulek: 'Co se nezlepšilo', zdroj: Z, html: `<div class="cislo">1 561</div><p class="popis">sebevražd v roce 2024, o necelou třetinu víc než v roce 2019</p><p class="velke" style="margin-top:1.2em">Myslíte na sebevraždu? Linka první psychické pomoci 116&nbsp;123, pro děti a studenty Linka bezpečí 116&nbsp;111. Volání je zdarma.</p>` },
  { titulek: 'Jak to počítáme', html: `<p class="velke">Čísla jsou z publikace ČSÚ Česko od roku 1989 v číslech. U infarktu začínáme rokem 1994, kdy Česko přešlo na dnešní klasifikaci nemocí.</p><p class="velke">Jde o počty lidí neočištěné o stárnutí. Část poklesu může jít i na vrub změn v určování příčin smrti.</p>` },
  { ...vyzva('Co se podle vás za poslední desítky let zlepšilo nejvíc? Napište nám do komentářů.'), titulek: 'Co byste přidali?' },
] };
