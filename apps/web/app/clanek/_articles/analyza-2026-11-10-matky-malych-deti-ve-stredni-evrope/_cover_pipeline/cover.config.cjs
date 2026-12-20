// Sada coverů – python -I -X utf8 ../_data_pipeline/grafy.py, node motiv.cjs, pak
// node tools/cover-generator.cjs <tento soubor>. Titulek a podtitulek z frontmatteru (coverTitulek / coverPodtitulek).
// Motiv (motiv.cjs, „Dvě střední Evropy“, Kateřina 9. 11. 2026): šest tečkových sloupců, 1 tečka = 1 % matek dětí
// do tří let, které skutečně pracují; Česko, Slovensko, Maďarsko karmínově, Polsko, Německo, Rakousko světle.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Matky a práce', dal: 'Střední Evropa' },
  // barvy skupin vysvětlují popisky pod sloupci, legenda říká jen, co je tečka
  legenda: [[null, '1 tečka = 1 % matek s dítětem do 3 let,<br>které skutečně pracují']],
  legendaPodTextem: true,
  // záře brand.9 × brandNavy.8, podtitulek brandNavy.1
  barvy: { glowA: '#8b0e2b', glowB: '#272a59', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  logo: 'vlevo',
  og: 'siroky', ogScrim: false,
  rozlozeni: { og: [{ prvky: ['kicker', 'titulek', 'pod', 'legenda'], x: 70, y: 48 }, { prvky: ['logo'], x: 70, y: 584, dole: true }] }, // přes celou šířku (pravidlo z 11. 12. 2026)
  format: { og: { t: 50 }, homepage: { t: 80 }, story: { t: 92 } }, // homepage: titulek jinak sahá do rohu štítku rubriky
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
