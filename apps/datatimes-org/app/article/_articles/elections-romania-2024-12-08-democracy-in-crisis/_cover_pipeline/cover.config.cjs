// English cover set (datatimes.org): PW_PATH=<repo>/node_modules/playwright node tools/cover-generator.cjs <this file>
// Multicolour variant (every candidate in their colour, legend as the dek; Kateřina chose it on 21 Dec 2026).
// Headline and dek live in the article frontmatter (coverTitulek, coverPodtitulek).
const path = require('path');
const { svg, FORMATY } = require('../../../../../../web/app/clanek/_articles/volby-rumunsko-2024-12-08-rumunsko-volby/_cover_pipeline/motiv.cjs');

module.exports = {
  logoText: 'DataTimes.org',
  vystup: path.join(__dirname, '..', 'images'),
  kicker: { cervene: 'Context', dal: 'Romania' },
  // brandRoyalBlue.9 × brandDeepRed.9 glow, dek brandNavy.1
  barvy: { glowA: '#272a59', glowB: '#431320', glowPosA: '0% 0%', glowPosB: '100% 100%', sub: '#d2d8e9', stitek: '#de1743' },
  pro: { story: { barvy: { glowA: '#101432', glowB: '#101432', sub: '#d2d8e9', stitek: '#de1743' } } },
  og: 'siroky', ogScrim: false,
  format: { og: { t: 54, sub: 23, logo: 28 }, homepage: { t: 92 }, story: { t: 96 } },
  rozlozeni: { og: [{ prvky: ['kicker', 'titulek', 'pod'], x: 70, y: 48 }, { prvky: ['logo'], x: 70, y: 450, dole: true }] },
  motiv: { typ: 'svg', opacityOg: 1, svg: Object.fromEntries(Object.keys(FORMATY).map((k) => [k, svg(k, 'ANNULLED', true)])) },
};
