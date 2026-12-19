// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/andrej-babis.png (transparentní PNG, mimo git; nová kresba 5. 12. 2026).
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vlevo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/andrej-babis.png',
  barva: 'modra',
  zeme: 'Česko',
  // Babiš se dívá zleva doprava → zrcadlí se jen poloha: kresba vlevo, štítek, jméno a logo vpravo (Kateřina 13. 12. 2026,
  // stejně jako Dolly Parton a Michelle Obama); kresba se nepřetáčí. Vrstvy na plátně 1620 px, tahy vpravo bez ořezu.
  zrcadlo: true,
  f22Vrstvy: { sitotisk: 'andrej-babis-siroky', portret: 'andrej-babis-siroky', sirka: 1620 },
  // homepage: stejné měřítko jako ostatní profily (a 1, Kateřina 13. 12. 2026: „strašně malý hlavy“), hlava zrcadlově
  // tam, kde ji mají profily s textem vpravo (střed hlavy x ≈ 609); jméno ve stejné výšce jako u ostatních (výchozí y 130)
  f22Hlava: { x: 640, temeno: 285 }, // temeno až ke jménu jako u ostatních (Kateřina 17. 12. 2026)
  f22Celek: { instagram: { a: 0.9, x: -328, y: 45, mlha: 150 }, story: { a: 1.2, x: -618, y: 290 } },
});
