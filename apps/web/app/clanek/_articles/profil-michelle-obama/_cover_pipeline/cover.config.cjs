const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));
const STRANA = 'vpravo';
module.exports = kresba(__dirname, { strana: STRANA, kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/michelle-obama.png', kresbaRovna: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/rovny-orez/michelle-obama-v2.png', // bez pramene přes rameno (12. 12. 2026)
  barva: 'oceanska', zeme: 'USA',
  uprava: { og: { S: 600, x: 520, y: 10 }, instagram: { S: 1000, x: 380, y: 380 }, story: { S: 1000, x: 40, y: 480 } }, // bílé tričko nesmí ležet pod logem
});
