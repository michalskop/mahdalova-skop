// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/michael-jackson-v4.png (transparentní PNG, mimo git; skica 6. 12. 2026, šachovnice odstraněna a tóny zesvětlené jako u ostatních kreseb, spodek pod kravatou prodloužený (skript michael-jackson-odsach.py u kreseb)).
// Barva: zpěvák bez strany = lososová (ve světové řadě jediná).
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vlevo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/michael-jackson-v4.png',
  barva: 'losos',
  zeme: 'USA',
  // Kateřina 17. 12. 2026: přiblížit a posunout, temeno až ke jménu
  f22Hlava: { x: 720, temeno: 285 },
  uprava: { story: { S: 1000, x: 40, y: 660 }, homepage: { S: 1000, x: 580, y: 260 } }, // story: hlava níž pod podtitulek; homepage: vlasy mimo roh štítku rubriky
});
