// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Grafy se kreslí z data/*.json článku.
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
const path = require('path');
const cover = require('./cover.config.cjs');
const { cara, pruhy, dvojice, legenda, hodnoty, svg } = require('../../../../../../../tools/carousel-grafy.cjs');
const data = (f) => hodnoty(__dirname, f);
const tip = (titulek, pod, t = 72) => ({ cover: { ...cover, legenda: null, titulek, pod, format: { instagram: { t, sub: 34 } } } });
const vyzva = (otazka) => ({ titulek: 'Jak to máte vy?', html: `<p class="velke">${otazka}</p><p class="velke" style="color:#ffe0c7">Celý článek najdete na DataTimes.cz</p>` });
const Z = 'Zdroj: ČSÚ, výpočet DataTimes';
const rada = (v) => data('minuty-kapr-rizek.json').filter((r) => r.vecere === v).map((r) => [r.rok, r.min]);
const od89 = data('minuty-od-1989.json').map((r) => [r.rok, r.min]);

module.exports = { vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 470, slidy: [
  tip('Kolik minut pracujeme<br>na kapra se salátem?', 'Suroviny pro čtyři lidi. Tipněte si,<br>odpověď najdete na dalších slidech.'),
  { titulek: 'S&#160;kaprem 69&#160;minut,<br>s&#160;řízkem 45', pod: 'Minuty práce za průměrnou čistou mzdu<br>na večeři s bramborovým salátem pro čtyři', zdroj: Z,
    svg: svg(legenda(620, 520, '#1a9fbd', 'kapr') + legenda(760, 520, '#f76800', 'vepřový řízek') + cara({ max: 120, osa: [0, 60, 120], roky: [2009, 2016, 2026], jednotka: ' min', rady: [
      { data: rada('kapr'), barva: '#1a9fbd', popisky: { 2009: { t: '97' }, 2016: { t: '102' }, 2026: { t: '69' } } },
      { data: rada('vepřový řízek'), barva: '#f76800', popisky: { 2009: { t: '81', dole: true }, 2016: { t: '81', dole: true }, 2026: { t: '45', dole: true } } }] })) },
  { titulek: 'Losos stojí dvakrát<br>víc práce než řízek', pod: 'Minuty práce a cena surovin, listopad 2026', zdroj: Z,
    svg: svg(pruhy({ max: 140, top: 580, krok: 140, vyska: 0.55, x0: 330, radky: data('minuty-hlavni-chod.json').map((r) => ({ nazev: r.nazev.replace('mražené ', ''), v: r.min, t: r.popisek, barva: r.nazev === 'kapr' ? '#ffcf02' : '#6267a3' })) })) },
  { titulek: 'V&#160;roce 1991 stál nákup<br>sedm hodin práce', pod: 'Brambory, vejce, filé, mléko, máslo a cukr:<br>minuty práce za průměrnou čistou mzdu', zdroj: Z, velikost: 62,
    svg: svg(cara({ max: 450, osa: [0, 200], roky: [1989, 2000, 2010, 2025], jednotka: ' min', rady: [{ data: od89, barva: '#ffcf02', popisky: { 1989: { t: '187', dole: true, dx: 14 }, 1991: { t: '423', kotva: 'start', dx: 26 }, 2025: { t: '77', dole: true } } }] })) },
  { titulek: 'Jak to počítáme', html: `<p class="velke">0,8 kg masa nebo ryby a bramborový salát pro čtyři, průměrné ceny ČSÚ v listopadu.</p><p class="velke">Mzda je průměrná čistá za 3. čtvrtletí 2026. Průměr zvedají vysoké platy, většina lidí proto pracuje déle. S minimální mzdou vychází kapr na dvě hodiny a 25 minut.</p>` },
  vyzva('Měli jste letos kapra, řízek, nebo něco jiného? Napište nám do komentářů.'),
] };
