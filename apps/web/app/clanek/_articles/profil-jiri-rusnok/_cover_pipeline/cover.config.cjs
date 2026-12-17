// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/jiri-rusnok.png (transparentní PNG, mimo git; nová kresba 6. 12. 2026).
// Barva podle strany: nestraník (úřednická vláda, guvernér ČNB) = smaragdová. Dívá se doprava.
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vpravo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/jiri-rusnok.png',
  barva: 'smaragd',
  zeme: 'Česko',
  // Kateřina 17. 12. 2026: hlava i tělo míří doprava → jméno vpravo, kresba se nepřetáčí
  zrcadlo: true,
  f22Hlava: { x: 640, temeno: 285 },
});
