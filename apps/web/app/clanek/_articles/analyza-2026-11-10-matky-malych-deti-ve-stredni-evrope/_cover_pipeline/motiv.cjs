// Cover key visual „Dvě střední Evropy“ (Kateřina, 9. 11. 2026): six dot columns, 1 dot = 1 % of mothers of children
// under three who actually work (OECD Family Database LMF1.2.F, 2021, ../_data_pipeline/vystup.txt, rounded).
// Left group CZ / SK / HU in crimson, right group PL / DE / AT in light navy, a wider gap between the two groups.
// node motiv.cjs → motiv-<format>.svg for cover.config.cjs (motiv.typ 'svg')
const fs = require('fs');
const path = require('path');

const DOMA = '#ff1a4a'; // brand.4 – CZ, SK, HU (same as cover.config.cjs legend)
const PRACE = '#d2d8e9'; // brandNavy.1 – PL, DE, AT
const TEXT = '#f8f6f0';
const ZEME = [
  { nazev: 'Česko', kod: 'CZ', n: 11, barva: DOMA },
  { nazev: 'Slovensko', kod: 'SK', n: 9, barva: DOMA },
  { nazev: 'Maďarsko', kod: 'HU', n: 16, barva: DOMA },
  { nazev: 'Polsko', kod: 'PL', n: 42, barva: PRACE },
  { nazev: 'Německo', kod: 'DE', n: 39, barva: PRACE },
  { nazev: 'Rakousko', kod: 'AT', n: 32, barva: PRACE },
];
const SLOUPEC = 3; // dots per row
const RADKU = Math.ceil(Math.max(...ZEME.map((z) => z.n)) / SLOUPEC);
const MEZERA = 1.4; // gap between columns, in dot pitches
const MEZERA_SKUPIN = 3.2; // gap between the two groups

// motif sits above the logo row in square/instagram (the logo must not touch the column labels)
// [width, height, box [x0, y0, x1, y1] for columns incl. labels, label font size, short labels (country codes)]
const FORMATY = {
  homepage: [1500, 1200, [620, 520, 1450, 1110], 30, false],
  og: [1200, 630, [600, 130, 1170, 596], 22, false],
  square: [1080, 1080, [70, 500, 1010, 920], 27, false],
  instagram: [1080, 1350, [70, 560, 1010, 1150], 27, false],
  story: [1080, 1920, [110, 880, 990, 1460], 32, false],
};

const f = (v) => v.toFixed(1);
for (const [klic, [W, H, [x0, y0, x1, y1], fs0, kody]] of Object.entries(FORMATY)) {
  const pitches = ZEME.length * SLOUPEC + (ZEME.length - 2) * MEZERA + MEZERA_SKUPIN;
  const popisek = fs0 * 2.7; // two label lines under each column
  const krok = Math.min((x1 - x0) / pitches, (y1 - y0 - popisek) / RADKU);
  const r = krok * 0.4;
  const sirka = pitches * krok;
  const ox = x0 + (x1 - x0 - sirka) / 2;
  const dno = y1 - popisek; // bottom of the dot area
  // label size: the longest label must fit into one column + gap
  const misto = (SLOUPEC + MEZERA) * krok;
  const nejdelsi = Math.max(...ZEME.map((z) => (kody ? z.kod : z.nazev).length));
  const fsz = Math.min(fs0, misto / (nejdelsi * 0.58));
  const fsp = Math.min(fs0, (misto * 0.85) / (4 * 0.6)); // "42 %" must not touch the neighbour column's value
  let s = '';
  let cx0 = ox;
  ZEME.forEach((z, i) => {
    for (let k = 0; k < z.n; k++) {
      const x = cx0 + (k % SLOUPEC) * krok + krok / 2;
      const y = dno - Math.floor(k / SLOUPEC) * krok - krok / 2;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${z.barva}"/>`;
    }
    const lx = cx0 + (SLOUPEC * krok) / 2;
    s += `<text x="${f(lx)}" y="${f(dno + fsz * 1.2)}" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="600" font-size="${f(fsz)}" fill="${TEXT}">${kody ? z.kod : z.nazev}</text>`;
    s += `<text x="${f(lx)}" y="${f(dno + fsz * 1.2 + fsp * 1.2)}" text-anchor="middle" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="700" font-size="${f(fsp)}" fill="${z.barva}">${z.n}${' '}%</text>`;
    cx0 += (SLOUPEC + (i === 2 ? MEZERA_SKUPIN : MEZERA)) * krok;
  });
  fs.writeFileSync(path.join(__dirname, `motiv-${klic}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`);
}
console.log('motiv hotový:', ZEME.map((z) => `${z.kod} ${z.n}`).join(', '));
