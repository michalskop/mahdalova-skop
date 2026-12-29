// Sada coverů – motiv kreslí motiv.cjs (noční Evropa v přechodu karmínová → modrá, zlatý otazník končí v Česku; Kateřina 27.–29. 12. 2026),
// pak node tools/cover-generator.cjs <tento soubor>. Titulek a podtitulek bere generátor z frontmatteru článku.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  logo: 'vlevo',
  kicker: { cervene: 'Kontext', dal: 'Vánoce v&nbsp;Evropě' },
  // tichá noční modř (brandNavy.8/9), zlatý štítek (brandYellow.6), texty background.1 a brandNavy.1
  barvy: { glowA: '#101432', glowB: '#101432', kick: '#ffcf02', sub: '#d2d8e9', stitek: '#de1743' },
  // web (cover-web.png = obrázek v kartách na webu): bez titulku, otazník nad Evropou přes celou plochu
  web: { celaPlocha: true },
  // OG bez ztmavujícího pruhu pod textem: text leží na tmavém moři a karmínová pevnina má zůstat sytá (29. 12. 2026)
  ogScrim: false,
  motiv: { typ: 'svg', soubory: Object.fromEntries(['homepage', 'web', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
