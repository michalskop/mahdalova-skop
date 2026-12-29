// Sada coverů – node motiv.cjs, pak node tools/cover-generator.cjs <tento soubor>. Texty jsou ve frontmatteru.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  ogScrim: false, // Kuba leží na levém okraji glóbu, ztmavení by ji schovalo
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Donald Trump' },
  barvy: { glowA: '#8b0e2b', glowB: '#272a59', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  pro: Object.fromEntries(['square', 'instagram', 'story'].map((k) => [k, { titulek: 'Trump<br>sliboval mír.<br>Místo toho<br>zaútočil už<br>na osm zemí' }])),
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story', 'web'].map((k) => [k, soubor(k)])) },
};
