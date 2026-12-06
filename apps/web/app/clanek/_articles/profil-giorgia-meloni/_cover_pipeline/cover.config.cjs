// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/giorgia-meloni.png (transparentní PNG, mimo git; nová kresba 6. 12. 2026).
// Barva: Bratři Itálie = modrá.
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vlevo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/giorgia-meloni.png',
  barva: 'modra2',
  zeme: 'Itálie',
  // bílá halenka by ležela pod logem: kresba menší a víc vpravo (og, instagram, story)
  uprava: { og: { S: 620, x: 480, y: 10 }, instagram: { S: 980, x: 300, y: 420 }, story: { S: 920, x: 160, y: 600 } },
});
