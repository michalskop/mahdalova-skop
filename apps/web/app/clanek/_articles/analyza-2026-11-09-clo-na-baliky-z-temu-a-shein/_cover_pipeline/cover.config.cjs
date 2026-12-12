// Sada coverů – python -I -X utf8 ../_data_pipeline/grafy.py, node motiv.cjs, pak
// node tools/cover-generator.cjs <tento soubor>. Titulek a podtitulek z frontmatteru (coverTitulek / coverPodtitulek).
// Motiv (motiv.cjs): 136 balíčků = 13,6 mil. položek v červnu 2026, 26 karmínových = 2,6 mil. v září, zbytek obrysy.
const path = require('path');
const soubor = (k) => path.join(__dirname, `motiv-${k}.svg`);
module.exports = {
  // web: legenda vpravo vedle motivu, motiv vyplní celou výšku vlevo (11. 12. 2026)
  // web: legenda zjednodušená a velká, bez přepočtu na balíčky – na kartě je obrázek asi 4× menší (Kateřina 12. 12. 2026)
  web: { legendaRadek: false, legendaXY: [900, 440], legendaSirka: 560, legendaPismo: 58,
    legenda: [['#1a9fbd', 'od června ubylo<br>11 milionů'], ['#ffcf02', 'v září zbylo<br>2,6 milionu']] },
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Balíky z Číny', dal: 'Clo' },
  // brandYellow.6 září, brandTeal.5 obrysy (stejně jako motiv.cjs)
  legenda: [[null, 'Položky v zásilkách do 150 eur,<br>1 balíček = 100 000 položek'], ['#ffcf02', 'září 2026: 2,6 milionu'], ['#1a9fbd', 'ubylo od června: 11 milionů']],
  legendaPodTextem: true,
  // záře brandTeal.6 × brandTeal.8 (ne červeno-modrá: u Číny nevhodná a na homepage jí je moc, Kateřina 17. 11. 2026),
  // podtitulek brandTeal.1; balíčky dál karmínové jako „po zavedení cla“ v grafech článku
  barvy: { glowA: '#0e839e', glowB: '#044d5e', kick: '#f8f6f0', sub: '#b8eff6', stitek: '#de1743' },
  logo: 'vlevo',
  og: 'siroky', ogScrim: false,
  // OG: texty nahoře a vlevo dole, motiv vpravo dole uvnitř středního čtverce
  rozlozeni: { og: [{ prvky: ['kicker', 'titulek', 'pod'], x: 320, y: 48 }, { prvky: ['legenda', 'logo'], x: 320, y: 584, dole: true }] },
  format: { og: { t: 47 }, homepage: { t: 67 }, square: { t: 74 }, instagram: { t: 74 }, story: { t: 76 } },
  motiv: { typ: 'svg', opacityOg: 1, soubory: Object.fromEntries(['homepage', 'og', 'square', 'instagram', 'story'].map((k) => [k, soubor(k)])) },
};
