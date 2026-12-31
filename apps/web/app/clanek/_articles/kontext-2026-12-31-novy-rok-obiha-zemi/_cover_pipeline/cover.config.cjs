// Sada coverů – node motiv.cjs, pak node tools/cover-generator.cjs <tento soubor>. Titulek je ve frontmatteru (coverTitulek).
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  ogScrim: false,
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Kontext', dal: 'Nový rok' },
  logo: 'vlevo',
  format: { homepage: { t: 74 } },
  web: { legenda: [['#ffcf02', 'už je rok 2027'], ['#6267a3', 'ještě je rok 2026']] },
  barvy: { glowA: '#272a59', glowB: '#272a59', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story', 'web'].map((k) => [k, soubor(k)])) },
};
