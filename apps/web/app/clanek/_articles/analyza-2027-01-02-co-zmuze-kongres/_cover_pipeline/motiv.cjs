// Motiv coveru: Senát od 3. 1. 2027 jako půlkruh sta křesel. 56 demokratů a jejich spojenců (OPB 17. 12. 2026),
// 11 křesel chybí do 67 potřebných k přehlasování veta, zbytek (33) jsou ostatní republikáni.
const path = require('path');
const { parlament, vrstva } = require('../../../../../../../tools/cover-tecky.cjs');
const DEM = 56, TREBA = 67;
const BARVY = { dem: '#697fe6', chybi: '#ffcf02', rep: '#812840' }; // brandRoyalBlue.4, brandYellow.6, brandDeepRed.7
// [střed x, spodní hrana y, poloměr]
const PLOCHY = { homepage: [1035, 1080, 430], og: [905, 540, 285], square: [540, 905, 440], instagram: [540, 1130, 475], story: [540, 1400, 480], web: [750, 900, 640] };
const kresli = (_, [cx, cy, R], styl) => parlament({ cx, cy, R, n: 100, rad: 5,
  styl: styl ?? ((i) => ({ fill: i < DEM ? BARVY.dem : i < TREBA ? BARVY.chybi : BARVY.rep })) });
const W = { web: [1500, 1200] };
const svg = vrstva(kresli, PLOCHY);
svg.web = `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1200" viewBox="0 0 1500 1200">${kresli('web', PLOCHY.web)}</svg>`;
module.exports = { svg, kresli, BARVY, DEM, TREBA };
