// Cover set: python -I -X utf8 ../_data_pipeline/grafy.py, node motiv.cjs, then
// PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <this file>. Texts come from the frontmatter.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Štědrý večer' },
  legenda: [['#ffcf02', 'letos 69&nbsp;minut'], ['#1a9fbd', 'v&nbsp;roce 2016 o&nbsp;33 víc']],
  legendaPodTextem: true,
  logo: 'vlevo',
  og: 'siroky', ogScrim: false,
  web: { celaPlocha: true },
  barvy: { glowA: '#044d5e', glowB: '#0b6a80', glowPosA: '100% 0%', kick: '#f8f6f0', sub: '#b8eff6', stitek: '#de1743' },
  format: { homepage: { box: [180, 250, 1320, 1080], t: 76 }, square: { t: 72 }, instagram: { t: 76 }, story: { t: 78 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'web', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
