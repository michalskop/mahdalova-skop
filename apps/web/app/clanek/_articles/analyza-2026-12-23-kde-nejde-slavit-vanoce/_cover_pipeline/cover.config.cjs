// Sada coverů – node motiv.cjs, pak node tools/cover-generator.cjs <tento soubor>. Texty jsou ve frontmatteru.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  ogScrim: false,
  logo: 'vlevo',
  web: { celaPlocha: true },
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Vánoce ve&nbsp;světě' },
  // stejná noční modř a zlatá jako u dalších vánočních článků
  barvy: { glowA: '#101432', glowB: '#101432', kick: '#ffcf02', sub: '#d2d8e9', stitek: '#de1743' },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story', 'web'].map((k) => [k, soubor(k)])) },
};
