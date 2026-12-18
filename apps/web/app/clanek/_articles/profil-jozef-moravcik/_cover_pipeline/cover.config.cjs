// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/jozef-moravcik.png (transparentní PNG 627×627, mimo git).
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vpravo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

// Ruční zalomení příběhu (Kateřina 1. 12. 2026): „O devět měsíců později“ samostatně, ať text netrčí k nosu kresby.
// Text je stejný jako coverPodtitulek ve frontmatteru, liší se jen <br>.
const POD = 'Pomohl sesadit Mečiara<br>a převzal po něm vládu.<br>O devět měsíců později<br>mu ji vracel zpátky';

module.exports = { pod: POD, ...kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/jozef-moravcik.png',
  barva: 'kralovska',
  zeme: 'Slovensko',
  // Kateřina 17. 12. 2026: níž a přiblížit, ramena a kravata na úrovni Fica a Dzurindy
  f22Hlava: { x: 800, temeno: 290 },
}) };
