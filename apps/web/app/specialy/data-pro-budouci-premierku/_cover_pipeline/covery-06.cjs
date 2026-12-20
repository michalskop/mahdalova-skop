// Covery kapitoly 6 Ekonomická nerovnost (20. 12. 2026), styl podle ukázek Katapultu schválený Kateřinou:
// bílá, titulek na střed, jedna věc pod ním (sloupce, mapa nebo velká kresba), zvýraznění v barvě dat,
// jedna ručně psaná poznámka se šipkou. Titulek musí pochopit i člověk, který téma nezná.
// node covery-06.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const ROOT = 'C:/Users/datov/Desktop/datatimes/mahdalova-skop/';
const { chromium } = require(ROOT + 'node_modules/playwright');
const topo = require(ROOT + 'node_modules/topojson-client');
const fs = require('fs');
const path = require('path');

const WEB = path.join(__dirname, '..', '..', '..', '..');
const OUTROOT = path.join(WEB, 'public', 'specialy', 'dpbp', 'og', '06-ekonomicka-nerovnost');

const CERNA = '#111111', SEDA = '#777777', SVETLA = '#d9d9d9';
const CERVENA = '#e3052f', MODRA = '#069fe2', ORANZ = '#f07d00', ZELENA = '#2e9e4f', FIALOVA = '#70227d';
const donut = fs.readFileSync(path.join(WEB, 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');

const n = (v) => Number(v).toFixed(1);
const t = (x, y, s, txt, { a = 'middle', c = CERNA, w = 800, f = 'Montserrat' } = {}) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-family="${f}" font-weight="${w}" font-size="${s}" fill="${c}">${txt}</text>`;
// ručně psaná poznámka (i víc řádků) a šipka: odkud, ohyb, kam
const rucne = (x, y, radky, s = 46, a = 'middle') => [].concat(radky).map((r, i) => t(x, y + i * s * 1.0, s, r, { a, f: 'Caveat', w: 700 })).join('');
function sipka([x1, y1], [cx, cy], [x2, y2]) {
  const u = Math.atan2(y2 - cy, x2 - cx), l = 24;
  const h = (d) => `${n(x2 - l * Math.cos(u + d))} ${n(y2 - l * Math.sin(u + d))}`;
  return `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2} M ${h(0.55)} L ${x2} ${y2} L ${h(-0.55)}" fill="none" stroke="${CERNA}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// ---------- kulaté značky ve sloupcích ----------
let klip = 0;
const kolecko = (x, y, r, vnitrek) => { const id = 'k' + (++klip); return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g clip-path="url(#${id})">${vnitrek}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="4"/>`; };
const vlajka = (x, y, r, kod) => {
  let v = '';
  if (kod === 'us') { for (let i = 0; i < 7; i++) v += `<rect x="${x - r}" y="${n(y - r + (i * 2 * r) / 7)}" width="${2 * r}" height="${n((2 * r) / 7 + 0.5)}" fill="${i % 2 ? '#fff' : '#b22234'}"/>`; v += `<rect x="${x - r}" y="${y - r}" width="${n(r * 1.05)}" height="${n(r * 1.05)}" fill="#3c3b6e"/>`; }
  if (kod === 'se') v = `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#006aa7"/><rect x="${n(x - r * 0.45)}" y="${y - r}" width="${n(r * 0.36)}" height="${2 * r}" fill="#fecc00"/><rect x="${x - r}" y="${n(y - r * 0.18)}" width="${2 * r}" height="${n(r * 0.36)}" fill="#fecc00"/>`;
  if (kod === 'cz') v = `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${r}" fill="#fff"/><rect x="${x - r}" y="${y}" width="${2 * r}" height="${r}" fill="#d7141a"/><path d="M ${x - r} ${y - r} L ${n(x + r * 0.1)} ${y} L ${x - r} ${y + r} Z" fill="#11457e"/>`;
  return kolecko(x, y, r, v);
};
const oblicej = (x, y, r, nalada) => {
  const my = y + r * 0.34, dy = nalada === 'vesele' ? r * 0.34 : nalada === 'smutne' ? -r * 0.3 : 0;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${n(x - r * 0.33)}" cy="${n(y - r * 0.18)}" r="${n(r * 0.1)}" fill="${CERNA}"/><circle cx="${n(x + r * 0.33)}" cy="${n(y - r * 0.18)}" r="${n(r * 0.1)}" fill="${CERNA}"/><path d="M ${n(x - r * 0.4)} ${n(my - dy * 0.3)} Q ${x} ${n(my + dy)} ${n(x + r * 0.4)} ${n(my - dy * 0.3)}" fill="none" stroke="${CERNA}" stroke-width="${n(r * 0.11)}" stroke-linecap="round"/>`;
};
const obalka = (x, y, r) => kolecko(x, y, r, `<path d="M ${x - r * 0.62} ${y - r * 0.4} h ${r * 1.24} v ${r * 0.84} h ${-r * 1.24} Z" fill="none" stroke="${CERVENA}" stroke-width="5" stroke-linejoin="round"/><path d="M ${x - r * 0.62} ${y - r * 0.4} L ${x} ${y + r * 0.1} L ${x + r * 0.62} ${y - r * 0.4}" fill="none" stroke="${CERVENA}" stroke-width="5" stroke-linejoin="round"/>`);

// sloupce: [x, hodnota, barva, popisek nad, jméno pod (i dva řádky), značka]
function sloupce(data, { base, k, sirka }) {
  let o = '';
  for (const [x, v, c, nad, pod, znacka] of data) {
    const h = v * k;
    o += `<rect x="${x - sirka / 2}" y="${n(base - h)}" width="${sirka}" height="${n(h)}" fill="${c}"/>`;
    o += t(x, base - h - 18, 50, nad);
    if (znacka && h > 100) o += znacka(x, base - 62, 44);
    [].concat(pod).forEach((r, i) => { o += t(x, base + 48 + i * 40, 33, r, { c }); });
  }
  return o;
}

// ---------- mapa ----------
function mapa({ zeme, barva, lon0 = -16, lon1 = 22, lat0 = 39, lat1 = 56, vys = 640 }) {
  const w = JSON.parse(fs.readFileSync(path.join(WEB, 'public', 'specialy', 'dpbp', 'data', 'world-countries-110m.json'), 'utf8'));
  const F = topo.feature(w, w.objects.countries).features;
  const my = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const sc = Math.min(1000 / (((lon1 - lon0) * Math.PI) / 180), vys / (my(lat1) - my(lat0)));
  const ox = (1000 - (((lon1 - lon0) * Math.PI) / 180) * sc) / 2;
  const P = ([lon, lat]) => [ox + (((lon - lon0) * Math.PI) / 180) * sc, (my(lat1) - my(Math.max(-80, Math.min(84, lat)))) * sc];
  const cesta = (ring) => 'M ' + ring.map((p) => P(p).map(n).join(' ')).join(' L ') + ' Z';
  let pod = '', zvyr = '';
  for (const f of F) {
    const g = f.geometry; if (!g) continue;
    const polys = (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).filter((p) => p[0].some(([lon, lat]) => lon > lon0 - 20 && lon < lon1 + 20 && lat > lat0 - 10 && lat < lat1 + 10));
    if (f.properties.name === zeme) { zvyr += polys.filter((p) => p[0][0][0] > -10 && p[0][0][1] > 40).map((p) => cesta(p[0])).join(' '); continue; }
    pod += polys.map((p) => p.map(cesta).join(' ')).join(' ');
  }
  return { svg: `<clipPath id="mapa"><rect width="1000" height="${vys}"/></clipPath><g clip-path="url(#mapa)"><path d="${pod}" fill="#fff" stroke="#c4c4c4" stroke-width="2.5" stroke-linejoin="round"/><path d="${zvyr}" fill="${barva}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>`, P };
}

// ---------- jednotlivé kresby: vracejí { vb: [š, v], o } ----------
const KRESBY = {
  exekuce() {
    let o = sloupce([
      [330, 439, CERVENA, '440 tisíc', 'mají jich víc', (x, y, r) => obalka(x, y, r)],
      [670, 147, '#9a9a9a', '150 tisíc', 'mají jen jednu', (x, y, r) => obalka(x, y, r)],
    ], { base: 490, k: 0.9, sirka: 250 });
    o += rucne(95, 210, ['tři', 'čtvrtiny!'], 54) + sipka([110, 290], [130, 350], [196, 350]);
    return { vb: [1000, 560], o };
  },
  sipky() {
    const nahoru = (x, c) => `<path d="M ${x} 40 L ${x + 135} 200 L ${x + 62} 200 L ${x + 62} 440 L ${x - 62} 440 L ${x - 62} 200 L ${x - 135} 200 Z" fill="${c}"/>`;
    const dolu = (x, c) => `<path d="M ${x} 440 L ${x + 135} 280 L ${x + 62} 280 L ${x + 62} 40 L ${x - 62} 40 L ${x - 62} 280 L ${x - 135} 280 Z" fill="${c}"/>`;
    let o = nahoru(240, ZELENA) + dolu(760, CERVENA);
    o += t(240, 505, 48, 'výplata', { c: ZELENA }) + t(760, 505, 48, 'na život', { c: CERVENA });
    o += rucne(500, 180, ['dvě třetiny', 'z přidaného', 'jdou', 'věřitelům'], 50);
    return { vb: [1000, 540], o };
  },
  chudoba() {
    let o = sloupce([
      [330, 10, CERVENA, '10 %', ['rodiče se', 'základní školou'], (x, y, r) => `<g>${oblicej(x, y, r, 'smutne')}</g>`],
      [670, 3, MODRA, '3 %', ['rodiče', 'vysokoškoláci']],
    ], { base: 460, k: 38, sirka: 250 });
    o += rucne(850, 130, ['stejná země,', 'jiný start'], 50) + sipka([850, 200], [840, 260], [800, 300]);
    return { vb: [1000, 566], o };
  },
  kolac() {
    const cx = 500, cy = 280, r = 255, bod = (podil) => [cx + r * Math.sin(2 * Math.PI * podil), cy - r * Math.cos(2 * Math.PI * podil)];
    const [x6, y6] = bod(0.6);
    let o = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SVETLA}"/><path d="M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${n(x6)} ${n(y6)} Z" fill="${FIALOVA}" stroke="#fff" stroke-width="5"/>`;
    o += t(608, 318, 60, '6 z 10', { c: '#fff', w: 900 }) + t(608, 358, 29, 'korun majetku', { c: '#fff', w: 700 });
    o += t(375, 215, 50, '4 z 10', { w: 900 });
    o += rucne(880, 80, ['to má', 'jeden člověk', 'z deseti'], 48) + sipka([870, 195], [850, 260], [765, 280]);
    o += rucne(120, 80, ['o tohle se', 'dělí devět', 'ostatních'], 48) + sipka([130, 195], [150, 230], [268, 215]);
    return { vb: [1000, 560], o };
  },
  francie() {
    const { svg, P } = mapa({ zeme: 'France', barva: MODRA });
    const [px, py] = P([2.4, 46.6]);
    let o = svg + rucne(150, 110, ['stát přichází', 'o 3 miliardy eur', 'ročně'], 54);
    o += sipka([180, 250], [230, Math.round(py) + 10], [Math.round(px) - 92, Math.round(py)]);
    return { vb: [1000, 640], o };
  },
  pracka() {
    let o = '';
    // voda z prasklého bubnu
    o += `<path d="M 70 560 C 140 500, 300 540, 420 520 C 520 505, 640 540, 780 518 C 880 505, 960 540, 940 566 C 860 605, 180 608, 70 560 Z" fill="${MODRA}"/>`;
    // nakloněná skříň s prasklinami
    o += `<g transform="rotate(-6 480 340)"><rect x="300" y="120" width="370" height="420" rx="32" fill="${CERVENA}"/><rect x="300" y="212" width="370" height="9" fill="#a8001f"/><rect x="515" y="148" width="112" height="38" rx="8" fill="#fff"/>`;
    o += `<path d="M 322 250 L 362 292 L 336 330 L 372 372 M 648 440 L 610 462 L 636 496 L 602 532" fill="none" stroke="${CERNA}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
    o += `<circle cx="478" cy="380" r="118" fill="#fff"/><circle cx="478" cy="380" r="94" fill="#1d1d1f"/></g>`;
    // voda tryská z otvoru ven
    o += `<path d="M 420 400 C 540 390, 640 440, 700 545 L 520 548 C 500 470, 460 450, 400 440 Z" fill="${MODRA}"/><g fill="${MODRA}"><circle cx="668" cy="452" r="14"/><circle cx="716" cy="492" r="10"/><circle cx="632" cy="416" r="9"/></g>`;
    // vyražená dvířka na zemi
    o += `<g transform="rotate(18 800 470)"><ellipse cx="800" cy="480" rx="112" ry="88" fill="${CERVENA}"/><ellipse cx="800" cy="480" rx="80" ry="60" fill="#bfe3f7"/><path d="M 765 440 L 802 478 L 770 512 M 802 478 L 848 462 M 802 478 L 830 525" fill="none" stroke="${CERNA}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    // vyskočené pero a kolečko
    o += `<path d="M 300 176 q -40 -6 -34 -28 q 30 -4 14 -24 q -44 6 -40 -22 q 30 -10 8 -30 q -30 2 -34 -18" fill="none" stroke="${CERNA}" stroke-width="7" stroke-linecap="round"/><circle cx="196" cy="42" r="21" fill="#fff" stroke="${CERNA}" stroke-width="8"/>`;
    // kouř
    o += `<g fill="#b9b9b9"><circle cx="520" cy="92" r="34"/><circle cx="572" cy="56" r="46"/><circle cx="634" cy="78" r="30"/><circle cx="668" cy="34" r="22"/></g>`;
    o += rucne(155, 270, ['a na novou', 'si půjčit?'], 54) + sipka([160, 345], [170, 420], [290, 420]);
    return { vb: [1000, 600], o };
  },
  nemecko() {
    // Eurostat une_rt_a, DE, 15–74 let (archiv Kap06-covery_2026-12-19/eurostat-nezamestnanost-DE.json)
    const D = [[2014, 4.7], [2015, 4.4], [2016, 3.9], [2017, 3.5], [2018, 3.2], [2019, 2.9], [2020, 3.6], [2021, 3.6], [2022, 3.1], [2023, 3.1], [2024, 3.5], [2025, 3.8]];
    const X = (r) => 90 + ((r - 2014) / 11) * 820, Y = (v) => 450 - v * 62;
    let o = `<line x1="60" y1="450" x2="940" y2="450" stroke="${CERNA}" stroke-width="3"/>`;
    for (const r of [2015, 2022]) o += `<line x1="${n(X(r))}" y1="${n(Y(r === 2015 ? 4.4 : 3.1))}" x2="${n(X(r))}" y2="450" stroke="${ZELENA}" stroke-width="5" stroke-dasharray="10 9"/>`;
    o += `<path d="M ${D.map(([r, v]) => `${n(X(r))} ${n(Y(v))}`).join(' L ')}" fill="none" stroke="${ZELENA}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (const [r, v] of [[2015, 4.4], [2025, 3.8]]) o += `<circle cx="${n(X(r))}" cy="${n(Y(v))}" r="17" fill="${ZELENA}" stroke="#fff" stroke-width="5"/>` + t(X(r), Y(v) - 34, 52, '4 %', { c: ZELENA });
    for (const r of [2015, 2018, 2022, 2025]) o += t(X(r), 500, 34, r, { w: 700 });
    o += rucne(325, 362, ['2015: zavedli', 'minimální mzdu'], 44) + sipka([250, 326], [220, 292], [Math.round(X(2015)) + 9, 300]);
    o += rucne(800, 362, ['2022: hodně', 'ji zvedli'], 44) + sipka([765, 326], [740, 296], [Math.round(X(2022)) + 9, 302]);
    return { vb: [1000, 520], o };
  },
  mzdy() {
    let o = sloupce([
      [220, 33, CERVENA, 'třetina', 'jsou na tom hůř', (x, y, r) => oblicej(x, y, r, 'smutne')],
      [500, 20, '#9a9a9a', 'zbytek', 'zhruba stejně', (x, y, r) => oblicej(x, y, r, 'rovne')],
      [780, 47, ZELENA, 'necelá polovina', 'polepšili si', (x, y, r) => oblicej(x, y, r, 'vesele')],
    ], { base: 500, k: 9, sirka: 220 });
    o += rucne(500, 100, ['mzdy zase rostou,', 'ale ne všem'], 50);
    return { vb: [1000, 560], o };
  },
  papiry() {
    let o = '';
    // člověk zavalený papíry
    o += `<path d="M 420 190 C 420 60, 580 60, 580 190 L 580 250 L 420 250 Z" fill="#7a3b12"/><circle cx="500" cy="160" r="66" fill="#f6d3bb"/><path d="M 434 148 C 440 70, 560 70, 566 148 C 530 130, 510 100, 500 108 C 480 130, 455 142, 434 148 Z" fill="#7a3b12"/>`;
    o += `<circle cx="478" cy="168" r="7" fill="${CERNA}"/><circle cx="522" cy="168" r="7" fill="${CERNA}"/><path d="M 478 204 Q 500 186 522 204" fill="none" stroke="${CERNA}" stroke-width="7" stroke-linecap="round"/>`;
    for (let i = 0; i < 11; i++) {
      const y = 510 - (i + 1) * 27, dx = ((i * 53) % 41) - 20, cervena = i % 3 === 1;
      o += `<rect x="${290 + dx}" y="${y}" width="420" height="26" rx="4" fill="${cervena ? CERVENA : '#fff'}" stroke="${CERNA}" stroke-width="4"/>`;
    }
    for (const x of [360, 640]) o += `<circle cx="${x}" cy="214" r="24" fill="#f6d3bb" stroke="${CERNA}" stroke-width="4"/>`;
    o += rucne(850, 150, ['doložte to', 'ještě jednou'], 54) + sipka([840, 225], [830, 300], [735, 320]);
    o += rucne(130, 300, ['a čekejte'], 54) + sipka([150, 325], [170, 380], [265, 400]);
    return { vb: [1000, 530], o };
  },
  petiny() {
    let o = sloupce([
      [330, 1, '#9a9a9a', '1×', ['nejchudší', 'pětina lidí']],
      [670, 3.34, FIALOVA, '3×', ['nejbohatší', 'pětina lidí'], (x, y, r) => oblicej(x, y, r, 'vesele')],
    ], { base: 450, k: 108, sirka: 250 });
    o += rucne(905, 190, ['v celé EU', 'je to skoro', '5×'], 50) + sipka([885, 320], [870, 375], [808, 385]);
    return { vb: [1000, 562], o };
  },
  zeme() {
    let o = sloupce([
      [210, 70, MODRA, '70 %', 'USA', (x, y, r) => vlajka(x, y, r, 'us')],
      [500, 68, ORANZ, '68 %', 'Švédsko', (x, y, r) => vlajka(x, y, r, 'se')],
      [790, 59, CERVENA, '59 %', 'Česko', (x, y, r) => vlajka(x, y, r, 'cz')],
    ], { base: 500, k: 5.6, sirka: 184 });
    o += rucne(785, 30, ['tady mají', 'rovné platy'], 44) + sipka([690, 40], [630, 55], [598, 130]);
    return { vb: [1000, 560], o };
  },
};

// ---------- zadání coverů: [..] ve titulku = zvýraznění barvou dat ----------
const DEF = {
  'one-pager': { tema: ['Exekuce v ', 'Česku'], barva: CERVENA, titulek: 'Zhruba [600 tisíc lidí] stále čelí exekucím', kresba: 'exekuce', zdroj: 'Exekutorská komora, říjen 2026' },
  '02-dluhy': { tema: ['Dluhy v ', 'Česku'], barva: CERVENA, titulek: 'V oddlužení můžete vydělat víc, a na život vám přitom [zbude míň]', kresba: 'sipky', zdroj: 'PAQ Research' },
  '03-mobilita': { tema: ['Chudoba v ', 'Česku'], barva: CERVENA, titulek: 'Kdo má rodiče [se základkou], je chudý třikrát častěji než dítě vysokoškoláků', pod: 'Kolik dospělých je chudých podle vzdělání jejich rodičů', kresba: 'chudoba', zdroj: 'Eurostat' },
  '04-majetkova-koncentrace': { tema: ['Majetek v ', 'Česku'], barva: FIALOVA, titulek: 'Rovnostářské Česko? [U majetku] to neplatí', pod: 'Komu patří majetek domácností', kresba: 'kolac', zdroj: 'odhady World Inequality Database a PAQ Research' },
  '05-francie-majetkova-dan': { tema: ['Daně v ', 'Evropě'], barva: MODRA, titulek: '[Francie] zrušila daň z bohatství. Slíbené investice se neukázaly', kresba: 'francie', zdroj: 'France Stratégie, IPP' },
  '05-overili-40-procent-domacnosti': { tema: ['Rezervy v ', 'Česku'], barva: CERVENA, titulek: '[Rozbitá pračka?] Čtvrtina domácností si nemá z čeho vytvořit rezervu', pod: 'Za měsíc neodloží nic, nebo nanejvýš 250 korun na osobu', kresba: 'pracka', zdroj: 'PAQ Research a Český rozhlas, podzim 2026' },
  '06-nemecko-minimalni-mzda': { tema: ['Mzdy v ', 'Německu'], barva: ZELENA, titulek: 'Vyšší minimální mzda [nevede] k vyšší nezaměstnanosti', pod: 'Nezaměstnanost v Německu v procentech', kresba: 'nemecko', zdroj: 'Eurostat, Mindestlohnkommission' },
  '07-realne-prijmy-a-dane': { tema: ['Příjmy v ', 'Česku'], barva: CERVENA, titulek: 'Třetina domácností je na tom [hůř] než před pěti lety', pod: 'Příjem po započtení zdražování, 2026 proti roku 2021', kresba: 'mzdy', zdroj: 'PAQ Research 2026' },
  '08-davky-necerpani': { tema: ['Sociální ', 'dávky'], barva: CERVENA, titulek: 'Superdávka je [průšvih]: papíry dokola, čekání a pro mnohé méně peněz', kresba: 'papiry', zdroj: 'ČT24, Seznam Zprávy, prosinec 2026' },
  'explainer-gini': { tema: ['Příjmy v ', 'Česku'], barva: FIALOVA, titulek: 'Nejbohatší pětina Čechů má [třikrát větší] příjem než nejchudší', kresba: 'petiny', zdroj: 'Eurostat 2025' },
  'svet-usa-vs-skandinavie': { tema: ['Majetek ve ', 'světě'], barva: ORANZ, titulek: 'I v [rovném Švédsku] má desetina lidí dvě třetiny majetku', pod: 'Kolik majetku drží nejbohatší desetina lidí', kresba: 'zeme', zdroj: 'World Inequality Database, 2024' },
};

// ---------- formáty ----------
const FM = {
  homepage: { W: 1500, H: 1200, top: 40, bot: 34, side: 60, ctx: 30, t: 72, sub: 32, foot: 34, src: 21 },
  square: { W: 1080, H: 1080, top: 34, bot: 30, side: 40, ctx: 25, t: 58, sub: 27, foot: 30, src: 18 },
  instagram: { W: 1080, H: 1350, top: 64, bot: 50, side: 50, ctx: 28, t: 66, sub: 30, foot: 34, src: 20 },
  story: { W: 1080, H: 1920, top: 230, bot: 300, side: 60, ctx: 32, t: 76, sub: 34, foot: 38, src: 22 },
  og: { W: 1200, H: 630, top: 16, bot: 16, side: 34, ctx: 19, t: 40, sub: 20, foot: 23, src: 13 },
};

const typo = (s) => s
  .replace(/(^|[\s>\[])([vkszouaiVKSZOUAI]) /g, '$1$2&nbsp;')
  .replace(/([A-Za-zÁ-ž]) (\d)/g, '$1&nbsp;$2')
  .replace(/(\d) (%|tisíc|mil\.|mld\.)/g, '$1&nbsp;$2');
const box = (s, c) => `<span style="background:${c};color:#fff;padding:0 .18em;border-radius:.16em;white-space:nowrap">${s}</span>`;

function html(F, d) {
  const tz = d.titulek.length > 66 ? 0.92 : d.titulek.length < 46 ? 1.1 : 1;
  const titulek = typo(d.titulek).replace(/\[(.*?)\]/, (_, s) => box(s, d.barva));
  return `<div style="width:${F.W}px;height:${F.H}px;box-sizing:border-box;padding:${F.top}px ${F.side}px ${F.bot}px;background:#fff;color:${CERNA};font-family:Montserrat,sans-serif;display:flex;flex-direction:column;overflow:hidden">
    <div style="text-align:center;font:700 ${F.ctx}px Montserrat;flex:none">${d.tema[0]}${box(d.tema[1], CERNA)}</div>
    <div style="margin-top:${F.t * 0.35}px;text-align:center;font:900 ${F.t * tz}px/1.3 Montserrat;letter-spacing:-.015em;text-wrap:balance;flex:none">${titulek}</div>
    ${d.pod ? `<div style="margin-top:${F.sub * 0.6}px;text-align:center;font:600 ${F.sub}px/1.35 Montserrat;color:#333;text-wrap:balance;flex:none">${typo(d.pod)}</div>` : ''}
    <div id="motiv" style="flex:1;min-height:0;margin:${F.sub * 0.7}px 0 ${F.sub * 0.5}px"></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex:none">
      <div style="display:flex;align-items:center;gap:10px;font:800 ${F.foot}px Montserrat;white-space:nowrap"><span style="width:${F.foot * 1.25}px;height:${F.foot * 1.25}px;display:block">${donut}</span>DataTimes.cz</div>
      <div style="text-align:right;font:600 ${F.src}px/1.45 Montserrat;color:${SEDA}">Zdroj: ${d.zdroj}<br>Data pro budoucí premiérku</div>
    </div>
  </div>`;
}

(async () => {
  const [, , which = 'all', ...fm] = process.argv;
  const ids = which === 'all' ? Object.keys(DEF) : which.split(',');
  const formats = fm.length ? fm : ['homepage', 'square', 'og', 'instagram', 'story'];
  const b = await chromium.launch({ channel: 'msedge' });
  for (const id of ids) {
    const d = DEF[id];
    if (!d) throw new Error('Neznámé id ' + id);
    const dir = path.join(OUTROOT, id);
    fs.mkdirSync(dir, { recursive: true });
    for (const fmt of formats) {
      const F = FM[fmt];
      const pg = await b.newPage({ viewport: { width: F.W, height: F.H } });
      await pg.setContent(`<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Caveat:wght@700&display=swap" rel="stylesheet"><style>body{margin:0;width:${F.W}px;height:${F.H}px;overflow:hidden}</style></head><body>${html(F, d)}</body></html>`, { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      const [w, h] = await pg.evaluate(() => { const m = document.querySelector('#motiv'); return [m.clientWidth, m.clientHeight]; });
      const k = KRESBY[d.kresba]();
      await pg.evaluate((s) => { document.querySelector('#motiv').innerHTML = s; }, `<svg width="${w}" height="${h}" viewBox="0 0 ${k.vb[0]} ${k.vb[1]}" preserveAspectRatio="xMidYMid meet" style="display:block">${k.o}</svg>`);
      await pg.waitForTimeout(200);
      const file = path.join(dir, fmt === 'og' ? 'cover-og.jpg' : `cover-${fmt}.png`);
      for (let pokus = 0; ; pokus++) { try { fs.writeFileSync(file, await pg.screenshot(file.endsWith('.jpg') ? { type: 'jpeg', quality: 90 } : {})); break; } catch (e) { if (pokus >= 5) throw e; await new Promise((r) => setTimeout(r, 1500)); } }
      await pg.close();
      console.log(`${id}/${path.basename(file)} ${F.W}×${F.H} kresba ${w}×${h}`);
    }
  }
  await b.close();
})();
