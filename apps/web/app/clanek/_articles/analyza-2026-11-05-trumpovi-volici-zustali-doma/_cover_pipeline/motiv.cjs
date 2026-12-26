// Motiv coveru: Trumpovi voliči z roku 2024 a jak letos volili do Sněmovny, jedna tečka = jeden ze sta
// (J.L. Partners, Sitting Out the Surf, 16. 11. 2026, n = 486; data v ../_data_pipeline/grafy.py).
// Tři skupiny s přímým popiskem (bez legendy, Kateřina 25. 12. 2026): prázdné kroužky = zůstali doma,
// modré = volili demokraty, vínové = volili republikány. Zbylých ~5 (jiná strana / bez hlasu do Sněmovny)
// se nekreslí a cover o nich nic netvrdí.
// Spuštění: node motiv.cjs → motiv-<formát>.svg; pak node tools/cover-generator.cjs cover.config.cjs
const fs = require('fs');
const path = require('path');
const POZ = require('./pozice.json');
// tečky brandNavy.1 (doma), brandRoyalBlue.4, brandDeepRed.6; čísla o stupeň světlejší (brandRoyalBlue.3, brandDeepRed.3); slova background.2
const SKUPINY = [
  { n: 35, slova: 'zůstalo doma', typ: 'doma', barva: '#d2d8e9', cislo: '#d2d8e9' },
  { n: 8, slova: 'volilo demokraty', typ: 'plna', barva: '#697fe6', cislo: '#899aeb' },
  { n: 52, slova: 'volilo republikány', typ: 'plna', barva: '#a03250', cislo: '#e87c91' },
];
const W = { homepage: [1500, 1200], og: [1200, 630], square: [1080, 1080], instagram: [1080, 1350], story: [1080, 1920], web: [1500, 1200] };
const LAB = 4.6; // šířka sloupce popisků v roztečích teček
const MEZERA = 0.9; // mezera mezi skupinami v roztečích

function rozvrh(sl) {
  let rows = 0;
  for (const g of SKUPINY) rows += Math.max(Math.ceil(g.n / sl), 1.9);
  return { w: LAB + sl, h: rows + MEZERA * (SKUPINY.length - 1) };
}

for (const [k, [x0, y0, x1, y1]] of Object.entries(POZ)) {
  // počet sloupců tak, aby tečky vyšly co největší
  let best = null;
  for (let sl = 8; sl <= 20; sl++) {
    const r = rozvrh(sl), s = Math.min((x1 - x0) / r.w, (y1 - y0) / r.h);
    if (!best || s > best.s) best = { sl, s, ...r };
  }
  const { sl, s } = best;
  const ox = x0, oy = y0 + ((y1 - y0) - best.h * s) / 2;
  const rad = s * 0.37;
  let g = '', y = oy;
  for (const sk of SKUPINY) {
    const radky = Math.ceil(sk.n / sl), vyska = Math.max(radky, 1.9);
    // popisek: velké číslo (Plex Serif Bold) a pod ním slova (Plex Sans), zarovnané vpravo k tečkám
    const lx = ox + (LAB - 0.35) * s, cy = y + vyska * s / 2;
    g += `<text x="${lx.toFixed(1)}" y="${(cy + s * 0.12).toFixed(1)}" text-anchor="end" font-family="IBM Plex Serif" font-weight="700" font-size="${(s * 1.25).toFixed(1)}" fill="${sk.cislo}">${sk.n}</text>`;
    g += `<text x="${lx.toFixed(1)}" y="${(cy + s * 0.68).toFixed(1)}" text-anchor="end" font-family="IBM Plex Sans" font-weight="600" font-size="${(s * 0.42).toFixed(1)}" fill="#f8f6f0">${sk.slova}</text>`;
    const dy = y + (vyska - radky) * s / 2;
    for (let i = 0; i < sk.n; i++) {
      const cx = ox + (LAB + (i % sl) + 0.5) * s, ccy = dy + (Math.floor(i / sl) + 0.5) * s;
      g += sk.typ === 'doma'
        ? `<circle cx="${cx.toFixed(1)}" cy="${ccy.toFixed(1)}" r="${(rad - s * 0.04).toFixed(1)}" fill="none" stroke="${sk.barva}" stroke-width="${(s * 0.08).toFixed(1)}" stroke-dasharray="${(s * 0.12).toFixed(1)} ${(s * 0.075).toFixed(1)}"/>`
        : `<circle cx="${cx.toFixed(1)}" cy="${ccy.toFixed(1)}" r="${rad.toFixed(1)}" fill="${sk.barva}"/>`;
    }
    y += (vyska + MEZERA) * s;
  }
  fs.writeFileSync(path.join(__dirname, `motiv-${k}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W[k][0]}" height="${W[k][1]}" viewBox="0 0 ${W[k][0]} ${W[k][1]}">${g}</svg>`);
  console.log(k, `${sl} sloupců, rozteč ${s.toFixed(1)} px, motiv ${(best.w * s).toFixed(0)}×${(best.h * s).toFixed(0)}`);
}
