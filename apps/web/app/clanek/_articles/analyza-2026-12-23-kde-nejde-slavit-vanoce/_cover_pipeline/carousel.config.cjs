// Instagram carousel. NM=<repo>/node_modules node mapa-carousel.cjs, pak PW_PATH=<repo>/node_modules/playwright node tools/carousel-generator.cjs <tento soubor> [čísla slidů]
const fs = require('fs'), path = require('path');
const cover = require('./cover.config.cjs');
const { svg, T } = require('../../../../../../../tools/carousel-grafy.cjs');
const mapa = fs.readFileSync(path.join(__dirname, 'mapa-carousel.svg.txt'), 'utf8');
const bod = (s) => `<div class="bod" style="font-size:44px;line-height:1.35"><b>●</b><div>${s}</div></div>`;
const leg = (y, c, t) => `<circle cx="96" cy="${y}" r="13" fill="${c}"/>` + T(124, y + 10, t, 'font-size="28" fill="#f8f6f0"');
module.exports = { vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 470, slidy: [
  { cover: { ...cover, titulek: 'Která země<br>letos zakázala<br>kostým Santy?', pod: 'Tipněte si. Odpověď najdete<br>na dalším slidu.', format: { instagram: { t: 72, sub: 34 } } } },
  { titulek: 'Na Maledivách vydržel<br>zákaz pět dní', velikost: 62, zdroj: 'Zdroj: ministerstvo islámských záležitostí, BusinessToday, Eurasia Review',
    html: bod('21. prosince ministerstvo zakázalo stromky, kostýmy Santy i vánoční večírky, a to i v hotelových resortech.') + bod('26. prosince oznámilo, že oběžník vyšel bez potřebného schválení.') + bod('Nejméně tři obydlené ostrovy mezitím vyhlásily vlastní zákaz.') },
  { titulek: 'Kde se letos slavení<br>Vánoc zkomplikovalo', velikost: 62, zdroj: 'Zdroj: rešerše DataTimes, stav k 31. prosinci 2026', svg: svg(mapa + leg(1140, '#ffcf02', 'pokyn úřadů') + leg(1186, '#f76800', 'výzdoba mizela bez vysvětlení') + leg(1232, '#de1743', 'útoky, strach nebo okupace') + `<g transform="translate(560 0)">${leg(1140, '#d2d8e9', 'vraždy, vazba na Vánoce')}${T(124, 1188, 'doložená není', 'font-size="28" fill="#f8f6f0"')}</g>`) },
  { titulek: 'V Číně odvezl<br>stromek jeřáb', velikost: 62, zdroj: 'Zdroj: Human Rights in China, Taipei Times',
    html: bod('Výzdoba mizela z obchodních center v Čchung-čchingu, Šanghaji nebo Pekingu.') + bod('Obchodníci mluvili o údržbě a požární bezpečnosti.') + bod('Ústřední příkaz nikdo nezveřejnil. V několika městech přišli místní úředníci osobně.') },
  { titulek: 'V Íránu rozhoduje,<br>jakým jazykem<br>se modlíte', obsahOd: 560, velikost: 62, zdroj: 'Zdroj: britské ministerstvo vnitra, Article 18',
    html: bod('Arméni a Asyřané mají kostely i poslance a slavit smějí.') + bod('Bohoslužby v perštině úřady nepovolují. Lidem, kteří ke křesťanství přestoupili, hrozí dva až pět let vězení.') + bod('Za rok 2025 napočítala organizace Article 18 zatčených křesťanů 254, o rok dřív 139.') },
  { titulek: 'Jak jsme to zjišťovali', velikost: 62, html: '<p class="velke">Vyšli jsme ze soupisu zemí spolku Libera Mondo a každé tvrzení ověřili v původních zdrojích.</p><p class="velke">O zemích, kde nezávislí novináři pracovat nemohou, píšou hlavně exilové a lidskoprávní organizace. Výčet proto není úplný.</p>' },
  { titulek: 'Co vás překvapilo?', html: '<p class="velke">Zažili jste Vánoce v zemi, kde se slavit nesmějí? Napište nám do komentářů.</p><p class="velke" style="color:#ffe0c7">Celý článek najdete na DataTimes.cz</p>' },
] };
