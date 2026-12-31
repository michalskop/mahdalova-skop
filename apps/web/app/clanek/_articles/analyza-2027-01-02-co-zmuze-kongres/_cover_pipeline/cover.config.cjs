// Sada coverů: node tools/cover-generator.cjs <tento soubor>. Texty jsou ve frontmatteru (coverTitulek, coverPodtitulek).
const path = require('path');
const { svg, BARVY } = require('./motiv.cjs');
const vysoky = { titulek: 'Demokraté chtějí<br>zastavit Trumpovy<br>války. K&nbsp;přehlasování<br>veta jim ale<br>chybí hlasy' };
module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Analýza', dal: 'Nový Kongres' },
  legenda: [[BARVY.dem, 'demokraté'], [BARVY.chybi, 'chybí jim'], [BARVY.rep, 'republikáni']],
  barvy: { glowA: '#272a59', glowB: '#431320', kick: '#f8f6f0', sub: '#d2d8e9', stitek: '#de1743' },
  logo: 'vlevo', og: 'siroky', ogScrim: false,
  // legenda stojí v prázdném středu půlkruhu
  rozlozeni: Object.fromEntries(Object.entries({ homepage: [180, 120, 1080, 947, 1080], og: [70, 48, 584, 850, 540], square: [70, 70, 1010, 455, 905], instagram: [70, 110, 1240, 455, 1130], story: [80, 260, 1570, 450, 1400] })
    .map(([k, [x, y, dole, lx, ly]]) => [k, [{ prvky: ['kicker', 'titulek', 'pod'], x, y }, { prvky: ['legenda'], x: lx, y: ly, dole: true }, { prvky: ['logo'], x, y: dole, dole: true }]])),
  format: { homepage: { t: 72 }, og: { t: 46 }, square: { t: 60 }, instagram: { t: 76 }, story: { t: 82 } },
  pro: { homepage: vysoky, square: { titulek: 'Demokraté chtějí zastavit<br>Trumpovy války.<br>K&nbsp;přehlasování<br>veta jim ale chybí hlasy' }, instagram: vysoky, story: vysoky },
  motiv: { typ: 'svg', opacityOg: 1, svg },
};
