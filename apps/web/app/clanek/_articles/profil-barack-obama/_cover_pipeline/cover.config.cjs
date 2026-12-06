const path = require('path');
const { kresba } = require(path.join(__dirname, '..', '..', '..', '..', '..', '..', '..', 'tools', 'profil-cover.cjs'));
const STRANA = 'vpravo';
module.exports = kresba(__dirname, { strana: STRANA, kresba: 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/kresby/barack-obama.png', barva: 'kralovska', zeme: 'USA',
  uprava: { story: { S: 1000, x: 40, y: 480 } }, // světlá košile nesmí ležet pod logem
});
