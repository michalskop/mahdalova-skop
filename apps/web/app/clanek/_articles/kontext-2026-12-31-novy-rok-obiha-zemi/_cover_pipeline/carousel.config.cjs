// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Čísla z lide.json a data/slunce.json článku.
const path = require('path');
const cover = require('./cover.config.cjs');
const { pruhy, legenda, hodnoty, svg, T } = require('../../../../../../../tools/carousel-grafy.cjs');
const { globus, LIDE, BARVY } = require('./globus.cjs');
const Z = 'Zdroj: IANA, Světová banka, GeoNames, výpočet DataTimes';
const mil = (o) => LIDE.find((l) => l.posun === o).lidi / 1e6;
const text = (m) => (m >= 1000 ? `${(m / 1000).toFixed(2).replace('.', ',')} mld.` : `${Math.round(m / 10) * 10} mil.`);
const vlna = (o, cas, kdo) => ({ o, cas, kdo, v: mil(o) });
const VLNY = [vlna(8, '17.00', 'Čína, Filipíny'), vlna(7, '18.00', 'Vietnam, Thajsko'), vlna(5.5, '19.30', 'Indie, Srí Lanka'), vlna(3, '22.00', 'Moskva, Turecko'), vlna(2, '23.00', 'Ukrajina, Egypt'), vlna(1, '0.00', 'Česko, Nigérie')];
const maxV = Math.max(...VLNY.map((x) => x.v));
const vlny = VLNY.map((r, i) => { const y = 500 + i * 112, w = r.v / maxV * 440; return T(70, y + 38, r.cas, `font-size="38" font-weight="700" fill="${BARVY.text}"`) + T(195, y + 36, r.kdo, `font-size="29" font-weight="500" fill="#d2d8e9"`)
  + `<rect x="450" y="${y}" width="${w}" height="56" rx="4" fill="${r.o === 1 ? BARVY.napred : BARVY.slavi}"/>` + (w > 200 ? T(450 + w - 16, y + 39, text(r.v), 'font-size="31" font-weight="700" fill="#101432" text-anchor="end"') : T(450 + w + 14, y + 39, text(r.v), `font-size="31" font-weight="700" fill="${BARVY.text}"`)); }).join('');
// podíl lidstva v čase
const X = (h) => 90 + (h - 10) / 25 * 900, Y = (p) => 1150 - p / 100 * 600;
let d = `M${X(10)} ${Y(0)}`, pred = 0;
LIDE.forEach((l) => { const h = 24 - l.posun; d += `L${X(h)} ${Y(pred)}L${X(h)} ${Y(l.podil)}`; pred = l.podil; });
const znacka = (h, p, s, dx, dy, kotva) => `<circle cx="${X(h)}" cy="${Y(p)}" r="12" fill="${BARVY.napred}"/>` + T(X(h) + dx, Y(p) + dy, s, `font-size="32" font-weight="700" fill="${BARVY.text}" text-anchor="${kotva}"`);
const krivka = `<path d="${d}L${X(35)} ${Y(0)}Z" fill="${BARVY.slavi}" opacity=".22"/><path d="${d}" fill="none" stroke="${BARVY.slavi}" stroke-width="7" stroke-linejoin="round"/>`
  + `<line x1="90" x2="990" y1="${Y(0)}" y2="${Y(0)}" stroke="#6267a3" stroke-width="2"/>`
  + [[11, '12.00'], [17, '18.00'], [23, 'půlnoc'], [29, '6.00'], [35, '12.00']].map(([h, s]) => T(X(h), 1192, s, `font-size="26" fill="#bcc4df" text-anchor="${h === 35 ? 'end' : 'middle'}"`)).join('')
  + znacka(16, 23.25, 'Čína 23 %', -22, 0, 'end') + znacka(18.5, 50.07, 'Indie 50 %', -22, 0, 'end') + znacka(23, 83.4, 'Česko 83 %', -22, -8, 'end') + znacka(29, 95.37, 'New York 95 %', 0, -34, 'middle');
const S = Object.fromEntries(hodnoty(__dirname, 'slunce.json').map((r) => [r.m, r.d]));
const min = (m) => { if (!S[m]) throw new Error(m); return S[m]; };
const mesta = [['Kašgar', 'Kašgar (Čína)'], ['Vigo', 'Vigo (Španělsko)'], ['Reykjavík', 'Reykjavík'], ['Madrid', 'Madrid'], ['Paříž', 'Paříž'], ['Praha', 'Praha']];
const obr = (h, lon, lat, g, cara = false, cesko = true) => svg(globus({ x: g[0], y: g[1], R: g[2], lon, lat, h, cara, cesko }));
const vlastni = (titulek, pod, t, sv) => ({ cover: { ...cover, legenda: null, titulek, pod, format: { instagram: { t, sub: 34 } } }, svg: sv });

module.exports = { vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 470, slidy: [
  vlastni('Kolik lidí<br>vstoupí do nového<br>roku dřív než&nbsp;my?', 'Tipněte si. Odpověď najdete<br>na dalším slidu.', 78, obr(0, 22, 24, [600, 1090, 480])),
  vlastni('Těsně před naší půlnocí<br>už má nový rok<br>72&nbsp;procent lidstva', 'Žlutě je rok 2027, modře ještě rok 2026', 70, obr(22.99, 45, 22, [600, 1060, 520])),
  { titulek: 'Polovinu lidstva<br>překročí nový rok v 19.30', pod: 'Podíl lidí, kteří už mají nový rok,<br>podle času v Česku', velikost: 62, zdroj: Z, svg: svg(krivka) },
  { titulek: 'Nejvíc lidí slaví v 17 hodin', pod: 'Kolika lidem začíná nový rok ve stejnou chvíli,<br>šest nejlidnatějších půlnocí podle času v Česku', velikost: 62, zdroj: Z, svg: svg(vlny) },
  { titulek: 'Půlnoc máme dvě:<br>úřední a astronomickou', velikost: 66, svg: obr(23, 15, 20, [540, 1330, 430], true), obsahOd: 440, html: `<p class="velke"><b style="color:#ffcf02">Úřední půlnoc</b><br>Hodinky ukážou 0.00. Čas určuje stát, proto v Praze i v Madridu odbije půlnoc naráz.</p><p class="velke"><b style="color:#ffcf02">Astronomická půlnoc</b><br>Slunce je přesně na opačné straně Země. V Praze přijde dvě minuty po úřední, v Madridu až 75 minut po ní.</p>` },
  { titulek: 'Ve Španělsku předběhnou<br>hodinky Slunce<br>i o hodinu a půl', pod: 'O kolik minut přijde úřední půlnoc<br>dřív než astronomická', velikost: 60, zdroj: 'Zdroj: IANA, GeoNames, výpočet DataTimes', svg: svg(pruhy({ top: 580, krok: 96, max: min('Kašgar'), radky: mesta.map(([k, nazev]) => ({ nazev, v: min(k), t: `${min(k)} min`, barva: k === 'Praha' ? BARVY.slavi : BARVY.napred })) })) },
  { titulek: 'Vancouver nově slaví<br>dřív než Seattle', velikost: 66, svg: obr(31, -112, 8, [540, 1370, 430], false, false), obsahOd: 440, html: `<p class="velke">V roce 2026 změnily nastavení hodin dvě země a čtyři části Kanady.</p><p class="velke"><b style="color:#ffcf02">Vancouver</b> si s Britskou Kolumbií nechal natrvalo letní čas. Do roku 2027 vstupuje o hodinu dřív než americký Seattle.</p><p class="velke"><b style="color:#ffcf02">Maroko</b> se naopak vrátilo k času podle Greenwiche. Neslaví s Paříží, ale s Londýnem.</p>` },
  { titulek: 'Podle čeho byste<br>řídili hodiny vy?', velikost: 66, svg: obr(16, 95, 6, [540, 1390, 430], true, false), obsahOd: 420, html: `<p class="velke">Čína má jeden čas pro celou zemi. Na jejím západě proto úřední půlnoc předběhne astronomickou skoro o tři hodiny.</p><p class="velke">Je lepší mít v celé zemi stejný čas, nebo se řídit Sluncem? Napište nám do komentářů.</p><p class="velke" style="color:#ffe0c7">Celý článek s otočným glóbem najdete na DataTimes.cz</p>` },
] };
