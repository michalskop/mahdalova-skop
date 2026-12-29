// Cover set: python -I -X utf8 ../_data_pipeline/grafy.py, node motiv.cjs, then
// PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <this file>. Texts come from the frontmatter.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Klima' },
  legenda: [['#f76800', 'od roku 2011 bez sněhu na Štědrý den'], ['#f8f6f0', 'aspoň jednou se sněhem']],
  legendaPodTextem: true,
  logo: 'vlevo',
  og: 'siroky', ogScrim: false,
  web: { celaPlocha: true, legenda: [['#f76800', 'od roku 2011 ani jednou'], ['#f8f6f0', 'aspoň jednou']] },
  barvy: { glowA: '#34376a', glowB: '#023440', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  format: { homepage: { box: [180, 225, 1320, 1080], t: 80 }, square: { t: 72 }, instagram: { t: 76 }, story: { t: 84 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'web', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
