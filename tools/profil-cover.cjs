// Společná kompozice coverů řady Profily (styl v3, Kateřina 30. 11. 2026): portrét co největší, text tam, kam se
// portrét dívá. Konfigurace profilu (apps/web/app/clanek/_articles/profil-*/_cover_pipeline/cover.config.cjs) jen
// popíše fotku a barvu a zvolí stranu textu:
//
//   const STRANA = 'vlevo'; // strana TEXTU: 'vlevo' (portrét vpravo – dívá se doleva nebo přímo) | 'vpravo'
//   module.exports = profil(__dirname, { strana: STRANA, fotka, pomer, hlava: { x, temeno, brada }, barva, … });
//
// hlava = poloha hlavy ve fotce v podílech: x = střed obličeje (nos) v podílu šířky, temeno a brada v podílu výšky.
// Z výšky hlavy (temeno → brada) se spočítá měřítko fotky ve všech formátech (HLAVA níže), temeno stojí vždy
// uvnitř plátna (hlava nikdy useknutá nahoře) a titulek zůstává nad obočím nebo vedle obličeje.
// Fotku nikdy nezrcadlíme (převrácený obličej je zkreslení) – při STRANA = 'vpravo' se zrcadlí rozložení.
//
// Titulek se bere z coverTitulek ve frontmatteru (konfigurace ho neopakuje) a zalamuje se sám do pevné šířky
// sloupce (rozlozeni.sirka + text-wrap: balance); velikost písma se odvodí z délky titulku. Nový nebo upravený
// coverTitulek proto stačí jen znovu vyrenderovat.
const fs = require('fs');
const path = require('path');
const { vrstva, podkres, ROZMERY } = require('./cover-tecky.cjs');
// motivy sítotisku a výšky hlav kreseb – sdílené s hlavičkou profilu na webu
const MOTIVY = require('../apps/web/components/specialy/profily/motivy.js');

const NAVY = '#101432';
// Barevná schémata řady (pozadí / akcent), COVERY-ZADANI-V2: navy má bílý titulek a jméno, karmínový štítek
const BARVY = {
  ametyst: ['#351040', '#ffcf02'], teal: ['#023440', '#ffcf02'], vinova: ['#431320', '#ffcf02'],
  cokolada: ['#24150b', '#f76800'], kralovska: ['#272a59', '#ffcf02'], smaragd: ['#042319', '#4fd6b4'],
  koralova: ['#7d1810', '#ffcf02'], navy: ['#101432', '#de1743'],
  // pestřejší střední odstíny (Kateřina 5. 12. 2026), stejné jako BARVY_PROFILU v kresby.ts
  losos: ['#c93020', '#fff7d9'],
  karmin: ['#a81134', '#ffcf02'],
  ruzova: ['#a03250', '#ffcf02'],
  purpur: ['#9f319e', '#fff7d9'],
  oranzova: ['#994800', '#fff7d9'],
  modra: ['#4a51ab', '#ffcf02'],
  tyrkys: ['#06677d', '#fff7d9'],
  zelena: ['#0b6b4e', '#fff7d9'],
  // stranické modré a oranžová (Kateřina 5. 12. 2026)
  modra2: ['#383d82', '#ffcf02'], navy2: ['#4c4f8e', '#ffcf02'], navy3: ['#2f325c', '#ffcf02'],
  oceanska: ['#044d5e', '#ffcf02'], cihlova: ['#a32318', '#fff7d9'],
  malinova: ['#812840', '#ffcf02'], rezava: ['#663200', '#ffc89f'], // Smer (Pellegrini), ČSSD (Zeman)
  oriskova: ['#8b6240', '#ffcf02'], levandulova: ['#6267a3', '#ffcf02'], // ČSSD (Špidla), ODS (Fiala)
};

// Portrét pro text vlevo (pro text vpravo se X zrcadlí): X = střed obličeje, temeno = y temene na plátně,
// vyska = výška hlavy temeno → brada v px, od = kde začíná fotka na straně textu (přechod do pozadí),
// shora = kde fotka nahoře začíná (homepage: roh štítku rubriky x ≥ 950, y ≤ 280 zůstane skoro prázdný),
// dolu = kde fotka dole končí (story: hrudník do ztracena nad logem), dolePrechod = délka spodního přechodu v px.
const PORTRET = {
  homepage: { X: 1085, temeno: 250, vyska: 600, od: 540, prechod: 300, shora: 185 },
  square: { X: 790, temeno: 300, vyska: 440, od: 380, prechod: 260 },
  instagram: { X: 740, temeno: 500, vyska: 480, od: 300, prechod: 260 },
  story: { X: 580, temeno: 770, vyska: 640, od: 0, prechod: 220, dolu: 1620, dolePrechod: 320 },
  og: { X: 860, temeno: 42, vyska: 300, od: 600, prechod: 180 },
};

// Textové bloky pro text vlevo a vpravo. Homepage vpravo začíná pod rohem štítku rubriky (x ≥ 950, y ≤ 280).
const TEXT = {
  vlevo: {
    homepage: { titulek: { x: 180, y: 120, sirka: 640 }, logo: [180, 1080], pod: [1320, 1080, true] },
    square: { titulek: { x: 70, y: 70, sirka: 560 }, logo: [70, 1010], pod: [1010, 1010, true] },
    instagram: { titulek: { x: 70, y: 110, sirka: 760 }, logo: [70, 1240], pod: [1010, 1240, true] },
    story: { titulek: { x: 80, y: 260, sirka: 820 }, logo: [80, 1570], pod: [1000, 1570, true] },
    og: { titulek: { x: 320, y: 48, sirka: 340 }, logo: [320, 584], pod: [880, 584, true] },
  },
  vpravo: {
    homepage: { titulek: { x: 720, y: 290, sirka: 600 }, logo: [1320, 1080, true], pod: [180, 1080] },
    square: { titulek: { x: 520, y: 70, sirka: 490 }, logo: [1010, 1010, true], pod: [70, 1010] },
    instagram: { titulek: { x: 250, y: 110, sirka: 760 }, logo: [1010, 1240, true], pod: [70, 1240] },
    story: { titulek: { x: 180, y: 260, sirka: 820 }, logo: [1000, 1570, true], pod: [80, 1570] },
    og: { titulek: { x: 560, y: 48, sirka: 320 }, logo: [880, 584, true], pod: [320, 584] },
  },
};

// Velikost titulku podle délky (znaky bez HTML); delší titulek = menší písmo, ale pořád výrazný
const VELIKOST = { homepage: [84, 58], square: [66, 46], instagram: [70, 48], story: [78, 54], og: [38, 26] };
const zmenseni = (n) => (n <= 40 ? 1 : n <= 55 ? 0.95 : n <= 70 ? 0.9 : 0.84);

function coverTitulek(slozka) {
  const soubor = ['index.md', 'index.mdx'].map((n) => path.join(slozka, '..', n)).find((p) => fs.existsSync(p));
  if (!soubor) return '';
  const m = fs.readFileSync(soubor, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = m ? require('js-yaml').load(m[1]) ?? {} : {};
  return String(fm.coverTitulek ?? fm.title ?? '');
}


// ---------------------------------------------------------------------------------------------------------------
// Sada F2.2 „Výrazný tah“ (Kateřina 13. 12. 2026): sítotisk a kompozici navrhla Kateřina v exportu DataTimes-F22-export.html
// (45 osobností, plátno 1500 × 1200, vrstvy sítotisk / portrét / jméno). Jméno z exportu (Roboto Slab) se nepoužívá –
// štítek, jméno a logo sází generátor v našem písmu. Portrét z exportu (zvětšený z 608 px) je nahrazený ostrou původní
// kresbou dosazenou na stejné místo (Profily/f22/portret/, skládá scratch skript sloz-f22.py podle registrace na buňky).
// Vrstvy leží v Profily/f22/{sitotisk,portret}/<slug>.png (mimo git), strana kresby v Profily/f22/people.json.
// Každý formát = celek 1500 × 1200 zmenšený a posunutý (a, x, y), text ve volném místě na straně, kam se dívá.
const F22_DIR = process.env.F22 ?? 'C:/Users/datov/Desktop/Mahdalova & Skop/Profily/f22';
// pro tvář vpravo (text vlevo); text vpravo = zrcadlo polohy celku (kresba sama se nikdy nezrcadlí)
// OG (Kateřina 13. 12. 2026: „škoda nevyužít prostor, roztáhni portrét“): celek zvětšený, kresba u pravého okraje, spodek přes okraj
const F22_OG_VLEVO = { a: 0.75, x: 387, y: -150 };
// homepage s kresbou vlevo: jméno vlevo nahoře by šlo přes vlasy → celek o 8 % menší, hlava níž (Kateřina 13. 12. 2026)
const F22_HP_VLEVO = { a: 0.92, x: 120, y: 96 }; // kresba vlevo v celku → posunout doprava, ať text vlevo nejde přes hlavu
const F22_CELEK = { homepage: { a: 1, x: 0, y: 0 }, og: { a: 0.75, x: 64, y: -150 }, square: { a: 0.72, x: 0, y: 216 },
  // Instagram 4:5 (Kateřina 13. 12. 2026: „zbytečně sesedlá, zasahuje pod logo“): kresba vycentrovaná, výš, spodek do ztracena
  // Instagram výš, ať jsou vidět hrudníky; mlha až pod rameny (13. 12. 2026). Story: brada nad lištou Instagramu, ramena přes okraj
  instagram: { a: 0.9, x: -328, y: 45, mlha: 150 }, story: { a: 1.2, x: -618, y: 290 } };
// Kateřina 13. 12. 2026: štítek „PROFIL“ a jméno vždy vlevo nahoře, jméno a příjmení na jednom řádku, logo vždy vlevo dole
// (story: logo pod jménem, spodek zakrývá rozhraní Instagramu)
const F22_TEXT = { homepage: { x: 180, y: 130, sirka: 1140, t: 88 }, og: { x: 70, y: 70, sirka: 520, t: 46 },
  square: { x: 70, y: 80, sirka: 940, t: 68 }, instagram: { x: 70, y: 120, sirka: 940, t: 76 }, story: { x: 80, y: 270, sirka: 920, t: 84 } };
const F22_LOGO = { homepage: [180, 1150], og: [70, 600], square: [70, 1040], instagram: [70, 1300] };
// bezpečné zóny jako u rovného ořezu (homepage text od x 180, pravý horní roh štítek rubriky)
const F22_ZONA = { homepage: [180, 120, 1320, 1160], square: [70, 70, 1010, 1050], instagram: [70, 110, 1010, 1300], og: [70, 48, 1130, 606] };
function kresbaF22(slozka, o, slug) {
  const lide = JSON.parse(fs.readFileSync(path.join(F22_DIR, 'people.json'), 'utf8'));
  const clovek = lide.find((p) => p.slug === slug);
  const strana = clovek?.side === 'left' ? 'vpravo' : 'vlevo'; // strana TEXTU podle kompozice F2.2
  const vpravo = strana === 'vpravo';
  // o.zrcadlo (Dolly Parton, Kateřina 13. 12. 2026): zrcadlí se jen POLOHA – kresba na druhou stranu formátu, štítek, jméno
  // a logo vpravo a zarovnané doprava. Kresba sama se nikdy nepřetáčí (kouká dál stejným směrem, teď k textu).
  const zrc = o.zrcadlo === true;
  const zx = (k, x) => (zrc ? ROZMERY[k][0] - x : x); // vodorovná poloha textu zrcadlově
  // o.f22Vrstvy = { sitotisk, portret, sirka }: jiné soubory vrstev v Profily/f22/<vrstva>/ (vlastní barvy sítotisku, širší plátno
  // bez ořezu tahů vpravo – Dolly Parton 13. 12. 2026); sirka = šířka plátna vrstev (výchozí 1500, výška vždy 1200, levý okraj stejný)
  const V = o.f22Vrstvy ?? {};
  const uri = (d, soubor) => `data:image/png;base64,${fs.readFileSync(path.join(F22_DIR, d, `${soubor ?? slug}.png`)).toString('base64')}`;
  const je = (d, n) => fs.existsSync(path.join(F22_DIR, d, `${n}.png`));
  // společné plátno 2100 × 1200 (původní rám 1500 začíná na x = 300): tahy, mřížky ani ramena se nikde neuseknou
  // (Kateřina 17. 12. 2026: „mají tu vlnovku jakoby odřízlou a to nechceme“); poloha ostatních profilů se tím nemění
  const siroke = je('sitotisk', `${slug}-f32-2100`) && je('portret', `${slug}-f5-2100`);
  const SIRKA = siroke ? 2100 : V.sirka ?? 1500, LEVO = siroke ? 300 : 0;
  // skutečné temeno a střed hlavy nových portrétů; používá je o.f22Hlava a zrcadlo (people.json má rozměry starých kreseb)
  const P = siroke ? JSON.parse(fs.readFileSync(path.join(F22_DIR, 'people-f5.json'), 'utf8'))[slug] : null;
  // sada F3.2 (Kateřina 13. 12. 2026) má přednost před V.sitotisk / V.portret: sitotisk/<slug>-f32[-<šířka>].png = vrstva
  // sítotisku z exportu DataTimes-F32.html beze změny, portret/<slug>-f5[-<šířka>].png = nový portrét se sjednoceným přiblížením
  // (hlava ≈ 420 px, jen přiblížení do ×1,18, temeno a střed hlavy na místě); skripty v Profily/f22/skripty (render32.cjs, f5.py)
  const suf = SIRKA === 1500 ? '' : `-${SIRKA}`;
  const sit = uri('sitotisk', je('sitotisk', `${slug}-f32${suf}`) ? `${slug}-f32${suf}` : V.sitotisk);
  const por = uri('portret', je('portret', `${slug}-f5${suf}`) ? `${slug}-f5${suf}` : V.portret);
  let jmeno = '';
  try { jmeno = (fs.readFileSync(path.join(slozka, '..', 'index.md'), 'utf8').match(/^coverTitulek:\s*"?([^"\n]*)/m) || [])[1] || ''; } catch { /* bez článku */ }
  const format = {}, rozlozeni = {};
  for (const k of Object.keys(ROZMERY)) {
    const [W] = ROZMERY[k];
    const T = { ...F22_TEXT[k], ...(o.f22Text?.[k] ?? {}) };
    format[k] = { t: T.t, sub: VELIKOST_KRESBA[k][1], ...(k === 'og' ? { kick: 15 } : { soubor: `cover-${k}.jpg` }), ...(F22_ZONA[k] ? { box: F22_ZONA[k] } : {}), ...(k === 'instagram' ? { logo: 54 } : {}), ...(o.format?.[k] ?? {}) }; // větší logo na Instagramu (Kateřina 13. 12. 2026)
    const blok = { x: zx(k, T.x), y: T.y, sirka: T.sirka, ...(zrc ? { vpravo: true } : {}) };
    if (k === 'story') { rozlozeni[k] = [{ prvky: ['kicker', 'titulek', 'logo'], ...blok }]; continue; }
    const [lx, ly] = F22_LOGO[k];
    rozlozeni[k] = [{ prvky: ['kicker', 'titulek'], ...blok }, { prvky: ['logo'], x: zx(k, lx), y: ly, dole: true, ...(zrc ? { vpravo: true } : {}) }];
  }
  const svg = vrstva((k) => {
    const [W] = ROZMERY[k];
    let C = { ...(vpravo && k === 'og' ? F22_OG_VLEVO : vpravo && k === 'homepage' ? F22_HP_VLEVO : F22_CELEK[k]) };
    // homepage a čtverec (Kateřina 13. 12. 2026: „proč není vycentrovaný, zvětši ho až ke jménu“): hlava na střed formátu,
    // celek zvětšený tak, aby temeno sahalo těsně pod jméno, kresba stojí na spodním okraji; portrét i sítotisk spolu
    const CIL = { homepage: 300, square: 230 };
    if (CIL[k] && clovek?.portret) {
      const [, top] = clovek.portret, H0 = ROZMERY[k][1];
      const a = Math.min(1.4, (H0 - CIL[k]) / (1200 - top));
      C = { a, x: W / 2 - clovek.hlava_x * a, y: H0 - 1200 * a, abs: true };
    }
    // o.f22Hlava = { x, temeno } v souřadnicích homepage 1500 × 1200: kam přijde střed hlavy a temeno (čtverec se odvodí)
    if (o.f22Hlava && P && CIL[k]) {
      const H0 = ROZMERY[k][1], t = k === 'homepage' ? o.f22Hlava.temeno : o.f22Hlava.temeno * CIL.square / CIL.homepage;
      const a = (H0 - t) / (1200 - P.temeno);
      C = { a, x: (o.f22Hlava.x * W) / 1500 - P.hlava_x * a, y: H0 - 1200 * a, abs: true, hotovo: true };
    }
    C = { ...C, ...(o.f22Celek?.[k] ?? {}) };
    // OG s kresbou vlevo: celek vpravo jako u ostatních, ať text vlevo nahoře nejde přes hlavu
    const w = 1500 * C.a, h = 1200 * C.a, x0 = C.abs ? C.x : vpravo && k !== 'og' ? W - w - C.x : C.x;
    // zrcadlo: hlava na zrcadlové místo formátu (W − poloha hlavy), obrázek se neotáčí
    const hx = P?.hlava_x ?? clovek?.hlava_x;
    const x = zrc && hx && !C.hotovo && !o.f22Celek?.[k] ? W - 2 * (x0 + hx * C.a) + x0 : x0;
    // homepage: pravý horní roh kryje štítek rubriky na kartách → sítotisk tam do ztracena
    // sítotisk se rozpustí pod štítkem a jménem (text vlevo nahoře) a na homepage v pravém horním rohu (štítek rubriky)
    const H0 = ROZMERY[k][1], T = { ...F22_TEXT[k], ...(o.f22Text?.[k] ?? {}) };
    const tw = Math.min(T.sirka, jmeno.length * T.t * 0.58) + 80, th = T.t * 1.9 + (k === 'story' ? T.t * 0.8 : 0);
    const roh = `<defs><filter id="f22b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${(T.t * 0.45).toFixed(0)}"/></filter>
      ${k === 'homepage' ? '<radialGradient id="f22r" gradientUnits="userSpaceOnUse" cx="1500" cy="0" r="620"><stop offset=".5" stop-color="#000"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' : ''}
      <mask id="f22m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H0}"><rect width="${W}" height="${H0}" fill="#fff"/>
      <rect x="${zrc ? (W - T.x + 40 - tw).toFixed(0) : T.x - 40}" y="${T.y - 30}" width="${tw.toFixed(0)}" height="${th.toFixed(0)}" rx="${T.t}" fill="#000" filter="url(#f22b)"/>
      ${k === 'homepage' ? `<circle cx="1500" cy="0" r="620" fill="url(#f22r)"/>` : ''}</mask></defs>`;
    // story: celek je výš než spodní okraj (brada nad lištou Instagramu) → spodek kresby i teček se rozpustí do papíru
    const dno = C.y + h, zv = dno < ROZMERY[k][1] - 2;
    const spodek = zv ? `<defs><linearGradient id="f22zg" gradientUnits="userSpaceOnUse" x1="0" y1="${(dno - (C.mlha ?? 280)).toFixed(1)}" x2="0" y2="${dno.toFixed(1)}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <mask id="f22z" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${ROZMERY[k][1]}"><rect width="${W}" height="${ROZMERY[k][1]}" fill="url(#f22zg)"/></mask></defs>` : '';
    const img = (href, m) => `<image href="${href}" x="${(x - LEVO * C.a).toFixed(1)}" y="${C.y.toFixed(1)}" width="${(w * SIRKA / 1500).toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none"${m ? ` mask="url(#${m})"` : ''}/>`;
    const sitImg = zv ? `<g mask="url(#f22z)">${img(sit, 'f22m')}</g>` : img(sit, 'f22m');
    return `${roh}${spodek}${sitImg}${img(por, zv ? 'f22z' : '')}`;
  });
  return {
    vystup: path.join(slozka, '..', 'images'),
    kicker: { cervene: 'Profil', dal: o.zeme }, // jednotné číslo (Kateřina 13. 12. 2026)
    logo: zrc ? 'vpravo' : 'vlevo', og: 'siroky', ogScrim: false, format, rozlozeni,
    kontrola: { prekryv: ['podtitulek', 'logo'], duvod: 'Profily F2.2 (Kateřina 13. 12. 2026): sítotisk navrhla Kateřina, logo smí přes okraj teček se světlým podkreslením' },
    barvy: { halo: PAPIR, glowA: PAPIR, glowB: PAPIR, glowC: PAPIR, kick: NAVY, kickCervena: '#de1743', stitek: '#de1743', titulek: NAVY, sub: NAVY },
    svetly: { pozadi: PAPIR, text: NAVY },
    motiv: { typ: 'svg', opacityOg: 1, svg },
  };
}
/**
 * @param {string} slozka __dirname konfigurace (_cover_pipeline)
 * @param {object} o
 *   strana 'vlevo' | 'vpravo' – strana TEXTU
 *   fotka, pomer (výška / šířka), hlava { x, temeno, brada } v podílech fotky
 *   barva klíč z BARVY nebo [pozadí, akcent]
 *   pod jméno a příjmení (jeden řádek)
 *   okno [x0, x1, y0, y1] viditelná část fotky v podílech (odřízne lidi a předměty okolo)
 *   vineta true | číslo (šířka elipsy v násobcích výšky hlavy, výchozí 1) – měkká elipsa kolem hlavy a ramen,
 *          schová světlé nebo neklidné pozadí fotky
 *   jadro bílé jádro elipsy (výchozí 0.62; menší = pozadí kolem hlavy mizí dřív, pro světlé zdi a listí)
 *   vrsek [cx, cy, rx, ry] v podílech fotky – elipsa kolem vlasů, která se ukáže i nad oknem (celé temeno)
 *   jas (výchozí 0.85), uprava { formát: { X, temeno, vyska, od, prechod } } – doladění portrétu jednoho formátu
 *   format { formát: { t, sub } } – ruční velikosti písma (jinak podle délky titulku)
 */
function profil(slozka, o) {
  const strana = o.strana === 'vpravo' ? 'vpravo' : 'vlevo';
  const [pozadi, akcent] = Array.isArray(o.barva) ? o.barva : BARVY[o.barva];
  const navy = pozadi === NAVY;
  const text = navy ? '#ffffff' : akcent;
  const delka = coverTitulek(slozka).replace(/<[^>]+>/g, '').length;
  const { x: fx, temeno: ft, brada: fb } = o.hlava;
  const okno = o.okno ?? [0, 1, 0, 1];

  const format = {}, rozlozeni = {};
  for (const k of Object.keys(ROZMERY)) {
    const [t, sub] = VELIKOST[k], z = zmenseni(delka);
    format[k] = { t: Math.round(t * z), sub, ...(k === 'og' ? { kick: 15 } : { soubor: `cover-${k}.jpg` }), ...(o.format?.[k] ?? {}) };
    const T = TEXT[strana][k];
    const blok = ([x, y, vpravo], prvky) => ({ prvky, x, y, dole: true, ...(vpravo ? { vpravo: true } : {}) });
    rozlozeni[k] = [{ prvky: ['kicker', 'titulek'], ...T.titulek }, blok(T.logo, ['logo']), blok(T.pod, ['pod'])];
  }

  const svg = vrstva((k) => {
    const [W, H] = ROZMERY[k];
    const p = { ...PORTRET[k], ...(o.uprava?.[k] ?? {}) };
    const X = strana === 'vpravo' ? W - p.X : p.X;
    // těsně oříznutá fotka (hlava skoro přes celou výšku) by dole skončila nad logem a pod obličejem by zela
    // díra: zvětší se, až fotka sahá ke spodnímu okraji (nejvýš o 35 %)
    const sirka0 = p.vyska / ((fb - ft) * o.pomer), spodek = Math.min(H, p.dolu ?? H) * 0.96;
    const zvetseni = Math.min(1.35, Math.max(1, (spodek - p.temeno) / ((okno[3] - ft) * sirka0 * o.pomer)));
    const sirka = sirka0 * zvetseni, vyska = sirka * o.pomer;
    const fl = X - fx * sirka, ftop = p.temeno - ft * vyska;
    // viditelná plocha = průnik okna fotky a strany portrétu (od kraje plátna po p.od na straně textu)
    const [sx0, sx1] = strana === 'vpravo' ? [0, W - p.od] : [p.od, W];
    const x0 = Math.max(sx0, fl + okno[0] * sirka), x1 = Math.min(sx1, fl + okno[1] * sirka);
    const y0 = Math.max(p.shora ?? 0, ftop + okno[2] * vyska), y1 = Math.min(p.dolu ?? H, ftop + okno[3] * vyska);
    const w = x1 - x0, h = y1 - y0;
    // přechody: strana textu dlouze, okraj fotky uvnitř plátna měkce, okraj plátna jen nepatrně
    const vnitrni = (px) => Math.min(0.4, px / w);
    const textova = Math.min(0.5, p.prechod / w);
    const levy = strana === 'vlevo' ? (x0 > p.od + 1 ? Math.max(textova, vnitrni(240)) : textova) : x0 > 1 ? vnitrni(240) : 0.02;
    const pravy = strana === 'vpravo' ? (x1 < W - p.od - 1 ? Math.max(textova, vnitrni(240)) : textova) : x1 < W - 1 ? vnitrni(240) : 0.02;
    const nahore = y0 > 1 ? Math.min(0.2, Math.min(90, Math.max(45, (p.temeno - y0) * 0.8)) / h) : 0.02;
    const dole = Math.min(0.4, (p.dolePrechod ?? (y1 < H - 1 ? 200 : 160)) / h);
    let foto = podkres(o.fotka, [x0, y0, w, h], { sytost: 0, jas: o.jas ?? 0.85, id: `pk${k}`, vlevo: levy, vpravo: pravy, nahore, dole, bod: { fx, fy: ft, X, Y: p.temeno, sirka, pomer: o.pomer } });
    // o.vrsek = [cx, cy, rx, ry] v podílech fotky: elipsa těsně kolem vlasů nad horním okrajem okna (okno odřízne
    // nápis nebo předmět za hlavou, temeno ale zůstane celé – Kneissl, Kateřina 30. 11.: „uříznutá hlava“)
    if (o.vrsek) {
      const [ex, ey, erx, ery] = o.vrsek, cx = fl + ex * sirka, cy = ftop + ey * vyska, rx = erx * sirka, ry = ery * vyska;
      const cela = podkres(o.fotka, [Math.max(sx0, cx - rx), Math.max(0, cy - ry), 2 * rx, 2 * ry], { sytost: 0, jas: o.jas ?? 0.85, id: `pv${k}`, vlevo: 0, vpravo: 0, nahore: 0, dole: 0, bod: { fx, fy: ft, X, Y: p.temeno, sirka, pomer: o.pomer } });
      foto += `<defs><radialGradient id="vr${k}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${rx}" gradientTransform="translate(${cx} ${cy}) scale(1 ${(ry / rx).toFixed(4)}) translate(${-cx} ${-cy})"><stop offset="0" stop-color="#fff"/><stop offset="0.86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="vrm${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="3000" height="3000"><rect width="3000" height="3000" fill="url(#vr${k})"/></mask></defs><g mask="url(#vrm${k})">${cela}</g>`;
    }
    if (!o.vineta) return foto;
    // elipsa kolem hlavy a ramen: temeno leží hluboko v bílé části, okraje mizí do pozadí
    const s = typeof o.vineta === 'number' ? o.vineta : 1;
    const hh = p.vyska * zvetseni, rx = s * hh, ry = 1.7 * hh, cx = X, cy = p.temeno + 1.0 * hh;
    return `<defs><radialGradient id="vg${k}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${rx}" gradientTransform="translate(${cx} ${cy}) scale(1 ${(ry / rx).toFixed(4)}) translate(${-cx} ${-cy})"><stop offset="0" stop-color="#fff"/><stop offset="${o.jadro ?? 0.62}" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="vm${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="3000" height="3000"><rect width="3000" height="3000" fill="url(#vg${k})"/></mask></defs><g mask="url(#vm${k})">${foto}</g>`;
  });

  return {
    vystup: path.join(slozka, '..', 'images'),
    kicker: { cervene: 'Profily' },
    pod: o.pod,
    logo: strana === 'vpravo' ? 'vpravo' : 'vlevo',
    og: 'siroky', ogScrim: false,
    format,
    rozlozeni,
    kontrola: { prekryv: ['titulek', 'podtitulek'], duvod: 'Profily v3 (Kateřina 30. 11.): portrét co největší, titulek a jméno smějí přes portrét (hrudník, vlasy, čelo), ne přes oči a obočí' },
    barvy: { halo: pozadi, glowA: pozadi, glowB: NAVY, glowC: pozadi, glowDosah: 120, glowPosA: '0% 0%', glowPosB: '100% 100%', glowPosC: '100% 0%', kick: navy ? akcent : akcent, kickCervena: akcent, stitek: akcent, titulek: text, sub: text },
    motiv: { typ: 'svg', opacityOg: 1, svg },
  };
}

// ── Kreslené karty (Kateřina 30. 11. 2026) ───────────────────────────────────────────────────────────────────────
// Cover = profilová karta: tužková kresba (transparentní PNG 1:1, bez masek a přechodů) na barvě osobnosti,
// štítek „PROFILY • ZEMĚ“, jméno (coverTitulek) Plex Serif, krátký příběh (coverPodtitulek) Plex Sans, logo.
// Text tam, kam se kresba dívá: strana 'vpravo' = kresba vlevo a text lícuje vpravo. Kresbu nikdy nezrcadlit.
// KRESBA[formát] pro text vlevo: S = strana čtverce kresby, x/y = levý horní roh (pro text vpravo x = W − x − S).
// Homepage (5:4 karta na webu a v přehledu řady) zůstává střídmá; čtverec, OG, 4:5 a story mají hlavu co největší, ramena
// smí odříznout spodní okraj (Kateřina 5. 12. 2026: „ať je potenciál využit“, vzor zvětšená Dolly Parton).
const KRESBA = {
  homepage: { S: 1060, x: 560, y: 170 },
  square: { S: 1000, x: 260, y: 230 },
  instagram: { S: 1050, x: 160, y: 380 },
  story: { S: 1000, x: 40, y: 570 },
  og: { S: 660, x: 440, y: 10 }, // celý obličej ve středním čtverci 630 (WhatsApp ořez x 285–915), text úzký sloupec vedle (5. 12. 2026)
};
const TEXT_KRESBA = {
  vlevo: {
    homepage: { blok: { x: 180, y: 300, sirka: 560 }, logo: [180, 1080] },
    square: { blok: { x: 70, y: 70, sirka: 520 }, logo: [70, 1010] },
    instagram: { blok: { x: 70, y: 110, sirka: 820 }, logo: [70, 1240] },
    story: { blok: { x: 80, y: 260, sirka: 880 }, logo: [80, 1570] },
    og: { blok: { x: 320, y: 70, sirka: 250 }, logo: [320, 584] },
  },
  // text vpravo lícuje vpravo (Kateřina 1. 12. 2026): x = PRAVÝ okraj bloku, štítek, jméno, příběh i logo zarovnané doprava
  vpravo: {
    homepage: { blok: { x: 1320, y: 300, sirka: 550, vpravo: true }, logo: [1320, 1080, true] },
    square: { blok: { x: 1010, y: 70, sirka: 460, vpravo: true }, logo: [1010, 1010, true] },
    instagram: { blok: { x: 1010, y: 110, sirka: 820, vpravo: true }, logo: [1010, 1240, true] },
    story: { blok: { x: 1000, y: 260, sirka: 880, vpravo: true }, logo: [1000, 1570, true] },
    og: { blok: { x: 880, y: 70, sirka: 250, vpravo: true }, logo: [880, 584, true] },
  },
};
const VELIKOST_KRESBA = { homepage: [92, 40], square: [70, 32], instagram: [80, 36], story: [92, 42], og: [40, 19] };
// Kde se kresba začne a přestane rozpouštět (podíl strany čtverce kresby od horního okraje).
const ZTRACENI = [0.64, 0.97];
// Story nahoře (Kateřina 7. 12. 2026): štítek, pod ním portrét přes celou šíři, pak jméno a příběh, dole logo.
const KRESBA_STORY = { S: 960, x: 60, y: 290 };
const TEXT_STORY = {
  vlevo: { kicker: { x: 80, y: 270, sirka: 920 }, blok: { x: 80, y: 1090, sirka: 920 }, logo: [80, 1570] },
  vpravo: { kicker: { x: 1000, y: 270, sirka: 920, vpravo: true }, blok: { x: 1000, y: 1090, sirka: 920, vpravo: true }, logo: [1000, 1570] },
};
const VELIKOST_STORY = [108, 42];

// ── Pop-art sítotisk na světlém papíře (Kateřina 10. 12. 2026, vzor covery Svobodná média z Canvy) ─────────────
// Rastrová pole teček (velikost teček roste k jednomu okraji pole, okraj se rozpadá jako ručně tištěný rastr) jen
// ve VOLNÝCH plochách formátu: za kresbou u okraje, vedle ramen, ve vysokých formátech z obou stran postavy;
// nikdy pod textem a v rohu štítku rubriky. Žádné čmáranice (Kateřina: „to vůbec nemá s tím offsetem nic společného“).
// Barvy jen z palety: barva osobnosti (pozadí ze schématu BARVY), její průsvitná verze, ink #101432 a pop akcent
// (akcent schématu; krémové akcenty nahradí brandYellow.6 #ffcf02, ať jsou na papíře vidět).
const PAPIR = '#f8f6f0'; // naše světlá (papír coverů a webu)
function nahoda(seed) { // mulberry32 – stejný profil = stejné tečky při každém renderu
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function seedZ(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
/** rastrové pole: elipsa w×h kolem (cx, cy), mřížka natočená o uhel, poloměr roste ve směru smer (rad) */
function pole({ cx, cy, w, h, krok, rMin, rMax, uhel = 0.5, smer = Math.PI / 2, barva, rnd, vypadek = 0.1, opacity = 1, nasobit = false, orez = null }) {
  const radial = smer === 'radial';
  const out = [], cu = Math.cos(uhel), su = Math.sin(uhel), cs = radial ? 0 : Math.cos(smer), ss = radial ? 0 : Math.sin(smer);
  const R = Math.max(w, h);
  for (let i = -R; i <= R; i += krok) for (let j = -R; j <= R; j += krok) {
    const u = i * cu - j * su, v = i * su + j * cu; // natočená mřížka
    const e = (u / (w / 2)) ** 2 + (v / (h / 2)) ** 2;
    if (e > 1) continue;
    const t = radial ? Math.min(1, Math.sqrt(e) + (rnd() - 0.5) * 0.1) : Math.min(1, Math.max(0, ((u * cs + v * ss) / R) * 0.5 + 0.5 + (rnd() - 0.5) * 0.1));
    if (rnd() < vypadek + e * e * (radial ? 0.8 : 0.5)) continue;
    const r = (rMin + (rMax - rMin) * t) * (1 - e * (radial ? 0.15 : 0.4)) * (0.88 + rnd() * 0.24);
    if (r < 0.7) continue;
    if (orez && !orez(cx + u, cy + v)) continue;
    out.push(`<circle cx="${(cx + u).toFixed(1)}" cy="${(cy + v).toFixed(1)}" r="${r.toFixed(1)}"/>`);
  }
  return `<g fill="${barva}"${opacity < 1 ? ` opacity="${opacity}"` : ''}${nasobit ? ' style="mix-blend-mode:multiply"' : ''}>${out.join('')}</g>`;
}
// Pole pro text VLEVO (kresba vpravo), v podílech plátna: [cx, cy, w, h] + role a směr růstu teček.
// role: 'hlavni' = barva osobnosti, velké tečky za kresbou u okraje; 'tint' = průsvitná barva osobnosti na druhé straně;
// 'pop' = akcent přes rameno (před kresbou); 'jemne' = drobné ink tečky. smer v radiánech (0 = doprava, π/2 = dolů).
const POLE = {
  homepage: [
    { role: 'hlavni', p: [0.93, 0.45, 0.3, 0.8], smer: 0 },
    { role: 'tint', p: [0.5, 0.86, 0.36, 0.3], smer: Math.PI / 2 },
    { role: 'pop', p: [0.9, 0.86, 0.2, 0.28], smer: -Math.PI / 2 },
    { role: 'jemne', p: [0.36, 0.11, 0.42, 0.17], smer: Math.PI },
  ],
  square: [
    { role: 'hlavni', p: [0.92, 0.5, 0.3, 0.72], smer: 0 },
    { role: 'tint', p: [0.26, 0.69, 0.36, 0.32], smer: Math.PI },
    { role: 'pop', p: [0.9, 0.86, 0.24, 0.26], smer: -Math.PI / 2 },
    { role: 'jemne', p: [0.8, 0.09, 0.3, 0.15], smer: -Math.PI / 2 },
  ],
  instagram: [
    { role: 'hlavni', p: [0.93, 0.55, 0.26, 0.52], smer: 0 },
    { role: 'tint', p: [0.12, 0.6, 0.26, 0.36], smer: Math.PI },
    { role: 'pop', p: [0.9, 0.88, 0.26, 0.2], smer: -Math.PI / 2 },
  ],
  story: [
    { role: 'hlavni', p: [0.87, 0.33, 0.3, 0.3], smer: 0 },
    { role: 'tint', p: [0.13, 0.31, 0.28, 0.27], smer: Math.PI },
    { role: 'pop', p: [0.84, 0.51, 0.26, 0.1], smer: -Math.PI / 2 },
    { role: 'jemne', p: [0.16, 0.5, 0.24, 0.1], smer: Math.PI },
  ],
  og: [
    { role: 'hlavni', p: [0.93, 0.5, 0.16, 0.86], smer: 0 },
    { role: 'tint', p: [0.13, 0.62, 0.2, 0.6], smer: Math.PI },
    { role: 'pop', p: [0.88, 0.88, 0.16, 0.24], smer: -Math.PI / 2 },
    { role: 'jemne', p: [0.12, 0.16, 0.16, 0.24], smer: Math.PI },
  ],
};
// Kresba s rovným ořezem: S = šířka kresby, x = levý okraj pro text vlevo (výška z poměru stran PNG, spodek na okraji).
// Pravý horní roh homepage (x ≥ 950, y ≤ 280) zůstává volný pro štítek rubriky; OG obličej ve středním čtverci 630.
// FACE = vzdálenost oko–brada jako podíl šířky S formátu; BRADA_OD_SPODU = brada nad spodním okrajem (podíl S)
const FACE = 0.205, BRADA_OD_SPODU = 0.28;
const KRESBA_ROVNE = {
  // od 12. 12. 2026 (bez podtitulku, tečky podle The Nerve) postava blíž ke středu, ať má rastr místo z obou stran
  homepage: { S: 980, x: 430 }, // ořez v2 (víc ramen, kresba vyšší) – menší, ať hlava nevleze pod jméno
  square: { S: 880, x: 150 },
  instagram: { S: 960, x: 110 },
  story: { S: 1300, x: 0, hlava: 0.02, brada: 0.4 }, // brada nad lištou Instagramu (spodních 340 px), obličej větší
  og: { S: 620, x: 510 },
};
// Pole teček pro rovný ořez (text vlevo, kresba vpravo dole): plochy kolem postavy, ne pod textem ani v rohu štítku.
const POLE_ROVNE = {
  homepage: [
    { role: 'hlavni', p: [0.97, 0.6, 0.3, 0.55], smer: 0 },
    { role: 'pop', p: [0.93, 0.92, 0.2, 0.2], smer: -Math.PI / 2 },
  ],
  square: [
    { role: 'hlavni', p: [0.97, 0.58, 0.26, 0.5], smer: 0 },
    { role: 'tint', p: [0.13, 0.64, 0.24, 0.32], smer: Math.PI },
    { role: 'pop', p: [0.92, 0.93, 0.22, 0.16], smer: -Math.PI / 2 },
    { role: 'jemne', p: [0.72, 0.09, 0.3, 0.12], smer: -Math.PI / 2 },
  ],
  instagram: [
    { role: 'hlavni', p: [0.96, 0.52, 0.24, 0.42], smer: 0 },
    { role: 'tint', p: [0.08, 0.6, 0.2, 0.3], smer: Math.PI },
    { role: 'pop', p: [0.9, 0.94, 0.24, 0.12], smer: -Math.PI / 2 },
  ],
  story: [
    { role: 'hlavni', p: [0.93, 0.5, 0.26, 0.2], smer: 0 },
    { role: 'tint', p: [0.08, 0.55, 0.24, 0.18], smer: Math.PI },
    { role: 'pop', p: [0.86, 0.95, 0.3, 0.08], smer: -Math.PI / 2 },
  ],
  og: [ // text zabírá celou druhou polovinu – tečky jen u postavy
    { role: 'hlavni', p: [0.97, 0.45, 0.14, 0.8], smer: 0 },
    { role: 'pop', p: [0.9, 0.92, 0.14, 0.2], smer: -Math.PI / 2 },
  ],
};
// Pravidelný rastr (Kateřina 12. 12. 2026, vzor její covery Svobodná média s retro televizí): jedno souvislé pole,
// kuličky v mřížce srovnané se směrem pole, u jádra velké a skoro se dotýkají, k okraji plynule menší, žádné díry,
// žádné rozházení, žádná svatozář kolem hlavy. Stejný výpočet má webová hlavička (apps/web/…/profily/sitotisk.ts).
function rastr({ ax, ay, smer, delka, sirka, krok, rMax, barva }) {
  const dx = Math.cos(smer), dy = Math.sin(smer), nx = -dy, ny = dx, out = [];
  const s0 = -delka * 0.2;
  for (let s = s0; s <= delka; s += krok) for (let q = -sirka / 2; q <= sirka / 2 + 0.01; q += krok) {
    const t = (s - s0) / (delka - s0), e = Math.hypot(q / (sirka / 2), (t - 0.5) * 2);
    if (e > 1) continue;
    const r = rMax * Math.pow(1 - t, 0.75) * Math.sqrt(1 - Math.pow(e, 4));
    if (r < krok * 0.06) continue;
    out.push(`<circle cx="${(ax + s * dx + q * nx).toFixed(1)}" cy="${(ay + s * dy + q * ny).toFixed(1)}" r="${r.toFixed(1)}"/>`);
  }
  return `<g class="rastr" fill="${barva}">${out.join('')}</g>`;
}
/** Skvrna rastru ve stylu The Nerve (Kateřina 12. 12. 2026, vzor: portrét Stewarta Leeho na titulce thenerve.news):
 *  pravidelná mřížka teček natočená o úhel rastru (každá barva jiný úhel jako u skutečného sítotisku), tvar = šikmý
 *  zaoblený sloupec (superelipsa) s mírně nepravidelným okrajem, tečky se podél osy zmenšují (konec 0 = stejné, 1 = na
 *  konci drobné) a k bokům jen málo. cx, cy střed; L délka podél osy, Wd šířka; osa = směr od velkých k malým (rad).
 *  jen(x, y) = filtr bodů (např. jen přes sako). */
function skvrna({ cx, cy, L, Wd, osa, mrizka, krok, rMax, barva, rnd, konec = 0.7, jen = null, cls = 'rastr', tvar = 2, volno = null }) {
  const ca = Math.cos(osa), sa = Math.sin(osa), cm = Math.cos(mrizka), sm = Math.sin(mrizka);
  const f = [rnd() * 6.28, rnd() * 6.28];
  const R = Math.hypot(L, Wd) * 0.6, out = [];
  for (let i = -R; i <= R; i += krok) for (let j = -R; j <= R; j += krok) {
    const x = cx + i * cm - j * sm, y = cy + i * sm + j * cm; // bod mřížky v plátně
    const u = (x - cx) * ca + (y - cy) * sa, v = -(x - cx) * sa + (y - cy) * ca; // podél osy, napříč
    const th = Math.atan2(v, u);
    const okraj = 1 + 0.07 * Math.sin(2 * th + f[0]) + 0.05 * Math.sin(3 * th + f[1]);
    const d = Math.pow(Math.abs(u / (L / 2)) ** tvar + Math.abs(v / (Wd / 2)) ** tvar, 1 / tvar) / okraj;
    if (d >= 1) continue;
    const t = u / L + 0.5; // 0 velké … 1 drobné
    // oválná skvrna do ztracena: vnitřek plný, vnější ~55 % poloměru se tečky plynule zmenšují až na nulu, takže obrys
    // je kulatý a měkký – ne useknutý ani kosočtverečný podle mřížky (Kateřina 12. 12.: „zakulatit, víc do ztracena“)
    const g = Math.max(0, Math.min(1, (1 - d) / 0.55)), bok = g * g * (3 - 2 * g);
    const vz = volno ? volno(x, y) : 1; // volný ovál kolem obličeje: tečky u něj plynule mizí
    const r = rMax * (1 - konec * t) * bok * vz * (0.94 + rnd() * 0.12);
    if (r < rMax * 0.07) continue;
    if (jen && !jen(x, y)) continue;
    out.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`);
  }
  return `<g class="${cls}" fill="${barva}">${out.join('')}</g>`;
}
// Jasný odstín barvy osobnosti pro tečky (The Nerve má sytou magentu/azurovou): stejná škála palety, světlejší stupeň.
const SVIT = {
  '#351040': '#b262c0', '#023440': '#33b9d9', '#431320': '#d85a74', '#24150b': '#a87d58', '#272a59': '#697fe6',
  '#042319': '#12b886', '#7d1810': '#ff5c4a', '#101432': '#697fe6', '#c93020': '#ff5c4a', '#a81134': '#ff1a4a',
  '#a03250': '#d85a74', '#9f319e': '#b262c0', '#994800': '#ff7f2a', '#4a51ab': '#697fe6', '#06677d': '#33b9d9',
  '#0b6b4e': '#12b886', '#383d82': '#5e66d5', '#4c4f8e': '#697fe6', '#2f325c': '#5e66d5', '#044d5e': '#1a9fbd',
  '#a32318': '#ff3f30', '#812840': '#d85a74', '#663200': '#ff7f2a', '#8b6240': '#ff934d', '#6267a3': '#697fe6',
};
/** Čtyři skupiny teček kolem kresby s rovným ořezem podle portrétu Stewarta Leeho na The Nerve:
 *  (1) velké inkoustové tečky od ramene k uchu na straně textu (pod textem se smažou),
 *  (2) drobné inkoustové tečky ve sloupci nad hlavou na straně týlu,
 *  (3) sloupec v jasné barvě osobnosti z boku hlavy dolů – nad ramenem za kresbou, na saku přes ni,
 *  (4) žluté tečky přes sako na straně textu. Barvy jen z palety (inkoust #101432, žlutá #ffcf02, SVIT).
 *  Hlava rovného ořezu: střed ~0,33 výšky kresby, brada ~0,58, šířka hlavy ~0,45 šířky kresby.
 *  o.skvrny = { otocit: true } prohodí strany; { hx: podíl S } posune osu hlavy (kresba s hlavou mimo střed);
 *  { posunA: [dx, dy] } posune barevný sloupec (podíl šířky hlavy, +x doprava) – web: sitotisk.posunA v kresby.ts. */
function skvrnyKresby({ x0, y0, S, h, strana, pozadi, seed, k, W, H, o = {} }) {
  const rnd = nahoda(seed + k.length * 7919);
  const u = Math.min(W, H) / 1000;
  const ven = (strana === 'vpravo' ? -1 : 1) * (o.otocit ? -1 : 1); // +1 = týl vpravo (text vlevo)
  const hx = x0 + S * (0.5 + (o.hx ?? 0)), hy = y0 + h * 0.33, hs = S * 0.45, brada = y0 + h * 0.58;
  const svit = SVIT[pozadi] ?? pozadi;
  const deg = (d) => (d * Math.PI) / 180;
  const sacko = (x, y) => y > brada + hs * 0.25; // přes sako, obličej a krk čisté
  const kv = 0.9 + rnd() * 0.2; // každý profil trochu jinak
  const ROZ = 1.3; // skvrny větší o vnější řady do ztracena (okraj se zmenšuje k nule, plná plocha zůstává jako dřív)
  // (3) jasný sloupec z boku hlavy dolů na sako (u The Nerve magenta) – osa od velkých (dole) k menším (nahoře)
  const A = { cx: hx + ven * hs * 0.74 + (o.posunA?.[0] ?? 0) * hs, cy: hy + hs * (0.5 + (o.posunA?.[1] ?? 0)), L: hs * 2.05 * kv * ROZ, Wd: hs * 0.62 * ROZ, osa: deg(-90 + ven * 14),
    mrizka: deg(0), krok: 27 * u, rMax: 11.5 * u, barva: svit, konec: 0.45 };
  // (2) drobné inkoustové tečky nad hlavou na straně týlu, zmenšují se nahoru – vedle hlavy, navazují na horní konec
  //     barevného sloupce (Kateřina 12. 12. 2026: nad temenem vypadaly jako „orlí péro, co roste z hlavy“)
  const B = { cx: hx + ven * hs * 0.95, cy: Math.max(hy - hs * 0.42, hs * 0.62 + 20 * u), L: hs * 1.05 * ROZ, Wd: hs * 0.5 * ROZ, osa: deg(-90 + ven * 38),
    mrizka: deg(45), krok: 19 * u, rMax: 7 * u, barva: NAVY, rnd, konec: 0.8 };
  // (1) velké inkoustové tečky od ramene k uchu na straně textu, zmenšují se nahoru a ven
  const C = { cx: hx - ven * hs * 0.82, cy: hy + hs * 0.95, L: hs * 1.55 * kv * ROZ, Wd: hs * 0.75 * ROZ, osa: deg(-90 - ven * 30),
    mrizka: deg(45), krok: 26 * u, rMax: 11 * u, barva: NAVY, rnd, konec: 0.6 };
  // (4) žluté tečky přes sako na straně textu
  const D = { cx: hx - ven * hs * 0.55, cy: Math.min(H - hs * 0.3, brada + hs * 0.95), L: hs * 0.9 * ROZ, Wd: hs * 0.5 * ROZ, osa: deg(-90 - ven * 40),
    mrizka: deg(75), krok: 23 * u, rMax: 8 * u, barva: '#ffcf02', rnd, konec: 0.5 };
  const stitek = k === 'homepage' ? (x, y) => !(x > 930 && y < 310) : null; // pravý horní roh = štítek rubriky na kartách
  if (stitek) B.jen = stitek;
  // Tečky smí přes vlasy a rameno (Kateřina 12. 12. 2026: „neboj se překrýt kus vlasů, kus ramene“), ne přes obličej:
  // kolem obličeje volný ovál, u jeho okraje se tečky plynule zmenší do ztracena – žádný rovný ani hranatý předěl.
  const fx = hx + (o.oblicej?.[0] ?? 0) * hs, fy = hy + hs * (0.06 + (o.oblicej?.[1] ?? 0)), frx = hs * 0.4, fry = hs * 0.56;
  const volno = (x, y) => { const e = Math.hypot((x - fx) / frx, (y - fy) / fry); return Math.max(0, Math.min(1, (e - 1) / 0.45)); };
  for (const P of [A, B, C, D]) P.volno = volno;
  const za = '';
  const pred = skvrna(C) + skvrna(B) + skvrna({ ...A, rnd: nahoda(seed + 99) }) + skvrna(D);
  return { za, pred };
}
/** rastr zpoza ramene k uchu (barva osobnosti) + akcent na druhém rameni; kresba S × h s levým horním rohem (x0, y0).
 *  strana = strana textu; pole = { strana: 'vlevo'|'vpravo' (strana obrázku), uhel: stupně } doladění podle kompozice */
function rastrKresby({ x0, y0, S, h, strana, pozadi, akcent, pole: p = {} }) {
  const tyl = strana === 'vlevo' ? 1 : -1;
  const sm = p.strana === 'vpravo' ? 1 : p.strana === 'vlevo' ? -1 : tyl;
  const krok = S * 0.03;
  const pop = ['#ffcf02', '#4fd6b4', '#f76800', '#de1743'].includes(akcent) ? akcent : '#ffcf02';
  const smer = ((p.uhel ?? (sm > 0 ? -60 : -120)) * Math.PI) / 180;
  return rastr({ ax: x0 + S * 0.5 + sm * S * 0.3, ay: y0 + h * 0.86, smer, delka: h * 0.9, sirka: S * 0.42, krok, rMax: krok * 0.48, barva: pozadi })
    + rastr({ ax: x0 + S * 0.5 - sm * S * 0.44, ay: y0 + h * 0.96, smer: ((sm > 0 ? -150 : -30) * Math.PI) / 180, delka: h * 0.42, sirka: S * 0.2, krok, rMax: krok * 0.44, barva: pop });
}
const VELIKOST_TECEK = { hlavni: [34, 3, 15], tint: [30, 2.5, 12], pop: [36, 5, 15], jemne: [24, 1.5, 4.5] }; // krok, rMin, rMax na 1000 px
/** vrstvy sítotisku; strana = strana textu (pro 'vpravo' se pole zrcadlí) */
function sitotisk({ W, H, strana, pozadi, akcent, seed, k, rovny = false, hlava = null }) {
  const rnd = nahoda(seed + k.length * 7919);
  const u = Math.min(W, H) / 1000;
  const pop = ['#ffcf02', '#4fd6b4', '#f76800', '#de1743'].includes(akcent) ? akcent : '#ffcf02';
  const barvy = { hlavni: [pozadi, 1], tint: [pozadi, 0.38], pop: [pop, 1], jemne: [NAVY, 0.85] };
  const za = [], pred = [];
  for (const { role, p: [fx, fy, fw, fh], smer } of (rovny ? POLE_ROVNE : POLE)[k]) {
    const zrc = strana === 'vpravo';
    const [krok, rMin, rMax] = VELIKOST_TECEK[role];
    const g = pole({ cx: (zrc ? 1 - fx : fx) * W, cy: fy * H, w: fw * W, h: fh * H, krok: krok * u, rMin: rMin * u, rMax: rMax * u,
      uhel: 0.35 + rnd() * 0.3, smer: zrc ? Math.PI - smer : smer, barva: barvy[role][0], opacity: barvy[role][1], rnd });
    (role === 'pop' ? pred : za).push(g);
  }
  // Kreativnější sítotisk (Kateřina 11. 12. 2026: „klidně i z druhé strany hlavy, může malinko zasahovat do krku“):
  // svatozář = rastr v barvě osobnosti za hlavou, drobné tečky u hlavy a větší ven, vykoukne z obou stran vlasů;
  // střed mírně ke straně od textu, ať tečky nejdou pod písmo. Krk = pop tečky přes krk a límec (násobení, kresba prosvítá).
  if (hlava) {
    const ven = strana === 'vpravo' ? -1 : 1; // směr od textu
    const v = 0.85 + rnd() * 0.3; // každý profil trochu jinak
    za.unshift(pole({ cx: hlava.cx + ven * hlava.s * 0.07, cy: hlava.cy, w: hlava.s * 1.25 * v, h: hlava.s * 1.05 * v,
      krok: 30 * u, rMin: 2.5 * u, rMax: 14 * u, uhel: 0.3 + rnd() * 0.4, smer: 'radial', barva: pozadi, opacity: 0.62, rnd, vypadek: 0.06,
      // na straně textu jen kousek za vlasy, nad hlavou nízko: tečky nesmí pod text ani pod logo
      orez: (x, y) => (x - hlava.cx) * ven > -hlava.s * 0.44 && y > hlava.temeno - hlava.s * (hlava.nad ?? 0.08) }));
    // o.krk = 'vlevo' | 'vpravo' – pop tečky na rameni na té straně obrázku (doladění podle kompozice kresby)
    const nahodne = rnd() < 0.5 ? ven : -ven;
    const strankaKrku = hlava.krkStrana === 'vpravo' ? 1 : hlava.krkStrana === 'vlevo' ? -1 : nahodne;
    // o.krkPosun = { x, y } (podíl šířky hlavy) – posun teček z tmavých vlasů na světlé rameno; tam bez násobení, ať jsou vidět
    const ps = hlava.krkPosun;
    pred.push(pole({ cx: hlava.cx + strankaKrku * hlava.s * (0.3 + (ps?.x ?? 0)), cy: hlava.krk + hlava.s * (ps?.y ?? 0), w: hlava.s * (ps ? 0.55 : 0.42), h: hlava.s * (ps ? 0.3 : 0.22),
      krok: 30 * u, rMin: 3 * u, rMax: (ps ? 14 : 11) * u, uhel: 0.5 + rnd() * 0.3, smer: strankaKrku > 0 ? 0 : Math.PI, barva: pop, opacity: 0.9, rnd, nasobit: !ps }));
  }
  return { za: za.join(''), pred: pred.join('') };
}

/**
 * @param {string} slozka __dirname konfigurace (_cover_pipeline)
 * @param {object} o  strana 'vlevo' | 'vpravo' (strana TEXTU), kresba (cesta k PNG), barva (klíč z BARVY), zeme (do štítku),
 *                    uprava { formát: { S, x, y } } – doladění kresby v jednom formátu
 */
function kresba(slozka, o) {
  // sada F2.2 má přednost, když pro osobnost existují vrstvy (o.f22 = false vrátí starou kompozici, o.f22 = 'slug' jiné jméno)
  const f22 = typeof o.f22 === 'string' ? o.f22 : path.basename(o.kresba, '.png').replace(/-v\d+$/, '');
  if (o.f22 !== false && !process.env.BEZ_F22 && fs.existsSync(path.join(F22_DIR, 'portret', `${f22}.png`))) return kresbaF22(slozka, o, f22);
  const strana = o.strana === 'vpravo' ? 'vpravo' : 'vlevo';
  const [pozadi, akcent] = Array.isArray(o.barva) ? o.barva : BARVY[o.barva];
  // Kresby s rovným ořezem (Kateřina 11. 12. 2026, balík „45 skic rovný ořez“): celý hrudník useknutý rovně dole,
  // kresba stojí spodkem na dolním okraji formátu, nic se nerozpouští. Hledá se ve složce rovny-orez vedle kresby
  // (Profily/kresby/rovny-orez/<stejné jméno>.png), jinak o.kresbaRovna nebo proměnná KRESBY_ROVNE.
  const rovnaCesta = o.kresbaRovna ?? path.join(process.env.KRESBY_ROVNE ?? path.join(path.dirname(o.kresba), 'rovny-orez'), path.basename(o.kresba));
  const rovny = !!(rovnaCesta && fs.existsSync(rovnaCesta));
  const soubor = rovny ? rovnaCesta : o.kresba;
  const png = fs.readFileSync(soubor);
  const pomer = png.readUInt32BE(20) / png.readUInt32BE(16); // výška / šířka z hlavičky PNG
  const uri = `data:image/png;base64,${png.toString('base64')}`;
  if (rovny) o = { ...o, storyNahore: false };
  const format = {}, rozlozeni = {};
  for (const k of Object.keys(ROZMERY)) {
    const [t, sub] = VELIKOST_KRESBA[k];
    format[k] = { t, sub, ...(k === 'og' ? { kick: 15 } : { soubor: `cover-${k}.jpg` }), ...(o.format?.[k] ?? {}) };
    const T = TEXT_KRESBA[strana][k];
    const [lx, ly, lv] = T.logo;
    rozlozeni[k] = [
      { prvky: ['kicker', 'titulek', 'pod'], ...T.blok },
      { prvky: ['logo'], x: lx, y: ly, dole: true, ...(lv ? { vpravo: true } : {}) },
    ];
  }
  // Story (Kateřina 7. 12. 2026): portrét nahoře přes celou šíři, pod ním výrazně jméno a příběh
  if (o.storyNahore !== false) {
    const T = TEXT_STORY[strana];
    // dlouhé jméno (Bohuslav Sobotka, Mikuláš Dzurinda) by se zalomilo a příběh by dosedl na logo → menší písmo, jeden řádek
    let jmeno = '';
    try { jmeno = (fs.readFileSync(path.join(slozka, '..', 'index.md'), 'utf8').match(/^coverTitulek:\s*"?([^"\n]*)/m) || [])[1] || ''; } catch { /* bez článku */ }
    const t = jmeno.length > 15 ? Math.min(VELIKOST_STORY[0], Math.floor(1450 / jmeno.length)) : VELIKOST_STORY[0];
    format.story = { ...format.story, t, sub: VELIKOST_STORY[1] };
    rozlozeni.story = [
      { prvky: ['kicker'], ...T.kicker },
      { prvky: ['titulek', 'pod'], ...T.blok },
      { prvky: ['logo'], x: T.logo[0], y: T.logo[1], dole: true, ...(strana === 'vpravo' ? { vpravo: true } : {}) },
    ];
  }
  // Rovný ořez ve story: text nahoře, kresba přes celou šíři stojí na spodním okraji, logo těsně nad hlavou
  if (rovny) {
    const R = { ...KRESBA_ROVNE.story, ...(o.upravaRovne?.story ?? {}) };
    const T = TEXT_KRESBA[strana].story;
    rozlozeni.story = [
      { prvky: ['kicker', 'titulek', 'pod'], ...T.blok, y: 270 },
      { prvky: ['logo'], x: T.logo[0], y: Math.round(1920 - R.S * pomer + R.hlava * R.S - 20), dole: true, ...(strana === 'vpravo' ? { vpravo: true } : {}) },
    ];
  }
  // Cover pro náš web (homepage karta) bez podtitulku (Kateřina 12. 12. 2026: „cover images nebudou upovídané, speciálně ne ty
  // na našem webu“) – jen štítek, jméno a logo; krátký příběh zůstává na OG a sítích, kde se text skládá podle kresby.
  // OG s rovným ořezem (Kateřina 12. 12. 2026: „Michelle Obama se v pohodě vejde do jednoho řádku“): text v celé volné
  // polovině vedle kresby až k okraji (x 70 / 1130), sloupec 460 px a větší jméno – jméno na jeden řádek, kde se vejde
  if (rovny) {
    const vpravo = strana === 'vpravo';
    format.og = { ...format.og, t: 50, sub: 21 };
    rozlozeni.og = [
      { prvky: ['kicker', 'titulek', 'pod'], x: vpravo ? 1130 : 70, y: 70, sirka: 460, ...(vpravo ? { vpravo: true } : {}) },
      // logo u ramene kresby, blíž ke středu (Kateřina 12. 12. 2026)
      { prvky: ['logo'], x: vpravo ? 670 : 530, y: 584, dole: true, ...(vpravo ? {} : { vpravo: true }) },
    ];
  }
  // Od 12. 12. 2026 bez podtitulku na všech formátech (Kateřina: „málo textu, logo, jméno; message bych tam ani nedala,
  // všechno podstatné je v titulcích“) – štítek, jméno a logo; příběh nese titulek článku.
  if (rovny && o.podtitulek !== true) for (const k of Object.keys(rozlozeni)) rozlozeni[k] = rozlozeni[k].map((b) => ({ ...b, prvky: b.prvky.filter((p) => p !== 'pod') }));
  // Logo vždy v levém dolním rohu (Kateřina 12. 12. 2026), u všech profilů a formátů; tečky pod ním generátor smaže.
  // výška loga = konec límce košile u Babiše (Kateřina 12. 12. 2026), ~30 px nad spodkem čtverce, poměrně u ostatních;
  // Instagram 4:5 nad ořezem mřížky profilu (dolních 80 px), story na hraně bezpečné zóny (1580)
  const LOGO_ROH = { homepage: [180, 1160], square: [70, 1050], instagram: [70, 1268], story: [80, 1570], og: [70, 606] };
  // bezpečná zóna dole jen o tolik níž, kolik potřebuje logo (horní okraj a boky beze změny)
  const ZONA = { homepage: [180, 120, 1320, 1160], square: [70, 70, 1010, 1050], instagram: [70, 110, 1010, 1300], og: [70, 48, 1130, 606] };
  if (rovny && o.podtitulek !== true) for (const k of Object.keys(rozlozeni)) {
    const text = rozlozeni[k].find((b) => b.prvky.includes('titulek'));
    // story: spodních 340 px zakrývá rozhraní Instagramu, logo by tam leželo přes obličej – ve story pod jménem nahoře
    rozlozeni[k] = k === 'story'
      ? [{ ...text, prvky: ['kicker', 'titulek', 'logo'] }]
      : [{ ...text, prvky: ['kicker', 'titulek'] }, { prvky: ['logo'], x: LOGO_ROH[k][0], y: LOGO_ROH[k][1], dole: true }];
    if (ZONA[k]) format[k] = { ...format[k], box: ZONA[k] };
  }
  // zatím zapínací (návrh 10. 12. 2026): o.sitotisk = true nebo proměnná prostředí SITOTISK=1
  const sitotiskZap = o.sitotisk ?? (process.env.SITOTISK ? process.env.SITOTISK === '1' : rovny); // od 11. 12. 2026 výchozí s rovným ořezem
  // světlý papír místo barevné karty (Kateřina 10. 12. 2026); barva osobnosti pak žije v tečkách sítotisku
  const svetle = o.svetle ?? (process.env.SVETLE ? process.env.SVETLE === '1' : rovny);
  const svg = vrstva((k) => {
    const [W, H] = ROZMERY[k];
    const nahore = k === 'story' && o.storyNahore !== false;
    const p = nahore ? { ...KRESBA_STORY, ...(o.upravaStory ?? {}) } : { ...KRESBA[k], ...(o.uprava?.[k] ?? {}) };
    const x = nahore ? p.x : strana === 'vpravo' ? W - p.x - p.S : p.x;
    // jemná záře za hlavou, ať kresba nevisí v ploché barvě (jako na webové kartě)
    const cx = x + p.S * 0.5, cy = p.y + p.S * 0.42;
    // Roztřepený spodek bysty se rozpouští do pozadí (Kateřina 7. 12. 2026: „aby to nebylo tak nápadný, to roztřepení“):
    // svislý přechod od hrudníku dolů × eliptický přechod, který ztlumí i konce ramen; obličej zůstává plně viditelný.
    const y0 = p.y + p.S * ZTRACENI[0], y1 = p.y + p.S * ZTRACENI[1];
    if (rovny) {
      const R0 = { ...KRESBA_ROVNE[k], ...(o.upravaRovne?.[k] ?? {}) };
      // Jednotná hlava (Kateřina 12. 12. 2026: „Nečas je níž než Fiala, Kováč má o třetinu větší hlavu než Jackson“):
      // měřítko podle vzdálenosti oko–brada (MOTIVY.HLAVY, odečteno z kresby) a brada všech ve stejné výšce.
      // Co přesahuje spodní okraj, ořízne plátno rovně; kresba, která by nedosáhla dolů, se dole rozpustí do papíru.
      const jmeno = path.basename(rovnaCesta, '.png');
      const [oko, brada] = MOTIVY.HLAVY[jmeno] ?? MOTIVY.HLAVA_VYCHOZI;
      const sc = (FACE / (brada - oko)) * (R0.meritko ?? o.meritko ?? 1);
      const Sp = R0.S * sc, h = Sp * pomer;
      const stred = k === 'story' ? W / 2 : strana === 'vpravo' ? W - R0.x - R0.S / 2 : R0.x + R0.S / 2;
      const xr = stred - Sp / 2;
      const bradaY = H - (R0.brada ?? BRADA_OD_SPODU) * R0.S - (R0.vys ?? o.vys ?? 0) * R0.S;
      const top = bradaY - brada * Sp;
      const zv = top + h < H - 2; // kresba končí nad spodním okrajem → spodek do ztracena
      const seed = seedZ(path.basename(o.kresba));
      const sk = { za: '', pred: '' };
      if (sitotiskZap) {
        const u = Math.min(W, H) / 1000;
        const so = { ...(o.skvrny ?? {}), ...(o.skvrny?.[k] ?? {}) };
        if (k === 'homepage') so.jen = (x, y) => !(x > 930 && y < 310); // pravý horní roh = štítek rubriky na kartách
        for (const g of MOTIVY.motivKresby({ x0: xr, y0: top, S: Sp, h, strana, pozadi, seed, u, kresba: jmeno, H, o: { motiv: o.motiv, ...so } })) {
          const svg = `<g class="rastr" fill="${g.barva}">${g.tecky.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
          sk[g.za ? 'za' : 'pred'] += svg;
        }
      }
      const obr = `<image href="${uri}" x="${xr.toFixed(1)}" y="${(top + 1).toFixed(1)}" width="${Sp.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none"${zv ? ` mask="url(#kzd${k})"` : ''}/>`;
      const maska = zv ? `<defs><linearGradient id="kzdg${k}" gradientUnits="userSpaceOnUse" x1="0" y1="${(top + h * 0.8).toFixed(1)}" x2="0" y2="${(top + h).toFixed(1)}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="kzd${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#kzdg${k})"/></mask></defs>` : '';
      return `${sk.za}${maska}${obr}${sk.pred}`;
    }
    const pop = sitotiskZap ? sitotisk({ W, H, strana, pozadi, akcent, seed: seedZ(path.basename(o.kresba)), k }) : { za: '', pred: '' };
    return `${pop.za}<defs><radialGradient id="kz${k}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${p.S * 0.62}"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="kfv${k}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".62"/><stop offset=".78" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="kfr${k}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${p.y + p.S * 0.36}" r="${p.S * 0.62}" gradientTransform="translate(${cx} ${p.y + p.S * 0.36}) scale(1 1.12) translate(${-cx} ${-(p.y + p.S * 0.36)})"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="kmv${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#kfv${k})"/></mask>
      <mask id="kmr${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#kfr${k})"/></mask></defs>
      ${svetle ? '' : `<rect width="${W}" height="${H}" fill="url(#kz${k})"/>`}
      <g mask="url(#kmr${k})"><image mask="url(#kmv${k})" href="${uri}" x="${x}" y="${p.y}" width="${p.S}" height="${p.S}" preserveAspectRatio="xMidYMid meet"/></g>${pop.pred}`;
  });
  return {
    vystup: path.join(slozka, '..', 'images'),
    kicker: { cervene: 'Profily', dal: o.zeme },
    logo: strana === 'vpravo' ? 'vpravo' : 'vlevo',
    og: 'siroky', ogScrim: false,
    format,
    rozlozeni,
    kontrola: { prekryv: rovny ? ['podtitulek', 'logo'] : ['podtitulek'], duvod: 'Profily – kreslené karty (Kateřina 30. 11.): kresba co největší, krátký příběh smí přes ramena kresby, ne přes obličej; logo vždy vlevo dole i přes rameno (12. 12. 2026), čitelné díky obrysu písmen' },
    barvy: svetle
      ? { halo: PAPIR, glowA: PAPIR, glowB: PAPIR, glowC: PAPIR, kick: NAVY, kickCervena: '#de1743', stitek: '#de1743', titulek: NAVY, sub: NAVY }
      : { halo: pozadi, glowA: pozadi, glowB: NAVY, glowC: pozadi, glowDosah: 120, glowPosA: '0% 0%', glowPosB: '100% 100%', glowPosC: '100% 0%', kick: akcent, kickCervena: akcent, stitek: akcent, titulek: '#ffffff', sub: '#ffffffeb' },
    ...(svetle ? { svetly: { pozadi: PAPIR, text: NAVY } } : {}),
    motiv: { typ: 'svg', opacityOg: 1, svg },
  };
}

module.exports = { profil, kresba, BARVY, PORTRET, TEXT, KRESBA };
