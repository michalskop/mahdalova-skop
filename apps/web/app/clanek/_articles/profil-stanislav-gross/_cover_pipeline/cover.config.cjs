// Sada coverů – PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Řada Profily, kreslená karta (Kateřina 30. 11. 2026): cover = profilová karta s tužkovou kresbou na barvě osobnosti.
// Kompozice je společná v tools/profil-cover.cjs → kresba(). Jméno = coverTitulek, krátký příběh = coverPodtitulek
// (obojí ve frontmatteru, konfigurace texty neopakuje). Text tam, kam se kresba dívá; kresbu nikdy nezrcadlit.
// Kresba: Desktop/Mahdalova & Skop/Profily/kresby/stanislav-gross.png (transparentní PNG 627×627, mimo git).
const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));

const STRANA = 'vpravo'; // strana TEXTU: 'vlevo' (kresba vpravo – dívá se doleva nebo přímo) | 'vpravo' (kresba vlevo)

module.exports = kresba(__dirname, {
  strana: STRANA,
  kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/stanislav-gross.png',
  barva: 'oranzova',
  zeme: 'Česko',
  // vlastní barvy sítotisku (Kateřina 13. 12. 2026): vlevo nad hlavou zlatá #a47d03, vpravo oranžová #fda668,
  // jemná horní mřížka nugátová #a87d58 posunutá doprava a dolů
  f22Vrstvy: { sitotisk: 'stanislav-gross-barvy-siroky' },
});
