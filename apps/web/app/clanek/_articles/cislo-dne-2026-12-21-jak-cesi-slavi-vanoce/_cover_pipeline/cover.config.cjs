// Cover set: python -I -X utf8 ../_data_pipeline/grafy.py, node motiv.cjs, then
// PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <this file>. Texts come from the frontmatter.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Číslo dne', dal: 'Vánoční zvyky' },
  legenda: [['#ffcf02', '20–29&nbsp;let: 66&nbsp;%'], ['#1a9fbd', '65&nbsp;a&nbsp;více let: 47&nbsp;%']],
  legendaPodTextem: true,
  logo: 'vlevo',
  og: 'siroky', ogScrim: false,
  web: { celaPlocha: true, legenda: [[null, 'Koledy doma:'], ['#ffcf02', '20–29&nbsp;let 66&nbsp;%'], ['#1a9fbd', '65+&nbsp;let 47&nbsp;%']] },
  barvy: { glowA: '#53361e', glowB: '#431320', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  format: { homepage: { box: [180, 225, 1320, 1080], t: 68 }, square: { t: 72 }, instagram: { t: 76 }, story: { t: 78 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'web', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
