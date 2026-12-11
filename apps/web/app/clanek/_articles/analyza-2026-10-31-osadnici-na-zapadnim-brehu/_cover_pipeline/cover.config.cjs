// Sada coverů – python -I -X utf8 priprav_mapu.py <pse_admin1.geojson>, node motiv.cjs, pak
// node tools/cover-generator.cjs <tento soubor>. Titulek a podtitulek z frontmatteru (coverTitulek / coverPodtitulek).
// Motiv (motiv.cjs): Západní břeh, osady podle počtu obyvatel a outposty – karmínově ty založené od roku 2023.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Západní břeh' },
  // brand.4 nové outposty, brandNavy.5 starší, brandNavy.2 osady (stejně jako motiv.cjs)
  legenda: [['#ff1a4a', 'nelegální osady (outposty) od roku 2023'], ['#7889be', 'starší outposty'], ['#bcc4df', 'izraelská města a obce, nelegální podle<br>mezinárodního práva; plocha = počet obyvatel']],
  legendaPodTextem: true,
  // záře brand.9 × brandNavy.8, podtitulek brandNavy.1
  barvy: { glowA: '#8b0e2b', glowB: '#272a59', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  logo: 'vlevo',
  // OG přes celou šířku (bezpečný čtverec zrušen 11. 12. 2026): titulek na tři řádky
  pro: { og: { titulek: 'Nelegální osady na okupovaném<br>Západním břehu přibývají<br>nejrychleji za 30 let' } },
  format: { og: { t: 52 }, homepage: { t: 70 }, square: { t: 74 }, instagram: { t: 76 }, story: { t: 76 } }, // story: stejné zalomení titulku jako ostatní formáty
  // web náhled: mapa s okolím přes celou plochu (bez automatického zmenšení), legenda dole v řádku přes celou šířku
  web: { celaPlocha: true, legendaRadek: true, legendaXY: [40, 990], legendaSirka: 980, legendaPismo: 32, legenda: [['#ff1a4a', 'nová nelegální sídla od roku 2023'], ['#7889be', 'starší nelegální sídla'], ['#bcc4df', 'izraelská města a obce (podle mezinárodního práva také nelegální); plocha = počet obyvatel']] },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story', 'web'].map((k) => [k, soubor(k)])) },
};
