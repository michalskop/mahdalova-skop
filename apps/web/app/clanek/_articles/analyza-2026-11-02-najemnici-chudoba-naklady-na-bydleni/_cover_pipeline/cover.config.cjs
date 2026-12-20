// Sada coverů „Polovina lidí ohrožených chudobou v Česku bydlí v nájmu“ – node motiv.cjs, pak z kořene repa
// PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <tento soubor>
// Titulek bere generátor z frontmatteru článku (coverTitulek).
// Motiv (motiv.cjs): dva paneláky po 100 oknech, karmínová okna = nájemníci; všichni obyvatelé 25 oken,
// ohrožení chudobou 50 oken (_data_pipeline/vystup.txt, najemnici_vsichni, najemnici_chudi; Eurostat ilc_lvho02).
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);

module.exports = {
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Bydlení', dal: 'Chudoba' },
  legenda: [[null, '1 okno = 1 % lidí'], [null, 'svítí = bydlí v nájmu']],
  logo: 'vlevo',
  barvy: { glowA: '#8b0e2b', glowPosA: '-19% 62%', glowB: '#272a59', glowPosB: '119% 38%', glowDosah: 62, kick: '#f8f6f0', kickCervena: '#ff8099', sub: '#d2d8e9', stitek: '#de1743' },
  og: 'siroky', ogScrim: false,
  rozlozeni: {
    homepage: [{ prvky: ['kicker', 'titulek', 'pod'], x: 180, y: 150, sirka: 760 }, { prvky: ['legenda'], x: 180, y: 985, dole: true }, { prvky: ['logo'], x: 180, y: 1078, dole: true }],
og: [{ prvky: ['kicker', 'titulek'], x: 70, y: 52, sirka: 500 }, { prvky: ['pod', 'logo'], x: 70, y: 584, dole: true }], // přes celou šířku (pravidlo z 11. 12. 2026)
  },
  format: { homepage: { t: 74 }, og: { t: 46, sub: 20 }, square: { t: 74 }, story: { t: 84 } },
  pro: {
    homepage: { legenda: [[null, '1 okno = 1 % lidí'], [null, 'svítí = bydlí v nájmu']] },
    og: { pod: '1 okno = 1 % lidí, svítí = bydlí v nájmu' },
  },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
