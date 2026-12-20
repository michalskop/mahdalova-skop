// Sada coverů – node motiv.cjs, pak node tools/cover-generator.cjs <tento soubor>.
// Titulek a podtitulek bere generátor z frontmatteru článku (coverTitulek, coverPodtitulek).
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Volební model', dal: 'USA 2026' },
  legenda: [['#697fe6', 'většina demokratů'], ['#d85a74', 'většina republikánů'], [null, '1 tečka = 50 simulací voleb']],
  barvy: { glowA: '#272a59', glowB: '#812840', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  rozlozeni: { homepage: [{ prvky: ['kicker', 'titulek', 'pod'], x: 180, y: 120, sirka: 760 }, { prvky: ['legenda', 'logo'], x: 180, y: 1078, dole: true }] },
  logoPodLegendou: true,
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
