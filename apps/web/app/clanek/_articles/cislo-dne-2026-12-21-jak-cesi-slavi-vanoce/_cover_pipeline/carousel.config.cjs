// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Grafy se kreslí z data/*.json článku.
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
const path = require('path');
const cover = require('./cover.config.cjs');
const { cara, pruhy, dvojice, legenda, hodnoty, svg } = require('../../../../../../../tools/carousel-grafy.cjs');
const data = (f) => hodnoty(__dirname, f);
const tip = (titulek, pod, t = 72) => ({ cover: { ...cover, legenda: null, titulek, pod, format: { instagram: { t, sub: 34 } } } });
const vyzva = (otazka) => ({ titulek: 'Jak to máte vy?', html: `<p class="velke">${otazka}</p><p class="velke" style="color:#ffe0c7">Celý článek najdete na DataTimes.cz</p>` });
const Z = 'Zdroj: CVVM, prosinec 2026, domácnosti, které slaví Vánoce';
const zvyky = data('zvyky.json').map((r) => ({ nazev: r.k, v: r.v, t: r.t, barva: r.z === 'ano' ? '#ffcf02' : '#6267a3' }));

module.exports = { vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 470, slidy: [
  tip('Kolik domácností<br>dává pod talíř<br>rybí šupinu?', 'Tipněte si. Odpověď najdete<br>na dalších slidech.'),
  { titulek: 'Šupinu pod talíř dává<br>56&#160;% domácností', pod: 'Které vánoční zvyky udržujeme', zdroj: Z, velikost: 62, svg: svg(pruhy({ radky: zvyky, max: 100, top: 465, krok: 62, x0: 430, pismo: 29 })) },
  { titulek: 'Barborky řežou starší,<br>koledy zpívají<br>rodiny s&#160;dětmi', obsahOd: 560, velikost: 62, zdroj: 'Zdroj: CVVM, prosinec 2026',
    html: `<div class="bod"><b>●</b><div>Barborky si dává do vázy víc než polovina lidí starších 55 let a 16 % lidí ve věku 20 až 29 let.</div></div><div class="bod"><b>●</b><div>Koledy zní v 65 % domácností s dětmi a v polovině domácností bez dětí.</div></div><div class="bod"><b>●</b><div>Betlém staví 62 % římských katolíků a 32 % lidí bez vyznání.</div></div>` },
  { titulek: 'Ježíšek má důvěru<br>84&#160;% lidí, Santa 21&#160;%', pod: 'Kterým dárkonošům spíše důvěřujeme', zdroj: 'Zdroj: CVVM, prosinec 2026', velikost: 62,
    svg: svg(pruhy({ max: 100, top: 540, krok: 100, x0: 330, radky: [['Ježíšek', 84], ['Mikuláš', 82], ['anděl', 79], ['čert', 59], ['Santa Klaus', 21], ['Děda Mráz', 21]].map(([nazev, v], i) => ({ nazev, v, t: `${v} %`, barva: i ? '#6267a3' : '#ffcf02' })) })) },
  { titulek: 'Jak jsme to zjišťovali', velikost: 62, html: `<p class="velke">Čísla přebíráme z tiskové zprávy CVVM. Odpovídalo 1 003 lidí starších 15 let od 27. listopadu do 8. prosince 2026, převážně online.</p><p class="velke">Lidé mluvili za svou domácnost. Statistická chyba je u zvyků nejvýš kolem tří procentních bodů.</p>` },
  vyzva('Který zvyk držíte doma vy a který ve výčtu chybí? Napište nám do komentářů.'),
] };
