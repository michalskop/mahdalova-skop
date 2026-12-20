// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, sítotisk F3.2 + portrét f5 (vrstvy: Desktop/Mahdalova & Skop/Profily/f22, mimo git).
// Kompozice je společná v tools/profil-cover.cjs. Texty bere z frontmatteru (coverTitulek, coverPodtitulek).
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vpravo'; // strana TEXTU – tam, kam se portrét dívá

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/andrew-mountbatten-windsor.png',
  barva: 'cokolada',
  zeme: 'Velká Británie',
  zrcadlo: true,
  f22Hlava: { x: 640, temeno: 285 },
});
