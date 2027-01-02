// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Všechna čísla a tvrzení stojí v článku.
const path = require('path'), fs = require('fs');
// bez pro a rozlozeni: jinak by se do slidů propsal titulek a rozvržení coveru
const cover = { ...require('./cover.config.cjs'), pro: undefined, rozlozeni: undefined };
const { ostrov, cenovka, BARVY } = require('./motiv.cjs');
const { svg } = require('../../../../../../../tools/carousel-grafy.cjs');
const TEXT = '#f8f6f0', POPIS = '#d2d8e9';
const E = [35, 760, 1010];

// Dvojice „mapa poodjede a odkryje popisku“ (vybrala Kateřina 2. 1. 2027): nejdřív spustit panorama.cjs,
// které vykreslí oba slidy z jednoho obrazu; tady se jen vloží přes celou plochu (bez titulku a loga).
const panorama = (n) => ({ titulek: '&nbsp;', html: `<img alt="" style="position:fixed;left:0;top:0;width:1080px;height:1350px;z-index:99" src="data:image/png;base64,${
  fs.readFileSync(path.join(__dirname, '..', 'social', 'carousel-panorama', `0${n}.png`)).toString('base64')}">` });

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
    panorama(1), panorama(2),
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
