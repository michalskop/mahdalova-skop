// Sada coverů – data (obce-mapa.json, podkres.json) a motiv.cjs z českého článku
// analyza-2026-10-28-izraelske-volby-arabske-strany-rozhodnou; node motiv.cjs, pak
// node tools/cover-generator.cjs <tento soubor>. Titulek a podtitulek z frontmatteru (coverTitulek / coverPodtitulek).
// Motiv (motiv.cjs): bublinová mapa obcí, zeleně arabské obce – odtud přišla většina hlasů 19 arabských poslanců;
// pod ní moře, pobřeží a hranice zemí.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analysis', dal: 'Israel election' },
  logoText: 'DataTimes.org', // anglické weby
  legenda: [['#8dd265', 'Arab localities'], ['#8f9dc9', 'other localities'], ['transparent', 'circle area = number of voters']],
  legendaPodTextem: true,
  // mátová × královská modř (COVER-VIZUALNI-IDENTITA 7), záře ladí se zelenými arabskými obcemi; brandNavy.1 podtitulek
  barvy: { glowA: '#042319', glowB: '#272a59', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  logo: 'vlevo',
  format: { homepage: { t: 86 }, square: { t: 72 }, instagram: { t: 76 } },
  // karty na webu: jen mapa přes celou plochu, legenda vlevo v moři
  web: { celaPlocha: true, legendaRadek: false, legendaXY: [70, 330], legendaSirka: 520, legendaPismo: 50, legenda: [['#8dd265', 'Arab localities'], ['#8f9dc9', 'other localities'], ['transparent', 'area = number of voters']] },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story', 'web'].map((k) => [k, soubor(k)])) },
};
