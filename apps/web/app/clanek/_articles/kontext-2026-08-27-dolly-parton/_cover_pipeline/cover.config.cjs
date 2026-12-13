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
  barva: 'ruzova',
  // od 12. 12. 2026 jako ostatní: světlý papír, tečky The Nerve, kresba s rovným ořezem (rovny-orez/dolly-parton.png).
  // Kresba nemá ramena (jen vlasy po bradu), ořez v2 je níž – víc vlasů a náušnice; po ramena až s novou kresbou.
  skvrny: { posunA: [-0.28, 0.15] }, // růžové tečky do vlasů vlevo, ne přes obličej (hlava s velkými vlasy)
  zeme: 'USA',
  uprava: {
    // text vždy na čistém pozadí, bez podkladu (Kateřina 5. 12. 2026: „stejně jako Kneissl a ostatní“)
    homepage: { S: 860, x: 720, y: 210 }, // 5:4 karta jako ostatní profily, hlava víc vlevo
    og: { S: 580, x: 530, y: 20 }, // obličej celý ve středním čtverci 630 (WhatsApp)
    square: { S: 800, x: 340, y: 300 },
    instagram: { S: 920, x: 220, y: 330 },
    story: { S: 960, x: 120, y: 590 },
  },
});
