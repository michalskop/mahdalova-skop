// Sada coverů – node motiv.cjs (Trumpovi voliči z roku 2024: kolik ze sta zůstalo doma, volilo demokraty,
// volilo republikány; J.L. Partners), pak node tools/cover-generator.cjs <tento soubor>.
// Bez legendy a bez podtitulku: skupiny teček mají přímý popisek v motivu (Kateřina 25. 12. 2026).
// Titulek bere generátor z frontmatteru článku (coverTitulek).
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Volby v&nbsp;USA' },
  // brandRoyalBlue.8 / brandDeepRed.7 záře, background.2 a brandNavy.1 texty, brand.6 štítek (jako cover 4. 11.)
  barvy: { glowA: '#272a59', glowB: '#812840', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  format: { homepage: { t: 86 }, story: { t: 88 } },
  bezLegendyNaWebu: true,
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story', 'web'].map((k) => [k, soubor(k)])) },
};
