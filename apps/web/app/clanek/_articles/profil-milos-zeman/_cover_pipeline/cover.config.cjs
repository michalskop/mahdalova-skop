// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/milos-zeman.png (transparentní PNG, mimo git; nová kresba 5. 12. 2026).
// Barva podle strany: ČSSD (premiér 1998–2002) = oranžová, odstín rezavá (Gross, Špidla, Sobotka, Paroubek mají jiné).
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vlevo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/milos-zeman.png',
  barva: 'rezava',
  zeme: 'Česko',
  // Kateřina 17. 12. 2026: vycentrovat, rameno vlevo neuříznout
  f22Hlava: { x: 750, temeno: 285 },
});
