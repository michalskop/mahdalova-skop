// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, sada F3.2 + portrét f5 (tools/COVER-VIZUALNI-IDENTITA.md 10.2a). Jméno = coverTitulek, příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Kresbu nikdy nezrcadlit ani neupravovat.
// Kresba od Kateřiny 20. 12. 2026: Profily/f22/podklad/luiz-inacio-lula-da-silva-f5.png (mimo git), barvy sítotisku Profily/f22/nove-2026-12-20-b.json.
// Dívá se přímo.
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vlevo'; // strana TEXTU

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/f22/podklad/luiz-inacio-lula-da-silva-f5.png',
  f22: 'luiz-inacio-lula-da-silva',
  barva: 'smaragd',
  zeme: 'Brazílie',
  f22Hlava: { x: 750, temeno: 290 },
});
