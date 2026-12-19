const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));
const STRANA = 'vpravo';
module.exports = kresba(__dirname, { strana: STRANA, kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/michelle-obama.png', kresbaRovna: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/rovny-orez-v2/michelle-obama-v2.png', // bez pramene přes rameno (12. 12. 2026)
  barva: 'oceanska',
  skvrny: { posunA: [-0.15, 0] }, // tyrkysové tečky co nejvíc doleva, míň do vlasů (Kateřina 12. 12. 2026)
  zeme: 'USA',
  // Michelle se dívá zleva doprava → zrcadlí se jen poloha: kresba vlevo, štítek, jméno a logo vpravo (Kateřina 13. 12. 2026,
  // stejně jako Dolly Parton); kresba se nepřetáčí. Vrstvy na plátně 1620 px, tahy vpravo bez ořezu.
  zrcadlo: true,
  f22Vrstvy: { sitotisk: 'michelle-obama-siroky', portret: 'michelle-obama-siroky', sirka: 1620 },
  // homepage: pravý horní roh patří štítku rubriky → jméno níž, kresba vlevo a menší; Instagram a story: hlava uprostřed
  // homepage: stejné měřítko jako ostatní profily (a 1, Kateřina 13. 12. 2026: „strašně malý hlavy“), hlava zrcadlově
  // tam, kde ji mají profily s textem vpravo (střed hlavy x ≈ 609); jméno ve stejné výšce jako u ostatních (výchozí y 130)
  f22Hlava: { x: 640, temeno: 285 }, // temeno až ke jménu jako u ostatních (Kateřina 17. 12. 2026)
  f22Celek: { instagram: { a: 0.9, x: -328, y: 45, mlha: 150 }, story: { a: 1.2, x: -618, y: 290 } },
  uprava: { og: { S: 600, x: 520, y: 10 }, instagram: { S: 1000, x: 380, y: 380 }, story: { S: 1000, x: 40, y: 480 } }, // bílé tričko nesmí ležet pod logem
});
