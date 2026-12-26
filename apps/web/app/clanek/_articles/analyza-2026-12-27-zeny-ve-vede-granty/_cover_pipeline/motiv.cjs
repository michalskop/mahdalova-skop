// Motiv coveru „Kde se ženy ve vědě ztrácejí“: pět tečkových sloupců (5 × 10 teček, 1 tečka = 2 %),
// oranžově podíl žen v každém stupni vědecké dráhy, zbytek muži. Čísla z článku a ../_data_pipeline/vystup.txt:
// výzkumníci 28,2 % (Eurostat 2025), docenti 27,5 % a profesoři 16,2 % (SOÚ AV ČR 2026),
// návrhy EXPRO 2025 12,6 % (14 ze 111), granty EXPRO 2027 0 ze 16 (GA ČR).
// node motiv.cjs → motiv-<formát>.svg pro cover.config.cjs (motiv.typ 'svg')
const fs = require('fs');
const path = require('path');

const ZENY = '#f76800'; // brandOrange.6
const MUZI = '#0e839e'; // brandTeal.6 (na tmavém pozadí o odstín světlejší než .7 v grafech)
const TEXT = '#f8f6f0';
const STUPNE = [
  { nazev: ['Výzkumníci'], hodnota: 28.2, popis: '28 %' },
  { nazev: ['Docenti'], hodnota: 27.5, popis: '28 %' },
  { nazev: ['Profesoři'], hodnota: 16.2, popis: '16 %' },
  { nazev: ['Žádosti', 'EXPRO'], hodnota: 12.6, popis: '13 %' },
  { nazev: ['Granty', 'EXPRO 2027'], hodnota: 0, popis: '0 z 16' },
];
const SIRKA = 5, VYSKA = 10, MEZERA = 1.7;

// [W, H, box [x0, y0, x1, y1] pro sloupce včetně popisků, velikost písma popisků]
const FORMATY = {
  homepage: [1500, 1200, [640, 560, 1410, 1150], 32],
  og: [1200, 630, [640, 70, 1160, 600], 21],
  square: [1080, 1080, [90, 610, 990, 960], 26],
  instagram: [1080, 1350, [90, 600, 990, 1230], 30],
  story: [1080, 1920, [70, 880, 1010, 1500], 36],
  web: [1500, 1200, [160, 120, 1340, 1000], 44],
};

const f = (v) => v.toFixed(1);
for (const [klic, [W, H, [x0, y0, x1, y1], fs0]] of Object.entries(FORMATY)) {
  const pitches = STUPNE.length * SIRKA + (STUPNE.length - 1) * MEZERA;
  const popisek = fs0 * 3.9; // až dva řádky názvu + hodnota
  const krok = Math.min((x1 - x0) / pitches, (y1 - y0 - popisek) / VYSKA);
  const r = krok * 0.38;
  const ox = x0 + (x1 - x0 - pitches * krok) / 2;
  const dno = y0 + VYSKA * krok + ((y1 - y0 - popisek) - VYSKA * krok) / 2;
  const misto = (SIRKA + MEZERA) * krok;
  const fsz = Math.min(fs0, misto / (10 * 0.56));
  let s = '';
  STUPNE.forEach((st, i) => {
    const cx0 = ox + i * (SIRKA + MEZERA) * krok;
    const zen = Math.round(st.hodnota / 2);
    for (let k = 0; k < SIRKA * VYSKA; k++) {
      const x = cx0 + (k % SIRKA) * krok + krok / 2;
      const y = dno - Math.floor(k / SIRKA) * krok - krok / 2;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${k < zen ? ZENY : MUZI}"/>`;
    }
    const lx = cx0 + (SIRKA * krok) / 2;
    let y = dno + fsz * 1.35;
    s += `<text x="${f(lx)}" y="${f(y)}" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="700" font-size="${f(fsz * 1.1)}" fill="${ZENY}">${st.popis}</text>`;
    for (const radek of st.nazev) {
      y += fsz * 1.2;
      s += `<text x="${f(lx)}" y="${f(y)}" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="600" font-size="${f(fsz)}" fill="${TEXT}">${radek}</text>`;
    }
  });
  fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
console.log('motiv:', STUPNE.map((s) => `${s.nazev.join(' ')} ${Math.round(s.hodnota / 2)}/50`).join(', '));
