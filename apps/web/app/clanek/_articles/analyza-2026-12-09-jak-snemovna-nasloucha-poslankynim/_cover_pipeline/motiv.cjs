// Motiv coveru: Sněmovna z teček – 200 křesel v půlkruhu, 66 oranžových = poslankyně ke 9. 12. 2026
// (počet z _data_pipeline/vysledky.json, ženy brandOrange.6, muži brandTeal). Z řečnického pultu uprostřed
// se šíří vlny „hluku“ (tečkované oblouky). Rozmístění žen je ilustrativní (rozprostřené), ne zasedací pořádek.
// node motiv.cjs → motiv-<formát>.svg pro cover.config.cjs (motiv.typ 'svg')
const fs = require('fs');
const path = require('path');

const ZENY = 66, KRESLA = 200;
const ORANZ = '#f76800'; // brandOrange.6 – poslankyně
const MUZI = '#0e839e'; // brandTeal.6 – poslanci (na tmavém pozadí o odstín světlejší než .7 v grafech)
const VLNA = '#ff934d'; // brandOrange.4 – vlny hluku
const ZARE = '#663200'; // brandOrange.9

// střed pultu (cx, cy) a vnější poloměr R pro každý formát
const FORMATY = {
  homepage: { W: 1500, H: 1200, cx: 1060, cy: 1075, R: 455 },
  square: { W: 1080, H: 1080, cx: 600, cy: 1035, R: 430 },
  instagram: { W: 1080, H: 1350, cx: 560, cy: 1200, R: 470 },
  story: { W: 1080, H: 1920, cx: 540, cy: 1420, R: 500 },
  og: { W: 1200, H: 630, cx: 600, cy: 622, R: 285 },
  // web (5 : 4 bez titulku, 12. 12. 2026): celý půlkruh uprostřed, pod ním legenda a logo (homepage vrstva ho vpravo usekla)
  web: { W: 1500, H: 1200, cx: 750, cy: 900, R: 660 },
};

function sedadla(R) {
  // 8 řad od 0,45 R do R, počet křesel v řadě úměrný poloměru, celkem 200
  const rady = 8, r0 = 0.45 * R;
  const rr = Array.from({ length: rady }, (_, i) => r0 + (R - r0) * i / (rady - 1));
  const suma = rr.reduce((a, b) => a + b, 0);
  let n = rr.map((r) => Math.round(KRESLA * r / suma));
  n[rady - 1] += KRESLA - n.reduce((a, b) => a + b, 0);
  const body = [];
  rr.forEach((r, i) => { for (let j = 0; j < n[i]; j++) { const a = Math.PI * (1 - (j + 0.5) / n[i]); body.push({ r, a }); } });
  body.sort((p, q) => q.a - p.a || p.r - q.r); // zleva doprava jako sektory klubů
  return { body, krok: (R - r0) / (rady - 1) };
}

// deterministické rozprostření 66 žen mezi 200 křesel (Bresenham + pevný posun, ať to nepůsobí jako vzor)
function jeZena(i) { return Math.floor(((i * 37) % KRESLA) * ZENY / KRESLA) !== Math.floor((((i * 37) % KRESLA) + 1) * ZENY / KRESLA); }

const f1 = (v) => v.toFixed(1);
for (const [klic, F] of Object.entries(FORMATY)) {
  const { body, krok } = sedadla(F.R);
  const rt = krok * 0.36;
  let svg = `<defs><radialGradient id="z"><stop offset="0" stop-color="${ZARE}" stop-opacity=".55"/><stop offset="1" stop-color="${ZARE}" stop-opacity="0"/></radialGradient></defs>`;
  svg += `<circle cx="${F.cx}" cy="${F.cy}" r="${f1(F.R * 1.25)}" fill="url(#z)"/>`;
  // vlny hluku mezi pultem a první řadou
  for (const k of [0.16, 0.25, 0.34]) {
    svg += `<path d="M ${f1(F.cx - F.R * k)} ${F.cy} A ${f1(F.R * k)} ${f1(F.R * k)} 0 0 1 ${f1(F.cx + F.R * k)} ${F.cy}" fill="none" stroke="${VLNA}" stroke-width="${f1(rt * 0.55)}" stroke-dasharray="${f1(rt * 0.2)} ${f1(rt * 1.3)}" stroke-linecap="round" opacity="${f1(1.1 - k * 2)}"/>`;
  }
  svg += `<rect x="${f1(F.cx - rt * 1.6)}" y="${f1(F.cy - rt * 1.4)}" width="${f1(rt * 3.2)}" height="${f1(rt * 1.4)}" rx="${f1(rt * 0.3)}" fill="${ORANZ}"/>`;
  body.forEach((p, i) => {
    svg += `<circle cx="${f1(F.cx + p.r * Math.cos(p.a))}" cy="${f1(F.cy - p.r * Math.sin(p.a))}" r="${f1(rt)}" fill="${jeZena(i) ? ORANZ : MUZI}"/>`;
  });
  fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${F.W}" height="${F.H}" viewBox="0 0 ${F.W} ${F.H}">${svg}</svg>`);
}
console.log(`motiv: ${KRESLA} křesel, žen ${Array.from({ length: KRESLA }, (_, i) => jeZena(i)).filter(Boolean).length}`);
