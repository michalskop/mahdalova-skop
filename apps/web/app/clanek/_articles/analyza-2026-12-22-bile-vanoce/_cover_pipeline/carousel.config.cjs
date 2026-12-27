// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Grafy se kreslí z data/*.json článku.
// PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
const path = require('path');
const cover = require('./cover.config.cjs');
const { cara, pruhy, dvojice, legenda, hodnoty, svg } = require('../../../../../../../tools/carousel-grafy.cjs');
const data = (f) => hodnoty(__dirname, f);
const tip = (titulek, pod, t = 72) => ({ cover: { ...cover, legenda: null, titulek, pod, format: { instagram: { t, sub: 34 } } } });
const vyzva = (otazka, titulek) => ({ titulek, html: `<p class="velke">${otazka}</p><p class="velke" style="color:#ffe0c7">Celý článek najdete na DataTimes.cz</p>` });
const Z = 'Zdroj: ČHMÚ, výpočet DataTimes';
const roky = data('bile-vanoce-po-letech.json');
const sloupce = roky.map((r) => { const x = 70 + (r.rok - 1961) * 14.5, h = r.p * 5.6; return `<rect x="${x}" y="${1150 - h}" width="10" height="${h}" fill="${r.bile === 'ano' ? '#f8f6f0' : '#6267a3'}"/>`; }).join('')
  + [1961, 1980, 2000, 2025].map((r) => `<text x="${70 + (r - 1961) * 14.5 + 5}" y="1192" font-family="IBM Plex Sans" font-size="26" fill="#bcc4df" text-anchor="${r === 1961 ? 'start' : r === 2025 ? 'end' : 'middle'}">${r}</text>`).join('');

module.exports = { vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 470, slidy: [
  tip('Kdy měla Praha<br>naposledy bílé Vánoce?', 'Tipněte si. Odpověď najdete<br>na dalších slidech.', 70),
  { cover: { ...cover, titulek: 'Praha čeká na sníh<br>od roku 2010', pod: 'Sníh na Štědrý den na 336&nbsp;stanicích', format: { instagram: { t: 70, sub: 34 } } } },
  { titulek: 'Aspoň polovina stanic<br>měla sníh od roku 2011<br>jednou, v&#160;roce 2023', pod: 'Podíl stanic, kde na Štědrý den ležel sníh;<br>bíle roky, kdy to byla aspoň polovina', velikost: 56, zdroj: Z, svg: svg(sloupce) },
  { titulek: 'Ubylo ho i&#160;na horách', pod: 'Podíl Štědrých dnů se sněhem<br>podle nadmořské výšky', velikost: 62, zdroj: Z,
    svg: svg(legenda(85, 500, '#1a9fbd', '1961–1990') + legenda(320, 500, '#f76800', '2011–2025') + dvojice({ barvy: ['#1a9fbd', '#f76800'], radky: data('nadmorska-vyska.json').map((r) => ({ nazev: r.pasmo, a: r.p1, ta: r.t1, b: r.p2, tb: r.t2 })) })) },
  { titulek: 'Jak to počítáme', html: `<p class="velke">Bílé Vánoce jsou tam, kde 24. prosince v 7 hodin ráno leží aspoň centimetr sněhu. Vzali jsme 336 stanic ČHMÚ se skoro úplnou řadou od roku 1961.</p><p class="velke">Jednotlivý rok ani desetiletí o klimatu mnoho nevypovídá. Za 65 let ale podíl stanic se sněhem klesal v průměru o 5,7 procentního bodu za desetiletí.</p>` },
  vyzva('Ležel u vás letos na Štědrý den sníh? Napište nám do komentářů, odkud jste.', 'A&#160;co u&#160;vás?'),
] };
