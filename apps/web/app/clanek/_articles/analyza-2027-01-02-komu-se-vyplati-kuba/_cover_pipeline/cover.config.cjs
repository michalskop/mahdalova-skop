// Sada coverů: node tools/cover-generator.cjs <tento soubor>. Text je ve frontmatteru (coverTitulek).
const path = require('path');
const { svg } = require('./motiv.cjs');
const vysoky = { titulek: 'Trump tlačil Kubu,<br>aby své podniky<br>prodala soukromým<br>firmám.<br>Pak ji bombardoval' };
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Kuba' },
  barvy: { glowA: '#272a59', glowB: '#044d5e', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  logo: 'vlevo', og: 'siroky', ogScrim: false,
  rozlozeni: { og: [{ prvky: ['kicker', 'titulek'], x: 70, y: 48 }, { prvky: ['logo'], x: 70, y: 584, dole: true }] },
  format: { homepage: { t: 70 }, og: { t: 48 }, square: { t: 76 }, instagram: { t: 88 }, story: { t: 92 } },
  pro: { homepage: vysoky, instagram: vysoky, story: vysoky },
  motiv: { typ: 'svg', opacityOg: 1, svg },
};
