// Sada coverů – motiv kreslí motiv.cjs (mapa Evropy: kdo nosí dárky, barvy jako scrolly mapa v článku),
// pak node tools/cover-generator.cjs <tento soubor>. Titulek a podtitulek bere generátor z frontmatteru článku.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  logo: 'vlevo',
  kicker: { cervene: 'Kontext', dal: 'Vánoce v&nbsp;Evropě' },
  // vínová a tlumená zlatohnědá záře (na coveru jen červená a zlatá), background.2 a brandNavy.1 texty, brand.6 štítek
  barvy: { glowA: '#a81134', glowB: '#53361e', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  // web (cover-web.png = obrázek v kartách na webu): bez titulku, mapa přes celou plochu, andílek nad střední Evropou
  web: { celaPlocha: true },
  motiv: { typ: 'svg', opacityOg: 0.9, soubory: Object.fromEntries(['homepage', 'web', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
