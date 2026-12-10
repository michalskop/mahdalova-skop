// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8): 1 tip → 2 reakce sálu (graf z článku)
// → 3 období 2017–2021 → 4 kluby: křesla × slova (graf z článku) → 5 menopauza → 6 metoda → 7 výzva → poděkování.
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
// Grafy se kreslí z data/*.json článku (stejná čísla jako v textu, generuje je _data_pipeline/04_grafy.py).
const fs = require('fs');
const path = require('path');
const cover = require('./cover.config.cjs');

const W = 1080, H = 1350;
const svg = (obsah) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${obsah}</svg>`;
const data = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', f), 'utf8')).data.values;
const ZENY = '#f76800', SVETLA = '#bcc4df', TEXT = '#f8f6f0', POPIS = '#ffe0c7', SEDA = '#6267a3';
const T = (x, y, s, opt = '') => `<text x="${x}" y="${y}" font-family="IBM Plex Sans, Arial, sans-serif" ${opt}>${s}</text>`;

// --- graf 1: poměr poslankyně / poslanci, logaritmická osa ---
function grafReakce() {
  const v = data('reakce-salu.json');
  const x0 = 470, x1 = 990, lmin = Math.log(0.3), lmax = Math.log(3);
  const X = (p) => x0 + (Math.log(p) - lmin) / (lmax - lmin) * (x1 - x0);
  const top = 560, krok = 105;
  let s = `<line x1="${X(1)}" y1="${top - 50}" x2="${X(1)}" y2="${top + krok * v.length - 40}" stroke="${SVETLA}" stroke-dasharray="6 6" stroke-width="2"/>`;
  s += T(X(1), top - 64, 'stejně často', `font-size="22" fill="${SVETLA}" text-anchor="middle"`);
  for (const p of [0.5, 2]) s += T(X(p), top + krok * v.length - 4, `${String(p).replace('.', ',')}×`, `font-size="22" fill="${SVETLA}" text-anchor="middle"`);
  v.forEach((r, i) => {
    const y = top + i * krok, c = r.vyznam.includes('průkazný') ? SEDA : ZENY;
    s += T(70, y + 9, r.kat.replace('Výkřiky a poznámky z lavic', 'Výkřiky z lavic').replace('Předsedající žádá o klid', 'Výzva ke klidu'), `font-size="30" font-weight="500" fill="${TEXT}"`);
    s += `<line x1="${X(r.lo)}" y1="${y}" x2="${X(r.hi)}" y2="${y}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<circle cx="${X(r.pomer)}" cy="${y}" r="15" fill="${c === SEDA ? SVETLA : ZENY}"/>`;
    s += T(X(r.pomer), y - 26, r.t, `font-size="26" font-weight="700" fill="${TEXT}" text-anchor="middle"`);
  });
  return svg(s);
}

// --- graf 2: kluby, podíl žen na mandátech × na slovech u pultu ---
function grafKluby() {
  const v = data('mandaty-a-slova.json');
  const kluby = [...new Set(v.map((r) => r.klub))];
  const x0 = 290, x1 = 980, X = (p) => x0 + p / 100 * (x1 - x0);
  const top = 660, krok = 60;
  let s = `<circle cx="80" cy="575" r="13" fill="${SVETLA}"/>` + T(104, 584, 'podíl žen na křeslech', `font-size="26" fill="${TEXT}"`)
    + `<circle cx="440" cy="575" r="13" fill="${ZENY}"/>` + T(464, 584, 'podíl poslankyň na slovech u pultu', `font-size="26" fill="${TEXT}"`);
  kluby.forEach((k, i) => {
    const y = top + i * krok + (k === 'Celá Sněmovna' ? 22 : 0);
    const m = v.find((r) => r.klub === k && r.co.includes('mandát')).pct, w = v.find((r) => r.klub === k && r.co.includes('slov')).pct;
    s += T(70, y + 10, k, `font-size="28" font-weight="${k === 'Celá Sněmovna' ? 700 : 500}" fill="${TEXT}"`);
    s += `<line x1="${X(m)}" y1="${y}" x2="${X(w)}" y2="${y}" stroke="${SEDA}" stroke-width="6"/>`;
    s += `<circle cx="${X(m)}" cy="${y}" r="13" fill="${SVETLA}"/><circle cx="${X(w)}" cy="${y}" r="13" fill="${ZENY}"/>`;
    const vlevo = w < m;
    s += T(X(w) + (vlevo ? -22 : 22), y + 9, `${Math.round(w)} %`, `font-size="24" font-weight="700" fill="${POPIS}" text-anchor="${vlevo ? 'end' : 'start'}"`);
  });
  return svg(s);
}

const ZDROJ = 'Zdroj: stenozáznamy a otevřená data PSP 2017–2026, výpočet DataTimes';

module.exports = {
  vystup: path.join(__dirname, '..', 'social', 'carousel'),
  cover,
  obsahOd: 470,
  slidy: [
    {
      cover: { ...cover, titulek: 'Co stenografky<br>ve Sněmovně zapisují<br>k projevům poslankyň<br>častěji než u poslanců?', pod: 'Výkřiky, hluk, nebo smích? Tipněte si.<br>Odpověď najdete na dalších slidech.', format: { instagram: { t: 64, sub: 34 } } },
    },
    {
      titulek: 'Hluk o&#160;41&#160;% častěji,<br>smích o&#160;polovinu méně',
      pod: 'Poměr k poslancům ze stejného klubu a období<br>(1 = stejně často). Čára = 95% interval,<br>šedě rozdíl není průkazný',
      velikost: 56,
      svg: grafReakce(),
      zdroj: ZDROJ,
    },
    {
      titulek: 'Nejhlučněji poslankyně<br>neposlouchal sál<br>v&#160;letech 2017–2021',
      obsahOd: 560,
      html: `<div class="cislo">1,8×</div>
        <p class="popis">častěji zapsaly stenografky hluk v sále k projevu poslankyně než k projevu srovnatelného poslance</p>
        <p class="velke" style="margin-top:1.2em">Předsedající tehdy u poslankyň dvakrát častěji žádali o klid. Od roku 2021 jsou poměry blízko jedné a rozdíl není průkazný.</p>`,
      zdroj: ZDROJ,
    },
    {
      titulek: 'V&#160;šesti z&#160;osmi klubů<br>mluví poslankyně méně,<br>než kolik mají křesel',
      pod: 'Sněmovna zvolená v roce 2025,<br>slova řečená u pultu do 4. 12. 2026',
      velikost: 54,
      svg: grafKluby(),
      zdroj: ZDROJ,
    },
    {
      titulek: '„Menopauza“<br>ve stenozáznamu není',
      html: `<div class="bod"><b>●</b><div>21. října před půlnocí žádá Michaela Šebelová (STAN) o přestávku. Stenozáznam zapsal jen „(Komentáře z pléna.)“.</div></div>
        <div class="bod"><b>●</b><div>Šebelová viní Miroslava Ševčíka (SPD), že zavolal, ať si vezme menopauzu. Ševčík se omluvit odmítá.</div></div>
        <div class="bod"><b>●</b><div>Mandátový a imunitní výbor má rozhodnout 26. ledna.</div></div>`,
      zdroj: 'Zdroj: stenozáznam 34. schůze PSP, ČTK',
    },
    {
      titulek: 'Jak to počítáme',
      html: `<p class="velke">Prošli jsme 42 975 projevů poslanců a poslankyň od listopadu 2017 a poznámky stenografek v závorkách: hluk, výkřiky, smích, potlesk.</p>
        <p class="velke">Každou poslankyni srovnáváme s poslanci ze stejného klubu a období s podobně dlouhým projevem. Stenografky nezapisují všechno, měříme zapsané reakce sálu.</p>`,
    },
    {
      titulek: 'Co s&#160;tím?',
      html: `<p class="velke">Měli by předsedající Sněmovny důsledněji zjednávat klid? Napište nám do komentářů.</p>
        <p class="velke" style="color:${POPIS}">Celý článek najdete na DataTimes.cz</p>`,
    },
  ],
};
