// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8): 1 tip → 2 řešitelé EXPRO po letech
// → 3 návrhy × podpořené → 4 výzkumnice v EU → 5 jesle v EU → 6 dánská studie → 7 metoda → 8 výzva (+ poděkování samo).
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
// Grafy se kreslí z data/*.json článku (stejná čísla jako v textu, generuje je _data_pipeline/grafy.py).
const fs = require('fs');
const path = require('path');
const cover = require('./cover.config.cjs');

const W = 1080, H = 1350;
const svg = (obsah) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${obsah}</svg>`;
const data = (f) => {
  const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', f), 'utf8'));
  let out = null;
  const hledej = (o) => { if (out) return; if (Array.isArray(o)) o.forEach(hledej); else if (o && typeof o === 'object') { if (Array.isArray(o.values) && typeof o.values[0] === 'object') out = o.values; else Object.values(o).forEach(hledej); } };
  hledej(d); return out;
};
const ZENY = '#f76800', MUZI = '#0e839e', TEXT = '#f8f6f0', POPIS = '#ffe0c7', SEDA = '#6267a3', KARMIN = '#de1743', NAVY1 = '#bcc4df';
const T = (x, y, s, opt = '') => `<text x="${x}" y="${y}" font-family="IBM Plex Sans, Arial, sans-serif" ${opt}>${s}</text>`;
const cz = (v) => String(v).replace('.', ',');

// --- graf: řešitelé EXPRO podle roku zahájení (skládané sloupce) ---
function grafResitele() {
  const v = data('expro-resitele.json');
  const roky = [...new Set(v.map((r) => r.rok))];
  const dno = 1150, vyska = 560, max = 35, sir = 110, krok = 155, x0 = 85;
  let s = `<rect x="640" y="600" width="26" height="26" rx="13" fill="${ZENY}"/>` + T(676, 622, 'ženy', `font-size="28" fill="${TEXT}"`)
    + `<rect x="790" y="600" width="26" height="26" rx="13" fill="${MUZI}"/>` + T(826, 622, 'muži', `font-size="28" fill="${TEXT}"`);
  roky.forEach((rok, i) => {
    const z = v.find((r) => r.rok === rok && r.pohlavi === 'ženy').n, m = v.find((r) => r.rok === rok && r.pohlavi === 'muži').n;
    const x = x0 + i * krok, hz = z / max * vyska, hm = m / max * vyska;
    s += `<rect x="${x}" y="${dno - hz}" width="${sir}" height="${hz}" fill="${ZENY}"/>`;
    s += `<rect x="${x}" y="${dno - hz - hm}" width="${sir}" height="${hm}" fill="${MUZI}"/>`;
    s += T(x + sir / 2, dno - hz - hm - 18, `${z} z ${z + m}`, `font-size="30" font-weight="700" fill="${z ? ZENY : POPIS}" text-anchor="middle"`);
    s += T(x + sir / 2, dno + 42, rok, `font-size="28" fill="${TEXT}" text-anchor="middle"`);
  });
  return svg(s);
}

// --- graf: podíl žen mezi podanými návrhy a podpořenými projekty ---
function grafNavrhy() {
  const v = data('zeny-navrhy-vs-podpora.json');
  const souteze = [...new Set(v.map((r) => r.soutez))];
  const x0 = 70, x1 = 900, X = (p) => x0 + p / 40 * (x1 - x0);
  let s = `<rect x="70" y="545" width="26" height="26" rx="13" fill="${NAVY1}"/>` + T(106, 567, 'podané návrhy', `font-size="28" fill="${TEXT}"`)
    + `<rect x="330" y="545" width="26" height="26" rx="13" fill="${ZENY}"/>` + T(366, 567, 'podpořené projekty', `font-size="28" fill="${TEXT}"`);
  souteze.forEach((k, i) => {
    const y = 660 + i * 150;
    s += T(x0, y, k, `font-size="30" font-weight="600" fill="${TEXT}"`);
    ['podané návrhy', 'podpořené projekty'].forEach((rada, j) => {
      const r = v.find((q) => q.soutez === k && q.rada === rada);
      const yy = y + 18 + j * 46;
      s += `<rect x="${x0}" y="${yy}" width="${Math.max(X(r.v) - x0, 4)}" height="36" fill="${j ? ZENY : NAVY1}"/>`;
      s += T(Math.max(X(r.v), x0 + 4) + 14, yy + 28, r.t, `font-size="26" font-weight="700" fill="${j ? POPIS : TEXT}"`);
    });
  });
  return svg(s);
}

// --- graf: vodorovné pruhy pro země EU (Česko karmínově, průměr EU šedě) ---
function grafZeme(radky, max, top) {
  const x0 = 290, x1 = 930, X = (p) => x0 + p / max * (x1 - x0);
  const krok = Math.min(27.5, (1250 - top) / radky.length);
  let s = '';
  radky.forEach((r, i) => {
    const y = top + i * krok, cesko = r.zeme === 'Česko', prumer = r.zeme.startsWith('Průměr') || r.zeme === 'EU27';
    const barva = cesko ? KARMIN : prumer ? NAVY1 : MUZI;
    const vaha = cesko || prumer ? 700 : 400;
    s += T(x0 - 14, y + krok * 0.72, r.zeme, `font-size="${krok * 0.78}" font-weight="${vaha}" fill="${TEXT}" text-anchor="end"`);
    s += `<rect x="${x0}" y="${y + krok * 0.14}" width="${X(r.v) - x0}" height="${krok * 0.72}" fill="${barva}"/>`;
    s += T(X(r.v) + 8, y + krok * 0.72, cz(r.v.toFixed(1)) + ' %', `font-size="${krok * 0.7}" font-weight="${vaha}" fill="${cesko ? POPIS : TEXT}"`);
  });
  return svg(s);
}
const vyzkumnice = () => {
  const EU = ['Belgie','Bulharsko','Česko','Dánsko','Německo','Estonsko','Irsko','Řecko','Španělsko','Francie','Chorvatsko','Itálie','Kypr','Lotyšsko','Litva','Lucembursko','Maďarsko','Malta','Nizozemsko','Rakousko','Polsko','Portugalsko','Rumunsko','Slovinsko','Slovensko','Finsko','Švédsko'];
  const v = data('vyzkumnice-celkem.json').filter((r) => r.v != null && EU.includes(r.zeme)).sort((a, b) => a.v - b.v);
  return grafZeme(v, 55, 500);
};
const jesle = () => grafZeme(data('jesle-do-3-let.json'), 70, 500);

module.exports = {
  vystup: path.join(__dirname, '..', 'social', 'carousel'),
  cover,
  obsahOd: 470,
  slidy: [
    {
      cover: { ...cover, titulek: 'Kolik ze 113 elitních<br>grantů EXPRO od roku<br>2019 vedou ženy?', pod: 'Tipněte si. Odpověď najdete<br>na dalším slidu.', format: { instagram: { t: 64, sub: 34 } } },
    },
    {
      titulek: 'Ženy vedou 7&#160;ze&#160;113<br>projektů EXPRO',
      pod: 'Řešitelé podpořených projektů podle roku zahájení.<br>Letos i v minulé soutěži nezískala grant žádná žena',
      velikost: 56,
      svg: grafResitele(),
      zdroj: 'Zdroj: GA ČR, seznamy projektů EXPRO, výpočet DataTimes',
    },
    {
      titulek: 'Do EXPRO se hlásí<br>zhruba osmina žen',
      pod: 'Podíl žen mezi podanými návrhy a podpořenými projekty',
      velikost: 56,
      svg: grafNavrhy(),
      zdroj: 'Zdroj: výroční zprávy GA ČR, monitorovací zpráva SOÚ AV ČR',
    },
    {
      titulek: 'Česko má nejmenší podíl<br>výzkumnic v&#160;EU',
      pod: 'Ženy mezi výzkumníky a výzkumnicemi, poslední dostupný rok',
      velikost: 54,
      svg: vyzkumnice(),
      zdroj: 'Zdroj: Eurostat (rd_p_femres), 2023–2025',
    },
    {
      titulek: 'Do jeslí a školek chodí<br>8&#160;% českých dětí do 3 let',
      pod: 'Děti do tří let ve formální péči, 2025.<br>Méně má jen Slovensko',
      velikost: 54,
      svg: jesle(),
      zdroj: 'Zdroj: Eurostat (ilc_caindformal), 2025',
    },
    {
      titulek: 'Po narození dítěte<br>odchází z&#160;vědy<br>každá třetí matka',
      obsahOd: 600,
      html: `<div class="bod"><b>●</b><div>Dánská studie sledovala všechny, kdo v Dánsku nastoupili na doktorát.</div></div>
        <div class="bod"><b>●</b><div>Do narození prvního dítěte vypadají kariéry žen a mužů podobně. Po porodu odejde z akademie každá třetí matka.</div></div>
        <div class="bod"><b>●</b><div>Matkám trvale klesne počet publikací i šance na stálé místo, otcům ne.</div></div>`,
      zdroj: 'Zdroj: Cairo a kol., CEP Discussion Paper 2160, LSE, 2026 (pracovní verze)',
    },
    {
      titulek: 'Jak jsme to počítali',
      html: `<p class="velke">Řešitele projektů EXPRO jsme převzali ze seznamů GA ČR, pohlaví podle jména a profilu na webu instituce. Podíl žen mezi navrhovateli je z výročních zpráv GA ČR.</p>
        <p class="velke">Když se přihlásí málo žen, málo jich také uspěje. Proto se ptáme, proč je žadatelek málo: na velký grant se hlásí ten, kdo má za sebou desítku let ve výzkumu.</p>`,
    },
    {
      titulek: 'Co by pomohlo?',
      html: `<p class="velke">Co by podle vás pomohlo, aby ve vědě zůstávalo víc žen a hlásily se o velké granty? Napište nám do komentářů.</p>
        <p class="velke" style="color:${POPIS}">Celý článek najdete na DataTimes.cz</p>`,
    },
  ],
};
