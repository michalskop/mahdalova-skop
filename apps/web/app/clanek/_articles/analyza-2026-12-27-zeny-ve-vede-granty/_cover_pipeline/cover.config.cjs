// Sada coverů – node motiv.cjs, pak node tools/cover-generator.cjs <tento soubor>.
// Titulek a podtitulek z frontmatteru (coverTitulek / coverPodtitulek).
// Motiv (motiv.cjs): pět tečkových sloupců, jak ženy ubývají od výzkumnic po granty EXPRO 2027 (0 z 16).
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Ženy ve vědě' },
  legenda: [[null, 'Podíl ve vědě, 1 tečka = 2 %'], ['#f76800', 'ženy'], ['#0e839e', 'muži']],
  legendaPodTextem: true,
  // záře brandNavy.8 × brandOrange.9 u motivu, podtitulek brandOrange.1 (jako poslankyně, sesterské téma)
  barvy: { glowA: '#2f325c', glowB: '#663200', glowPosA: '0% 0%', glowPosB: '85% 100%', sub: '#ffe0c7', stitek: '#de1743' },
  logo: 'vlevo',
  web: { barvy: { glowA: '#2f325c', glowPosA: '100% 0%', glowB: '#663200', glowPosB: '0% 100%', glowDosah: 85 }, celaPlocha: true,
    legenda: [['#f76800', 'ženy'], ['#0e839e', 'muži']], legendaPismo: 60 },
  og: 'siroky', ogScrim: false,
  rozlozeni: {
    og: [{ prvky: ['kicker', 'titulek', 'pod', 'legenda'], x: 70, y: 48 }, { prvky: ['logo'], x: 70, y: 584, dole: true }],
  },
  format: { og: { t: 44 }, homepage: { t: 66 }, square: { t: 60 }, instagram: { t: 74 }, story: { t: 80 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['web', 'homepage', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
