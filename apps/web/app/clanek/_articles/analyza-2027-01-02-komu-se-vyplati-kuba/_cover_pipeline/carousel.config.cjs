// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Všechna čísla a tvrzení stojí v článku.
const path = require('path');
// bez pro a rozlozeni: jinak by se do slidů propsal titulek a rozvržení coveru
const cover = { ...require('./cover.config.cjs'), pro: undefined, rozlozeni: undefined };
const { ostrov, cenovka, poloha, BARVY } = require('./motiv.cjs');
const { svg, T } = require('../../../../../../../tools/carousel-grafy.cjs');
const TEXT = '#f8f6f0', POPIS = '#d2d8e9', TEAL = '#33b9d9', NAVY5 = '#6267a3';
const E = [35, 760, 1010];

// důl Moa (20,66° s. š., 74,94° z. d.)
const [mx, my] = poloha([35, 560, 1010]).P(-74.94, 20.62);
const dul = svg(ostrov([35, 560, 1010], NAVY5) + `<circle cx="${mx}" cy="${my}" r="24" fill="${BARVY.cena}" stroke="#101432" stroke-width="6"/>`
  + T(mx + 10, my - 48, 'důl Moa', `font-size="40" font-weight="700" fill="${BARVY.cena}" text-anchor="middle"`)
  + `<rect x="70" y="1030" width="465" height="90" fill="${BARVY.kuba}"/><rect x="545" y="1030" width="465" height="90" fill="${TEAL}"/>`
  + T(302, 1088, 'kubánský stát 50 %', `font-size="36" font-weight="700" fill="${TEXT}" text-anchor="middle"`) + T(777, 1088, 'Sherritt 50 %', `font-size="36" font-weight="700" fill="#101432" text-anchor="middle"`)
  + T(777, 1170, 'o 55 % firmy stojí Trumpův dárce', `font-size="28" font-weight="500" fill="${TEXT}" text-anchor="middle"`));

const osa = [['1. května', 'Trump rozšířil sankce na zahraniční firmy na Kubě'], ['květen', 'Firma Trumpova dárce se nezávazně dohodla na vstupu do Sherrittu'], ['10. prosince', 'Sherritt: konečná smlouva stále není'], ['28. prosince', 'Americké bomby dopadly na Havanu'], ['29. prosince', 'Akcie Sherrittu zdražily o 75 %']];

module.exports = {
  vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 520,
  slidy: [
    { titulek: 'Kolik Američanů a&nbsp;firem se hlásí o&nbsp;majetek, který jim Kuba zabavila?', velikost: 60, pod: 'Tipněte si. Odpověď je na dalším slidu.',
      svg: svg(ostrov(E) + cenovka(E, [670, 690, 340, 12], [-78.3, 22.35], ['KOLIK?'])) },
    { titulek: 'Skoro šest tisíc', obsahOd: 460,
      html: `<div class="cislo" style="color:${BARVY.cena}">5&nbsp;913</div><div class="popis" style="color:${TEXT};margin-bottom:70px">uznaných nároků na domy, pozemky a&nbsp;továrny</div>
        <div class="cislo" style="color:${BARVY.cena}">1,9 mld.</div><div class="popis" style="color:${TEXT}">dolarů, o které podle amerického úřadu přišli. Úroky částku od té doby znásobily.</div>`, zdroj: 'Zdroj: americká Komise pro vypořádání zahraničních nároků' },
    { titulek: 'Co Trumpova vláda po&nbsp;Kubě chtěla', velikost: 60, obsahOd: 460,
      html: `<div class="bod" style="font-size:44px"><b>●</b><div>Prodat státní podniky, propustit politické vězně a pustit na ostrov volný internet.</div></div>
        <div class="bod" style="font-size:44px"><b>●</b><div>Ropnou firmu CUPET by nejraději viděla v rukou amerických investorů.</div></div>
        <div class="bod" style="font-size:44px"><b>●</b><div>V krajní verzi plánu by se dražily i přístavy a statky.</div></div>
        <p class="male" style="color:${POPIS}">Deníky vycházejí z nejmenovaných zdrojů.</p>`, zdroj: 'Zdroj: The Wall Street Journal, Miami Herald, USA Today' },
    { titulek: 'O&nbsp;firmu s&nbsp;polovinou dolu<br>stojí Trumpův dárce', velikost: 58, pod: 'Moa dává nikl a&nbsp;kobalt, kov do baterií a&nbsp;leteckých motorů.', svg: dul, zdroj: 'Zdroj: Sherritt, CBS News' },
    { titulek: 'Sankce, nabídka, bomby', obsahOd: 420,
      html: osa.map(([d, t]) => `<div style="display:flex;gap:30px;margin-bottom:38px;font-size:34px;line-height:1.3"><div style="flex:none;width:235px;font-weight:700;color:${BARVY.cena}">${d}</div><div>${t}</div></div>`).join('')
        + `<p class="male" style="color:${POPIS}">Důkaz, že jedno vedlo k druhému, jsme nenašli.</p>`, zdroj: 'Rok 2026. Zdroj: Sherritt, Bílý dům, BNN Bloomberg' },
    { titulek: 'Ve Venezuele už<br>dohoda leží na stole', obsahOd: 520,
      html: `<div class="cislo" style="color:${BARVY.cena}">35&nbsp;%</div><div class="popis" style="color:${TEXT};margin-bottom:60px">ropné společnosti připadlo podle Bílého domu Pentagonu</div>
        <div class="cislo" style="color:${BARVY.cena}">17</div><div class="popis" style="color:${TEXT}">ložisek smí firma těžit. Jestli už převod podílu proběhl, se nám potvrdit nepodařilo.</div>`, zdroj: 'Zdroj: Bílý dům, ProPublica' },
    { titulek: 'Bombardovalo se kvůli penězům?', velikost: 60, obsahOd: 500,
      html: `<p class="velke" style="font-size:50px">Důkaz pro to nemáme. Trump sám řekl, že zásah na Kubě žádný zjevný zisk neslibuje.</p><p class="velke" style="font-size:50px">Doložit jde, co Američané po Kubě chtěli a kdo o tamní majetek stojí.</p>`, zdroj: 'Zdroj: The Wall Street Journal, Snopes' },
    { titulek: 'Komu má patřit kubánské hospodářství?', velikost: 60, obsahOd: 500,
      html: `<p class="velke" style="font-size:50px">Mají se zabavené podniky vrátit původním majitelům, nebo zůstat Kubáncům? Napište nám do komentářů.</p><p class="velke" style="font-size:50px;color:${POPIS}">Celý článek najdete na DataTimes.cz</p>` },
  ],
};
