// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/jan-fischer.png (transparentní PNG, mimo git; nová kresba 6. 12. 2026).
// Barva podle strany: nestraník (úřednická vláda) = zelená. Dívá se mírně doleva.
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vlevo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/jan-fischer.png',
  barva: 'zelena',
  zeme: 'Česko',
  // Kateřina 17. 12. 2026: jen vycentrovat, nezvětšovat
  f22Hlava: { x: 750, temeno: 290 },
  uprava: { story: { S: 920, x: 160, y: 620 } }, // story: světlé sako by leželo pod logem – kresba menší a víc vpravo
});
