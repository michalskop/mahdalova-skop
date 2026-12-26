// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8): 1 tip → 2 tři analýzy (graf 1 z článku)
// → 3 tečky J.L. Partners (motiv coveru) → 4 kdo zůstal doma (Prolific) → 5 skupiny (graf 2 z článku)
// → 6 Texas → 7 metoda → 8 výzva → poděkování (přidá generátor).
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
// Čísla grafů z ../_data_pipeline/grafy.json (generuje grafy.py), Texas z texas_hlasy.py – stejná jako v článku.
const fs = require('fs');
const path = require('path');
const cover = require('./cover.config.cjs');

const W = 1080, H = 1350;
const svg = (obsah) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${obsah}</svg>`;
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '_data_pipeline', 'grafy.json'), 'utf8'));
// brandDeepRed.6, brandRoyalBlue.4, brandNavy.1, background.2, brandOrange.1, brandRoyalBlue.7
const R = '#a03250', D = '#697fe6', DOMA = '#d2d8e9', TEXT = '#f8f6f0', POPIS = '#ffe0c7', DRAHA = '#383d82';
const T = (x, y, s, opt = '') => `<text x="${x}" y="${y}" font-family="IBM Plex Sans, Arial, sans-serif" ${opt}>${s}</text>`;
const pct = (a, b) => (a === b ? `${a} %` : `${a}–${b} %`);
const kroužek = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${DOMA}" stroke-width="3.5" stroke-dasharray="6 4"/>`;

// --- graf 1: kolik ze sta Trumpových voličů volilo demokraty / zůstalo doma, tři analýzy ---
function grafAnalyzy() {
  const x0 = 70, x1 = 860, MAX = 40, X = (p) => x0 + p / MAX * (x1 - x0);
  let s = '', y = 545;
  for (const a of DATA.analyzy) {
    s += T(x0, y, a.nazev, `font-size="34" font-weight="700" fill="${TEXT}"`) + T(x0 + 14 + a.nazev.length * 19, y, a.pozn, `font-size="24" fill="${POPIS}"`);
    for (const [k, barva, popis] of [['d', D, 'volili demokraty'], ['doma', DOMA, 'zůstali doma']]) {
      y += 44;
      const [lo, hi] = a[k];
      s += T(x0, y + 4, popis, `font-size="24" fill="${POPIS}"`);
      const by = y + 16;
      s += `<rect x="${x0}" y="${by}" width="${x1 - x0}" height="28" rx="4" fill="${DRAHA}" opacity=".45"/>`;
      if (hi !== lo) s += `<rect x="${x0}" y="${by}" width="${X(hi) - x0}" height="30" rx="4" fill="${barva}" opacity=".4"/>`;
      s += `<rect x="${x0}" y="${by}" width="${X(lo) - x0}" height="30" rx="4" fill="${barva}"/>`;
      s += T(X(hi) + 14, by + 25, pct(lo, hi), `font-size="30" font-weight="700" fill="${TEXT}"`);
      y += 30;
    }
    y += 62;
  }
  return svg(s);
}

// --- tečky: 35 doma, 8 demokraté, 52 republikáni (J.L. Partners), jako motiv coveru ---
function grafTecky() {
  const G = [[35, 'zůstalo doma', 'doma', DOMA], [8, 'volilo demokraty', D, '#899aeb'], [52, 'volilo republikány', R, '#e87c91']];
  const sl = 13, s0 = 54, x0 = 300, r = 19;
  let s = '', y = 560;
  for (const [n, slova, typ, cis] of G) {
    const radky = Math.ceil(n / sl), vy = Math.max(radky, 1.9) * s0;
    s += T(270, y + vy / 2 + 8, n, `font-family="IBM Plex Serif" font-size="72" font-weight="700" fill="${cis}" text-anchor="end"`);
    s += T(270, y + vy / 2 + 42, slova, `font-size="24" font-weight="600" fill="${TEXT}" text-anchor="end"`);
    const dy = y + (vy - radky * s0) / 2;
    for (let i = 0; i < n; i++) {
      const cx = x0 + (i % sl) * s0 + s0 / 2, cy = dy + Math.floor(i / sl) * s0 + s0 / 2;
      s += typ === 'doma' ? kroužek(cx, cy, r - 2) : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${typ}"/>`;
    }
    y += vy + 46;
  }
  return svg(s);
}

// --- graf 2: jak volili Trumpovi voliči podle skupin (J.L. Partners) ---
function grafSkupiny() {
  const vyber = ['Všichni Trumpovi voliči', '18–29 let', '65 a více let', 's vysokoškolským diplomem', 'bez diplomu', 'města', 'venkov'];
  const radky = DATA.skupiny_jlp.filter(([n]) => vyber.includes(n));
  const x0 = 70, x1 = 1010, X = (p) => p / 100 * (x1 - x0);
  let s = `<circle cx="84" cy="508" r="13" fill="${R}"/>` + T(106, 517, 'republikáni', `font-size="25" fill="${TEXT}"`)
    + `<circle cx="292" cy="508" r="13" fill="${D}"/>` + T(314, 517, 'demokraté', `font-size="25" fill="${TEXT}"`)
    + kroužek(486, 508, 12) + T(508, 517, 'zůstali doma', `font-size="25" fill="${TEXT}"`);
  let y = 590;
  for (const [n, r, d, doma] of radky) {
    s += T(x0, y, n, `font-size="28" font-weight="${n.startsWith('Všichni') ? 700 : 500}" fill="${TEXT}"`);
    let x = x0;
    const by = y + 14;
    for (const [v, c, t] of [[r, R, TEXT], [d, D, TEXT], [doma, DOMA, '#101432']]) {
      s += `<rect x="${x}" y="${by}" width="${X(v)}" height="40" fill="${c}"/>`;
      if (v >= 5) s += T(x + X(v) / 2, by + 29, `${v} %`, `font-size="24" font-weight="700" fill="${t}" text-anchor="middle"`);
      x += X(v);
    }
    s += `<rect x="${x}" y="${by}" width="${x1 - x}" height="40" fill="${DRAHA}" opacity=".45"/>`;
    y += 94 + (n.startsWith('Všichni') ? 10 : 0);
  }
  return svg(s);
}

const JLP = 'Zdroj: J.L. Partners, průzkum ve volební den (486 Trumpových voličů z roku 2024)';

module.exports = {
  vystup: path.join(__dirname, '..', 'social', 'carousel'),
  cover,
  obsahOd: 470,
  slidy: [
    {
      cover: { ...cover, titulek: 'Kolik ze sta<br>Trumpových voličů<br>letos přešlo<br>k demokratům?', pod: 'A kolik jich zůstalo doma? Tipněte si.<br>Odpověď najdete na dalších slidech.', format: { instagram: { t: 76, sub: 34 } } },
      svg: svg(Array.from({ length: 100 }, (_, i) => kroužek(261 + (i % 10) * 62, 740 + Math.floor(i / 10) * 50, 17)).join('').replaceAll(DOMA, '#6267a3')),
    },
    {
      titulek: 'K demokratům přešlo 4 až 8,<br>doma zůstalo 24 až 35',
      pod: 'Ze 100 lidí, kteří v roce 2024 volili Trumpa,<br>podle tří nezávislých analýz',
      velikost: 54,
      svg: grafAnalyzy(),
      zdroj: 'Zdroj: J.L. Partners, Prolific, Lenny Bronner. Světlejší část pruhu = rozpětí odhadu',
    },
    {
      titulek: 'Na jednoho přeběhlíka<br>připadají čtyři,<br>kteří zůstali doma',
      pod: 'Jak letos volilo 100 Trumpových voličů z roku 2024',
      velikost: 58,
      svg: grafTecky(),
      zdroj: JLP,
    },
    {
      titulek: 'Doma zůstali hlavně ti,<br>kdo chodí jen na<br>prezidentské volby',
      obsahOd: 600,
      html: `<div class="cislo">64–71 %</div>
        <p class="popis">Trumpových voličů, kteří vynechali i volby v roce 2022, letos zůstalo doma</p>
        <div class="cislo" style="margin-top:.5em">11–22 %</div>
        <p class="popis">těch, kteří v roce 2022 volili</p>`,
      zdroj: 'Zdroj: Prolific, panel stejných lidí před volbami i po nich',
    },
    {
      titulek: 'Doma zůstali hlavně lidé<br>bez diplomu, přebíhali<br>mladí a lidé z měst',
      pod: 'Jak letos volili Trumpovi voliči z roku 2024',
      velikost: 56,
      svg: grafSkupiny(),
      zdroj: JLP,
    },
    {
      titulek: 'V&#160;Texasu prohrál<br>Abbott o&#160;712 tisíc hlasů',
      obsahOd: 500,
      html: `<div class="cislo">−1,85 mil.</div>
        <p class="popis">hlasů měl republikánský guvernér Greg Abbott oproti Trumpovi v roce 2024</p>
        <div class="cislo" style="margin-top:.35em">+418 tis.</div>
        <p class="popis">hlasů měla demokratka Gina Hinojosa oproti Kamale Harris</p>
        <p class="velke" style="margin-top:.8em">Kdo přešel a kdo zůstal doma, ze součtů nepoznáte. Podle modelu z okrsků tu převážilo přebíhání.</p>`,
      zdroj: 'Zdroj: osvědčení státu Texas 2024, konečné součty okresů 2026 (Newsweek), Lenny Bronner',
    },
    {
      titulek: 'Jak to počítáme',
      html: `<p class="velke">Srovnáváme tři analýzy s různou metodou: průzkum ve volební den, panel stejných lidí před volbami i po nich a model z výsledků okrsků.</p>
        <p class="velke">Žádné číslo zatím není ověřené proti seznamům voličů. Přesnější studie vyjdou v létě 2027.</p>`,
    },
    {
      titulek: 'Co myslíte?',
      html: `<p class="velke">Vrátí se Trumpovi voliči, kteří letos zůstali doma, k republikánům v roce 2028, kdy Trump kandidovat nemůže? Napište nám do komentářů.</p>
        <p class="velke" style="color:${POPIS}">Celý článek najdete na DataTimes.cz</p>`,
    },
  ],
};
