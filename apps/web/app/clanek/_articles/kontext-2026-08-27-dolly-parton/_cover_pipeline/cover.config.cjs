// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/dolly-parton.png (transparentní PNG 1254×1254, dodala Kateřina 5. 12. 2026; mimo git).
// Kresba je jen hlava bez ramen, proto je zvětšená přes okraj karty (uprava) – Kateřina 5. 12. 2026: „zvětšit, nevyužitý
// potenciál“, text smí zasahovat do vlasů (jako na původním fotocoveru). x = odsazení od pravého okraje (text vpravo).
// Dolly Parton není v řadě profil-*, ale patří do archivu Profily – cover i hero hlavička jako u ostatních profilů.
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vpravo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/dolly-parton.png',
  barva: 'vinova',
  zeme: 'USA',
  uprava: {
    homepage: { S: 1250, x: 480, y: -30 },
    og: { S: 760, x: 500, y: -70 },
    square: { S: 950, x: 260, y: 130 },
    instagram: { S: 1100, x: 150, y: 120 },
    story: { S: 1020, x: 90, y: 490 },
  },
});
