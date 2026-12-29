// Cover set: python -I -X utf8 ../_data_pipeline/grafy.py, node motiv.cjs, then
// PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <this file>. Texts come from the frontmatter.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Kontext', dal: 'Česko' },
  legenda: [['#de1743', 'zemřelí na infarkt v&nbsp;roce 2024'], ['#6267a3', 'o&nbsp;tolik víc v&nbsp;roce 1994'], [null, '1&nbsp;srdce = 100&nbsp;lidí']],
  legendaPodTextem: true,
  logo: 'vlevo',
  og: 'siroky', ogScrim: false,
  web: { celaPlocha: true, legenda: [['#de1743', 'zemřelí v&nbsp;roce 2024'], ['#6267a3', 'o&nbsp;tolik víc v&nbsp;roce 1994'], [null, '1&nbsp;srdce = 100&nbsp;lidí']] },
  barvy: { glowA: '#431320', glowB: '#34376a', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  format: { homepage: { box: [180, 225, 1320, 1080], t: 80 }, square: { t: 72 }, instagram: { t: 76 }, story: { t: 88 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'web', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
