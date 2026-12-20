// Covery kapitoly 6 Ekonomická nerovnost (20. 12. 2026). Společný styl: styl.cjs.
// node covery-06.cjs <id|all> [homepage square instagram story og]
const S = require('./styl.cjs');
const { NAVY, ORANZ, ZLUTA, CERVENA, n, text, rucne, sipka, slunecnice, kolecko, vlajka, oblicej, sloupce, mapa } = S;

const obalka = (c) => (x, y, r) => kolecko(x, y, r, `<path d="M ${x - r * 0.62} ${y - r * 0.4} h ${r * 1.24} v ${r * 0.84} h ${-r * 1.24} Z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><path d="M ${x - r * 0.62} ${y - r * 0.4} L ${x} ${y + r * 0.1} L ${x + r * 0.62} ${y - r * 0.4}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`);

const KRESBY = {
  exekuce(T) {
    let o = sloupce(T, [
      [330, 439, T.akcent, '440 tisíc', 'mají jich víc', obalka(T.bg)],
      [670, 147, T.tlum, '150 tisíc', 'mají jen jednu', obalka(T.bg)],
    ], { base: 490, k: 0.9, sirka: 250 });
    o += rucne(95, 210, ['tři', 'čtvrtiny!'], T.fg, 54) + sipka([110, 290], [130, 350], [196, 350], T.fg);
    return { vb: [1000, 560], o };
  },
  sipky(T) {
    const zel = '#4fd6b4', cer = '#ff5c4a';
    const nahoru = (x, c) => `<path d="M ${x} 40 L ${x + 135} 200 L ${x + 62} 200 L ${x + 62} 440 L ${x - 62} 440 L ${x - 62} 200 L ${x - 135} 200 Z" fill="${c}"/>`;
    const dolu = (x, c) => `<path d="M ${x} 440 L ${x + 135} 280 L ${x + 62} 280 L ${x + 62} 40 L ${x - 62} 40 L ${x - 62} 280 L ${x - 135} 280 Z" fill="${c}"/>`;
    let o = nahoru(195, zel) + dolu(805, cer);
    o += text(195, 505, 48, 'výplata', { c: zel }) + text(805, 505, 48, 'na život', { c: cer });
    o += rucne(500, 150, ['dvě třetiny', 'z přidaného', 'seberou', 'a může klesnout', 'i dávka'], T.fg, 50);
    return { vb: [1000, 540], o };
  },
  chudoba(T) {
    let o = sloupce(T, [
      [330, 10, T.akcent, '10 %', ['rodiče se', 'základní školou'], (x, y, r) => oblicej(x, y, r, 'smutne')],
      [670, 3, T.tlum, '3 %', ['rodiče', 'vysokoškoláci']],
    ], { base: 460, k: 38, sirka: 250 });
    o += rucne(850, 130, ['stejná země,', 'jiný start'], T.fg, 52) + sipka([850, 200], [840, 260], [800, 300], T.fg);
    return { vb: [1000, 566], o };
  },
  majetek(T) {
    let o = slunecnice(500, 300, 100, 59, T.akcent, T.tlum, 270, 20);
    o += rucne(130, 100, ['žluté patří', 'jednomu člověku', 'z deseti'], T.akcent) + sipka([150, 225], [210, 330], [335, 345], T.akcent);
    o += rucne(870, 400, ['o tohle', 'se dělí', 'devět ostatních'], T.fg) + sipka([870, 365], [850, 270], [765, 255], T.fg);
    return { vb: [1000, 580], o };
  },
  francie(T) {
    const { svg, P } = mapa({ zvyrazni: { France: ORANZ, Czechia: ZLUTA }, zeme: T.tlum, cary: '#33b9d9' });
    const [fx, fy] = P([2.4, 46.8]), [cx, cy] = P([15.4, 49.8]);
    let o = svg + rucne(130, 110, ['stát přichází', 'o 3 miliardy eur', 'ročně'], T.fg);
    o += sipka([150, 240], [170, fy + 20], [fx - 80, fy], T.fg);
    o += rucne(880, 110, ['my takovou', 'daň nemáme', 'vůbec'], T.akcent) + sipka([890, 232], [890, 300], [cx + 100, cy + 14], T.akcent);
    return { vb: [1000, 640], o };
  },
  pracka(T) {
    const voda = '#0e839e';
    let o = `<path d="M 70 560 C 140 500, 300 540, 420 520 C 520 505, 640 540, 780 518 C 880 505, 960 540, 940 566 C 860 605, 180 608, 70 560 Z" fill="${voda}"/>`;
    // nakloněná skříň s prasklinami
    o += `<g transform="rotate(-6 480 340)"><rect x="300" y="120" width="370" height="420" rx="32" fill="${CERVENA}"/><rect x="300" y="212" width="370" height="9" fill="#8b0e2b"/><rect x="515" y="148" width="112" height="38" rx="8" fill="#fff"/>`;
    o += `<path d="M 322 250 L 362 292 L 336 330 L 372 372 M 648 440 L 610 462 L 636 496 L 602 532" fill="none" stroke="${NAVY}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="478" cy="380" r="118" fill="#fff"/><circle cx="478" cy="380" r="94" fill="${NAVY}"/></g>`;
    // voda, vyražená dvířka, pero a kouř
    o += `<path d="M 420 400 C 540 390, 640 440, 700 545 L 520 548 C 500 470, 460 450, 400 440 Z" fill="${voda}"/><g fill="${voda}"><circle cx="668" cy="452" r="14"/><circle cx="716" cy="492" r="10"/><circle cx="632" cy="416" r="9"/></g>`;
    o += `<g transform="rotate(18 800 470)"><ellipse cx="800" cy="480" rx="112" ry="88" fill="${CERVENA}"/><ellipse cx="800" cy="480" rx="80" ry="60" fill="#b8eff6"/><path d="M 765 440 L 802 478 L 770 512 M 802 478 L 848 462 M 802 478 L 830 525" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    o += `<path d="M 300 176 q -40 -6 -34 -28 q 30 -4 14 -24 q -44 6 -40 -22 q 30 -10 8 -30 q -30 2 -34 -18" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/><circle cx="196" cy="42" r="21" fill="#fff" stroke="${NAVY}" stroke-width="8"/>`;
    o += `<g fill="#fff"><circle cx="520" cy="92" r="34"/><circle cx="572" cy="56" r="46"/><circle cx="634" cy="78" r="30"/><circle cx="668" cy="34" r="22"/></g>`;
    o += rucne(150, 240, ['nečekaných', '16 800 korun', 'nezaplatí skoro', 'každý pátý člověk'], T.fg, 50) + sipka([150, 420], [180, 500], [290, 455], T.fg);
    return { vb: [1000, 600], o };
  },
  nemecko(T) {
    // Eurostat une_rt_a, DE, 15–74 let (archiv Kap06-covery_2026-12-19/eurostat-nezamestnanost-DE.json)
    const D = [[2014, 4.7], [2015, 4.4], [2016, 3.9], [2017, 3.5], [2018, 3.2], [2019, 2.9], [2020, 3.6], [2021, 3.6], [2022, 3.1], [2023, 3.1], [2024, 3.5], [2025, 3.8]];
    const X = (r) => 90 + ((r - 2014) / 11) * 820, Y = (v) => 450 - v * 62;
    let o = `<line x1="60" y1="450" x2="940" y2="450" stroke="${T.fg}" stroke-width="3"/>`;
    for (const r of [2015, 2022]) o += `<line x1="${n(X(r))}" y1="${n(Y(r === 2015 ? 4.4 : 3.1))}" x2="${n(X(r))}" y2="450" stroke="${T.tlum}" stroke-width="5" stroke-dasharray="10 9"/>`;
    o += `<path d="M ${D.map(([r, v]) => `${n(X(r))} ${n(Y(v))}`).join(' L ')}" fill="none" stroke="${T.akcent}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (const [r, v] of [[2015, 4.4], [2025, 3.8]]) o += `<circle cx="${n(X(r))}" cy="${n(Y(v))}" r="17" fill="${T.akcent}" stroke="${T.bg}" stroke-width="5"/>` + text(X(r), Y(v) - 34, 52, '4 %', { c: T.akcent });
    for (const r of [2015, 2018, 2022, 2025]) o += text(X(r), 500, 34, r, { c: T.fg });
    o += rucne(325, 362, ['2015: zavedli', 'minimální mzdu'], T.fg, 46) + sipka([250, 326], [220, 292], [X(2015) + 9, 300], T.fg);
    o += rucne(800, 362, ['2022: hodně', 'ji zvedli'], T.fg, 46) + sipka([765, 326], [740, 296], [X(2022) + 9, 302], T.fg);
    return { vb: [1000, 520], o };
  },
  mzdy(T) {
    let o = sloupce(T, [
      [220, 33, NAVY, 'třetina', 'jsou na tom hůř', (x, y, r) => oblicej(x, y, r, 'smutne')],
      [500, 20, T.tlum, 'zbytek', 'zhruba stejně', (x, y, r) => oblicej(x, y, r, 'rovne')],
      [780, 47, '#044d5e', 'necelá polovina', 'polepšili si', (x, y, r) => oblicej(x, y, r, 'vesele')],
    ], { base: 500, k: 9, sirka: 220 });
    o += rucne(500, 100, ['mzdy zase rostou,', 'ale ne všem'], T.fg, 50);
    return { vb: [1000, 560], o };
  },
  papiry(T) {
    let o = `<path d="M 420 190 C 420 60, 580 60, 580 190 L 580 250 L 420 250 Z" fill="${NAVY}"/><circle cx="500" cy="160" r="66" fill="#f6d3bb"/><path d="M 434 148 C 440 70, 560 70, 566 148 C 530 130, 510 100, 500 108 C 480 130, 455 142, 434 148 Z" fill="${NAVY}"/>`;
    o += `<circle cx="478" cy="168" r="7" fill="${NAVY}"/><circle cx="522" cy="168" r="7" fill="${NAVY}"/><path d="M 478 204 Q 500 186 522 204" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>`;
    for (let i = 0; i < 11; i++) {
      const y = 510 - (i + 1) * 27, dx = ((i * 53) % 41) - 20;
      o += `<rect x="${290 + dx}" y="${y}" width="420" height="26" rx="4" fill="${i % 3 === 1 ? T.akcent : '#fff'}" stroke="${NAVY}" stroke-width="4"/>`;
    }
    for (const x of [360, 640]) o += `<circle cx="${x}" cy="214" r="24" fill="#f6d3bb" stroke="${NAVY}" stroke-width="4"/>`;
    o += rucne(850, 150, ['doložte to', 'ještě jednou'], T.fg, 54) + sipka([840, 225], [830, 300], [735, 320], T.fg);
    o += rucne(130, 300, ['a čekejte'], T.fg, 54) + sipka([150, 325], [170, 380], [265, 400], T.fg);
    return { vb: [1000, 530], o };
  },
  petiny(T) {
    let o = sloupce(T, [
      [330, 1, T.tlum, '1×', ['nejchudší', 'pětina lidí']],
      [670, 3.34, T.akcent, '3×', ['nejbohatší', 'pětina lidí'], (x, y, r) => oblicej(x, y, r, 'vesele')],
    ], { base: 450, k: 108, sirka: 250 });
    o += rucne(905, 190, ['v celé EU', 'je to skoro', '5×'], T.fg, 50) + sipka([885, 320], [870, 375], [808, 385], T.fg);
    return { vb: [1000, 562], o };
  },
  zeme(T) {
    let o = sloupce(T, [
      [210, 70, '#33b9d9', '70 %', 'USA', (x, y, r) => vlajka(x, y, r, 'us')],
      [500, 68, T.akcent, '68 %', 'Švédsko', (x, y, r) => vlajka(x, y, r, 'se')],
      [790, 59, '#ff5c4a', '59 %', 'Česko', (x, y, r) => vlajka(x, y, r, 'cz')],
    ], { base: 500, k: 5.6, sirka: 184 });
    o += rucne(880, 40, ['u nás skoro', 'šest desetin'], T.fg, 46) + sipka([950, 108], [965, 180], [892, 215], T.fg);
    return { vb: [1000, 560], o };
  },
};

// [..] v titulku = zvýrazněné slovo
const DEF = {
  'one-pager': { barvy: 'vino', tema: 'Exekuce v Česku', titulek: 'Zhruba [600 tisíc lidí] stále čelí exekucím', kresba: 'exekuce', zdroj: 'Exekutorská komora, říjen 2026' },
  '02-dluhy': { barvy: 'navy', tema: 'Dluhy v Česku', titulek: 'V oddlužení můžete vydělávat víc, a na život vám přitom [zbude míň]', kresba: 'sipky', zdroj: 'PAQ Research' },
  '03-mobilita': { barvy: 'modra', tema: 'Chudoba v Česku', titulek: 'Kdo má rodiče [se základkou], je chudý třikrát častěji než dítě vysokoškoláků', pod: 'Kolik dospělých je chudých podle vzdělání jejich rodičů', kresba: 'chudoba', zdroj: 'Eurostat' },
  '04-majetkova-koncentrace': { barvy: 'ametyst', tema: 'Majetek v Česku', titulek: 'Rovnostářské Česko? [U majetku] to neplatí', pod: '1 tečka = 1 % majetku všech domácností', kresba: 'majetek', zdroj: 'odhady World Inequality Database a PAQ Research' },
  '05-francie-majetkova-dan': { barvy: 'petrol', tema: 'Daně v Evropě', titulek: '[Francie] zrušila daň z bohatství. Slíbené investice se neukázaly', pod: 'Z majetku a kapitálu vybírá Česko 1,2 % HDP, EU v průměru 3,1 %', kresba: 'francie', zdroj: 'France Stratégie, IPP, PAQ Research' },
  '05-overili-40-procent-domacnosti': { barvy: 'zluta', tema: 'Rezervy v Česku', titulek: '[Rozbitá pračka?] Čtvrtina domácností si nemá z čeho vytvořit rezervu', pod: 'Za měsíc neodloží nic, nebo nanejvýš 250 korun na osobu', kresba: 'pracka', zdroj: 'PAQ Research a Český rozhlas 2026, ČSÚ 2025' },
  '06-nemecko-minimalni-mzda': { barvy: 'smaragd', tema: 'Mzdy v Německu', titulek: 'Vyšší minimální mzda [nevede] k vyšší nezaměstnanosti', pod: 'Nezaměstnanost v Německu v procentech', kresba: 'nemecko', zdroj: 'Eurostat, Mindestlohnkommission' },
  '07-realne-prijmy-a-dane': { barvy: 'oranzova', tema: 'Příjmy v Česku', titulek: 'Třetina domácností je na tom [hůř] než před pěti lety', pod: 'Příjem po započtení zdražování, 2026 proti roku 2021', kresba: 'mzdy', zdroj: 'PAQ Research 2026' },
  '08-davky-necerpani': { barvy: 'rubin', tema: 'Sociální dávky', titulek: 'Superdávka je [průšvih]: papíry dokola, čekání a pro mnohé méně peněz', kresba: 'papiry', zdroj: 'ČT24, Seznam Zprávy, prosinec 2026' },
  'explainer-gini': { barvy: 'more', tema: 'Příjmy v Česku', titulek: 'Nejbohatší pětina Čechů má [třikrát větší] příjem než nejchudší', kresba: 'petiny', zdroj: 'Eurostat 2025' },
  'svet-usa-vs-skandinavie': { barvy: 'noc', tema: 'Majetek ve světě', titulek: 'I v [rovnostářském Švédsku] má desetina lidí dvě třetiny majetku', pod: 'Kolik majetku drží nejbohatší desetina lidí', kresba: 'zeme', zdroj: 'World Inequality Database, 2024' },
};

S.vyrobit({ kapitola: '06-ekonomicka-nerovnost', DEF, KRESBY });
