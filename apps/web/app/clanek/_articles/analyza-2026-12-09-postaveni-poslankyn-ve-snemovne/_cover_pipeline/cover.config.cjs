// Sada coverů – node motiv.cjs, pak node tools/cover-generator.cjs <tento soubor>.
// Titulek a podtitulek z frontmatteru (coverTitulek / coverPodtitulek). Motiv: Sněmovna z teček (motiv.cjs).
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Sněmovna' },
  legenda: [[null, 'Sněmovna, 1 tečka = 1 křeslo'], ['#f76800', '66 poslankyň'], ['#0e839e', '134 poslanců']],
  legendaPodTextem: true,
  // záře brandNavy.8 vlevo nahoře × brandOrange.9 u motivu, podtitulek brandOrange.1
  barvy: { glowA: '#2f325c', glowB: '#663200', glowPosA: '0% 0%', glowPosB: '70% 100%', sub: '#ffe0c7', stitek: '#de1743' },
  logo: 'vlevo',
  // web: plynulá úhlopříčka – oranžová záře zleva zdola, modrá doprava nahoru (Kateřina 11. 12. 2026)
  // web: celý půlkruh z vlastní vrstvy (motiv-web.svg), legenda jen dvě položky velkým písmem – na kartě je obrázek malý (12. 12. 2026)
  web: { barvy: { glowA: '#2f325c', glowPosA: '100% 0%', glowB: '#663200', glowPosB: '0% 100%', glowDosah: 85 }, celaPlocha: true,
    legenda: [['#f76800', '66 poslankyň'], ['#0e839e', '134 poslanců']], legendaPismo: 60 },
  og: 'siroky', ogScrim: false,
  // logo nahoře vpravo vedle krátkého štítku: dole celou šíři zabírá půlkruh Sněmovny
  rozlozeni: {
    og: [{ prvky: ['kicker', 'titulek', 'pod'], x: 320, y: 48 }, { prvky: ['logo'], x: 880, y: 44, vpravo: true }],
    square: [{ prvky: ['kicker', 'titulek', 'pod', 'legenda'], x: 70, y: 76 }, { prvky: ['logo'], x: 1010, y: 70, vpravo: true }],
    instagram: [{ prvky: ['kicker', 'titulek', 'pod', 'legenda'], x: 70, y: 112 }, { prvky: ['logo'], x: 1010, y: 106, vpravo: true }],
    story: [{ prvky: ['kicker', 'titulek', 'pod', 'legenda'], x: 80, y: 262 }, { prvky: ['logo'], x: 1000, y: 256, vpravo: true }],
  },
  format: { og: { t: 44 }, homepage: { t: 62 }, square: { t: 76 }, instagram: { t: 76 }, story: { t: 76 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['web', 'homepage', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
