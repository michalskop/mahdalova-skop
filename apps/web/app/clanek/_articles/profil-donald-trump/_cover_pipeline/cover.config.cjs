// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/donald-trump.png (transparentní PNG, mimo git; nová kresba 6. 12. 2026).
// Barva: republikáni = červená, odstín karmínová. Dívá se doprava.
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vpravo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/donald-trump.png',
  barva: 'karmin',
  zeme: 'USA',
  // Kateřina 17. 12. 2026: přiblížit obličej, temeno na místě, brada na úrovni Topolánka
  f22Hlava: { x: 860, temeno: 270 },
  // vlastní barvy sítotisku (Kateřina 13. 12. 2026): tahy za ním baby růžové #ffb3c0 místo modrých
  // nová podkladová kresba od Kateřiny (13. 12. 2026), napasovaná na polohu hlavy staré; sítotisk beze změny
  f22Vrstvy: { sitotisk: 'donald-trump-barvy-siroky', portret: 'donald-trump-nova' },
  uprava: { story: { S: 1000, x: 40, y: 660 }, instagram: { S: 1050, x: 160, y: 450 } }, // story: hlava níž, ať ji podtitulek nepřekrývá
});
