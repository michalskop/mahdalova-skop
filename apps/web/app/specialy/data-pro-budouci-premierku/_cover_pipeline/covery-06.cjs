// Covery kapitoly 6 Ekonomická nerovnost (19. 12. 2026).
// Inspirace KATAPULT a schválené covery Poslankyně: světlé pozadí, silný titulek se zvýrazněným slovem, jedna velká kresba,
// lidé s obličejem, popisek přímo u tvaru, ploché barvy bez přechodů.
// node covery-06.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '06-ekonomicka-nerovnost');

const NAVY = '#101432', ZLU = '#ffcf02', KREM = '#fdfbf6', PANEL = '#f1eadc', PANEL2 = '#e8dcc6';
const CERVENA = '#de1743', FIALOVA = '#70227d', FIALOVA_SV = '#9b59ab', MODRA = '#2b6fd6', ZELENA = '#1f8a5b';
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('viewBox="-8 -8 716 716"', 'viewBox="-4 -4 548 701"')
  .replace('<svg ', '<svg style="height:100%;width:100%;transform:scaleX(-1)" ');

const typo = (s) => s
  .replace(/(^|[\s>])([vkszouaiVKSZOUAI]) /g, '$1$2&nbsp;')
  .replace(/([A-Za-zÁ-ž]) (\d)/g, '$1&nbsp;$2')
  .replace(/(\d) (%|tisíc|mil\.|mld\.)/g, '$1&nbsp;$2');

const FM = {
  homepage: { W: 1500, H: 1200, m: 180, top: 50, bot: 50, head: 110, hl: 42, kick: 21, t: 76, sub: 33, dt: 46, rect: 530, rectE: [0, 200, 1500, 1180] },
  square: { W: 1080, H: 1080, m: 70, top: 36, bot: 36, head: 90, hl: 34, kick: 19, t: 60, sub: 27, dt: 38, rect: 400, rectE: [0, 260, 1080, 1060] },
  instagram: { W: 1080, H: 1350, m: 70, top: 76, bot: 80, head: 100, hl: 36, kick: 20, t: 66, sub: 30, dt: 40, rect: 540, rectE: [0, 380, 1080, 1330] },
  story: { W: 1080, H: 1920, m: 80, top: 260, bot: 340, head: 115, hl: 40, kick: 22, t: 80, sub: 36, dt: 44, rect: 700, rectE: [0, 520, 1080, 1700] },
};

// ---------- kreslicí prvky (virtuální plátno 1000 × 560, pak se přizpůsobí ploše) ----------
const n = (v) => v.toFixed(1);
const text = (x, y, t, { a = 'middle', c = NAVY, s = 34, w = 700 } = {}) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="${w}" font-size="${s}" fill="${c}">${t}</text>`;
const rect = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" ${extra}/>`;
const cara = (d, c, sw, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const tvar = (d, c, extra = '') => `<path d="${d}" fill="${c}" ${extra}/>`;
const kruh = (x, y, r, c, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}" ${extra}/>`;

// kreslený člověk: x = střed, y = spodek, h = výška
function clovek(x, y, h, { triko = MODRA, vlasy = '#3a2314', uces = 'kratke', kuze = '#f6d3bb', nalada = 'rovne', helma = '' } = {}) {
  const r = h * 0.19, cy = y - h + r + h * 0.04, ky = cy + r * 0.82, w = h * 0.66;
  let o = '';
  if (uces === 'dlouhe') o += tvar(`M ${n(x - r * 1.22)} ${n(cy + r * 1.15)} C ${n(x - r * 1.45)} ${n(cy - r * 1.7)}, ${n(x + r * 1.45)} ${n(cy - r * 1.7)}, ${n(x + r * 1.22)} ${n(cy + r * 1.15)} Z`, vlasy);
  o += rect(x - r * 0.34, cy + r * 0.6, r * 0.68, r * 0.7, kuze);
  o += tvar(`M ${n(x - w / 2)} ${n(y)} C ${n(x - w / 2)} ${n(ky + h * 0.02)}, ${n(x - w * 0.3)} ${n(ky)}, ${n(x)} ${n(ky + h * 0.03)} C ${n(x + w * 0.3)} ${n(ky)}, ${n(x + w / 2)} ${n(ky + h * 0.02)}, ${n(x + w / 2)} ${n(y)} Z`, triko);
  o += kruh(x, cy, r, kuze);
  if (uces === 'drdol') o += kruh(x, cy - r * 1.12, r * 0.4, vlasy);
  if (uces !== 'holy') o += tvar(`M ${n(x - r * 1.03)} ${n(cy - r * 0.05)} C ${n(x - r * 1.1)} ${n(cy - r * 1.45)}, ${n(x + r * 1.1)} ${n(cy - r * 1.45)}, ${n(x + r * 1.03)} ${n(cy - r * 0.05)} C ${n(x + r * 0.55)} ${n(cy - r * 0.2)}, ${n(x + r * 0.2)} ${n(cy - r * 0.75)}, ${n(x + r * 0.05)} ${n(cy - r * 0.68)} C ${n(x - r * 0.3)} ${n(cy - r * 0.4)}, ${n(x - r * 0.7)} ${n(cy - r * 0.2)}, ${n(x - r * 1.03)} ${n(cy - r * 0.05)} Z`, vlasy);
  if (helma) o += tvar(`M ${n(x - r * 1.15)} ${n(cy - r * 0.4)} C ${n(x - r * 1.1)} ${n(cy - r * 1.75)}, ${n(x + r * 1.1)} ${n(cy - r * 1.75)}, ${n(x + r * 1.15)} ${n(cy - r * 0.4)} Z`, helma) + rect(x - r * 1.35, cy - r * 0.52, r * 2.7, r * 0.26, helma, 3);
  o += kruh(x - r * 0.36, cy + r * 0.12, r * 0.09, NAVY) + kruh(x + r * 0.36, cy + r * 0.12, r * 0.09, NAVY);
  const my = cy + r * 0.52, dy = nalada === 'vesele' ? r * 0.34 : nalada === 'smutne' ? -r * 0.3 : 0;
  o += cara(`M ${n(x - r * 0.33)} ${n(my - dy * 0.3)} Q ${n(x)} ${n(my + dy)} ${n(x + r * 0.33)} ${n(my - dy * 0.3)}`, NAVY, n(Math.max(2, r * 0.1)));
  return o;
}
function mince(x, y, r, znak = '', barva = ZLU) {
  return kruh(x, y, r, barva, `stroke="#8a6a00" stroke-width="${n(r * 0.09)}"`) + kruh(x, y, r * 0.72, 'none', `stroke="#8a6a00" stroke-width="${n(r * 0.05)}" opacity=".55"`) + (znak ? text(x, y + r * 0.26, znak, { s: r * 0.74, c: NAVY }) : '');
}
function bankovky(x, y, w, k, barva = ZELENA) {
  let o = ''; const h = w * 0.3;
  for (let i = 0; i < k; i++) { const yy = y - i * (h * 0.62); o += rect(x - w / 2, yy - h, w, h, barva, 6, `stroke="${KREM}" stroke-width="3"`) + kruh(x, yy - h / 2, h * 0.22, 'none', `stroke="${KREM}" stroke-width="3"`); }
  return o;
}
function obalka(x, y, w, uhel = 0) {
  const h = w * 0.66;
  return `<g transform="rotate(${uhel} ${n(x)} ${n(y)})">` + rect(x - w / 2, y - h / 2, w, h, CERVENA, 5, `stroke="${KREM}" stroke-width="3"`) + cara(`M ${n(x - w / 2 + 4)} ${n(y - h / 2 + 4)} L ${n(x)} ${n(y + h * 0.06)} L ${n(x + w / 2 - 4)} ${n(y - h / 2 + 4)}`, KREM, 3) + text(x, y + h * 0.4, '§', { s: h * 0.42, c: KREM }) + '</g>';
}
function sipka(x1, y1, x2, y2, c, sw = 16) {
  const a = Math.atan2(y2 - y1, x2 - x1), l = sw * 2.3;
  return cara(`M ${n(x1)} ${n(y1)} L ${n(x2 - Math.cos(a) * l * 0.6)} ${n(y2 - Math.sin(a) * l * 0.6)}`, c, sw) + tvar(`M ${n(x2)} ${n(y2)} L ${n(x2 - l * Math.cos(a - 0.6))} ${n(y2 - l * Math.sin(a - 0.6))} L ${n(x2 - l * Math.cos(a + 0.6))} ${n(y2 - l * Math.sin(a + 0.6))} Z`, c);
}
function bublina(x, y, radky, { s = 34, ocas = -1, bg = '#ffffff', c = NAVY } = {}) {
  const w = Math.max(...radky.map((t) => t.length)) * s * 0.58 + s * 1.2, h = radky.length * s * 1.2 + s * 0.6;
  let o = tvar(`M ${n(x + ocas * w * 0.2)} ${n(y + h - 3)} L ${n(x + ocas * w * 0.42)} ${n(y + h + 34)} L ${n(x + ocas * w * 0.02)} ${n(y + h - 3)} Z`, bg) + rect(x - w / 2, y, w, h, bg, 18);
  radky.forEach((t, i) => { o += text(x, y + s * 1.15 + i * s * 1.2, t, { s, c }); });
  return o;
}

// ---------- scény ----------
const SCENY = {
  // 4 lidé, 3 z nich s víc obálkami
  exekuce() {
    let o = rect(0, 0, 735, 455, PANEL, 22) + rect(765, 0, 235, 455, PANEL2, 22);
    const L = [[130, 'kratke', '#3a2314', FIALOVA], [368, 'dlouhe', '#7a3b12', MODRA], [605, 'holy', '#3a2314', ZELENA], [882, 'drdol', '#3a2314', '#6b6f8f']];
    L.forEach(([x, uces, vlasy, triko], i) => {
      o += clovek(x, 455, 310, { triko, vlasy, uces, nalada: 'smutne' });
      if (i < 3) o += obalka(x - 62, 370, 100, -18) + obalka(x + 58, 376, 100, 16) + obalka(x, 402, 112, -3);
      else o += obalka(x, 396, 112, -3);
    });
    o += text(367, 520, '3 ze 4 mají exekucí víc', { s: 46, c: CERVENA });
    o += text(882, 520, 'jen jednu', { s: 40 });
    return o;
  },
  // vyděláte víc, na život zbude míň
  opak() {
    let o = rect(0, 0, 485, 470, PANEL, 22) + rect(515, 0, 485, 470, PANEL, 22);
    o += text(242, 62, 'výplata', { s: 46 }) + text(757, 62, 'na život', { s: 46 });
    o += bankovky(175, 440, 190, 6);
    o += sipka(375, 400, 375, 120, ZELENA, 34);
    // peněženka se dvěma mincemi a smutný člověk
    o += clovek(680, 470, 320, { triko: CERVENA, nalada: 'smutne', uces: 'dlouhe', vlasy: '#7a3b12' });
    o += rect(596, 370, 170, 108, '#7a4a26', 14) + rect(596, 370, 170, 34, '#5d3619', 14) + kruh(738, 432, 13, ZLU) + mince(640, 362, 26) + mince(692, 366, 22);
    o += sipka(910, 120, 910, 400, CERVENA, 34);
    o += text(242, 530, 'roste', { s: 48, c: ZELENA }) + text(757, 530, 'klesá', { s: 48, c: CERVENA });
    return o;
  },
  // 10 ze 100 vs 3 ze 100
  puvod() {
    let o = rect(0, 70, 610, 390, PANEL, 22) + rect(640, 70, 360, 390, PANEL, 22);
    o += text(305, 50, 'rodiče se základní školou', { s: 34 }) + text(820, 50, 'rodiče vysokoškoláci', { s: 34 });
    for (let i = 0; i < 10; i++) o += clovek(80 + (i % 5) * 113, 262 + Math.floor(i / 5) * 198, 172, { triko: CERVENA, nalada: 'smutne', uces: ['kratke', 'dlouhe', 'drdol', 'holy', 'kratke'][(i + Math.floor(i / 5)) % 5] });
    for (let i = 0; i < 3; i++) o += clovek(712 + i * 108, 460, 172, { triko: '#6b6f8f', nalada: 'smutne', uces: ['dlouhe', 'kratke', 'drdol'][i] });
    o += text(305, 525, 'chudých 10 ze 100', { s: 46, c: CERVENA }) + text(820, 525, 'chudí 3 ze 100', { s: 40 });
    return o;
  },
  // jeden má 6 mincí z 10, devět lidí se dělí o zbytek
  majetek() {
    let o = rect(0, 0, 430, 440, PANEL2, 22) + rect(460, 0, 540, 440, PANEL, 22);
    o += clovek(115, 440, 280, { triko: FIALOVA, nalada: 'vesele', uces: 'kratke' });
    for (let i = 0; i < 6; i++) o += mince(262 + (i % 2) * 100, 372 - Math.floor(i / 2) * 104, 49, '');
    for (let i = 0; i < 9; i++) o += clovek(530 + (i % 5) * 98 + (i > 4 ? 49 : 0), i > 4 ? 440 : 322, 150, { triko: ['#6b6f8f', MODRA, ZELENA][i % 3], uces: ['kratke', 'dlouhe', 'drdol', 'holy'][i % 4], nalada: 'rovne' });
    for (let i = 0; i < 4; i++) o += mince(580 + i * 100, 95, 46);
    o += text(215, 500, 'jeden z deseti', { s: 40 }) + text(215, 548, '6 korun z 10', { s: 48, c: FIALOVA });
    o += text(730, 500, 'devět z deseti', { s: 40 }) + text(730, 548, '4 koruny z 10', { s: 48 });
    return o;
  },
  // Francie: továrna beze změny, dividendy nahoru
  francie() {
    let o = rect(0, 0, 485, 470, PANEL, 22) + rect(515, 0, 485, 470, PANEL2, 22);
    o += text(242, 60, 'investice do firem', { s: 38 }) + text(757, 60, 'nejbohatším zůstalo víc', { s: 38 });
    // továrna
    o += rect(95, 250, 290, 170, '#6b6f8f') + tvar('M 95 250 L 95 190 L 170 250 L 170 190 L 245 250 L 245 190 L 320 250 Z', '#6b6f8f') + rect(335, 170, 46, 90, '#4a4e6e');
    for (let i = 0; i < 4; i++) o += rect(118 + i * 66, 300, 40, 46, KREM, 4);
    o += kruh(370, 142, 18, '#c9c6d8') + kruh(398, 122, 24, '#c9c6d8');
    // peníze zůstaly nejbohatším
    o += clovek(640, 440, 250, { triko: FIALOVA, nalada: 'vesele' });
    for (let i = 0; i < 6; i++) o += mince(790, 410 - i * 34, 38);
    for (let i = 0; i < 9; i++) o += mince(890, 410 - i * 34, 38);
    o += text(242, 530, 'beze změny', { s: 46, c: CERVENA });
    o += text(757, 530, '−3 mld. eur ročně pro stát', { s: 40, c: CERVENA });
    return o;
  },
  // rozbitá pračka, prázdná sklenice, člověk
  pracka() {
    let o = rect(0, 0, 1000, 500, PANEL, 22);
    o += rect(110, 165, 290, 315, '#ffffff', 16, `stroke="${NAVY}" stroke-width="8"`) + cara('M 112 240 L 398 240', NAVY, 8) + kruh(160, 202, 17, CERVENA) + rect(300, 188, 72, 28, NAVY, 6);
    o += kruh(255, 362, 86, '#bcd4ee', `stroke="${NAVY}" stroke-width="9"`) + cara('M 232 290 L 262 345 L 236 372 L 278 436', NAVY, 8);
    o += kruh(215, 118, 27, '#b9b5c9') + kruh(252, 90, 36, '#b9b5c9') + kruh(300, 108, 24, '#b9b5c9');
    o += tvar('M 60 482 C 90 452, 180 466, 250 474 C 330 484, 440 462, 470 488 C 380 510, 120 508, 60 482 Z', MODRA);
    o += clovek(610, 500, 330, { triko: CERVENA, nalada: 'smutne', uces: 'drdol' });
    o += bublina(610, 12, ['A z čeho?'], { s: 40, ocas: 0 });
    // prázdná sklenice na úspory
    o += rect(800, 270, 130, 210, 'none', 26, `stroke="${NAVY}" stroke-width="8"`) + rect(815, 245, 100, 30, NAVY, 6) + text(865, 372, 'skoro', { s: 34, c: CERVENA }) + text(865, 414, 'nic', { s: 40, c: CERVENA });
    o += text(865, 232, 'úspory', { s: 34 });
    return o;
  },
  // Německo: mzda nahoru, pracovníků stejně
  nemecko() {
    let o = rect(0, 0, 485, 480, PANEL, 22) + rect(515, 0, 485, 480, PANEL2, 22);
    o += text(242, 58, '2015', { s: 44 }) + text(757, 58, 'dnes', { s: 44 });
    o += mince(242, 180, 66, '€') + mince(757, 180, 108, '€');
    for (let i = 0; i < 4; i++) { const u = ['kratke', 'dlouhe', 'holy', 'drdol'][i];
      o += clovek(80 + i * 108, 480, 160, { triko: MODRA, uces: u, helma: ZLU, nalada: 'vesele' });
      o += clovek(595 + i * 108, 480, 160, { triko: MODRA, uces: u, helma: ZLU, nalada: 'vesele' }); }
    o += sipka(380, 190, 615, 150, ZELENA, 18) + text(500, 255, 'mzda ↑', { s: 34, c: ZELENA });
    o += text(500, 545, 'lidí v práci neubylo', { s: 50 });
    return o;
  },
  // 9 domácností: 3 hůř, 2 stejně, 4 lépe
  tvare() {
    let o = rect(0, 0, 325, 440, PANEL2, 22) + rect(350, 0, 220, 440, PANEL, 22) + rect(595, 0, 405, 440, PANEL, 22);
    const rad = (xs, ys, t, nal) => xs.map((x, i) => clovek(x, ys[i], 190, { triko: t, nalada: nal, uces: ['dlouhe', 'kratke', 'drdol', 'holy'][i % 4] })).join('');
    o += rad([92, 232, 162], [222, 222, 432], CERVENA, 'smutne') + rad([460, 460], [222, 432], '#8a8da8', 'rovne') + rad([695, 895, 695, 895], [222, 222, 432, 432], ZELENA, 'vesele');
    o += text(162, 505, 'hůř', { s: 56, c: CERVENA }) + text(460, 505, 'stejně', { s: 40 }) + text(797, 505, 'lépe', { s: 56, c: ZELENA });
    return o;
  },
  // superdávka: člověk za horou papírů
  papiry() {
    let o = rect(0, 0, 1000, 500, PANEL, 22);
    o += clovek(470, 440, 330, { triko: CERVENA, nalada: 'smutne', uces: 'dlouhe', vlasy: '#7a3b12' });
    const stoh = (x, k, sirka) => { let s = ''; for (let i = 0; i < k; i++) s += rect(x - sirka / 2 + ((i * 37) % 23) - 11, 470 - (i + 1) * 26, sirka, 24, '#ffffff', 3, `stroke="${NAVY}" stroke-width="4"`) + cara(`M ${n(x - sirka / 3)} ${n(458 - i * 26)} L ${n(x + sirka / 4)} ${n(458 - i * 26)}`, '#9a97ab', 4); return s; };
    o += stoh(170, 13, 210) + stoh(335, 7, 190);
    // obrazovka s chybou
    o += rect(690, 150, 270, 210, NAVY, 16) + rect(706, 166, 238, 178, '#ffffff', 6) + text(825, 222, 'Jenda', { s: 40 }) + kruh(825, 285, 36, CERVENA) + text(825, 301, '!', { s: 50, c: KREM }) + rect(800, 360, 50, 70, NAVY) + rect(750, 424, 150, 22, NAVY, 8);
    o += bublina(690, 14, ['Doložte to znovu.'], { s: 36, ocas: 1 });
    o += tvar('M 40 470 L 960 470 L 960 500 L 40 500 Z', '#7a4a26');
    return o;
  },
  // nejchudší pětina 1 balíček, nejbohatší 3
  prijmy() {
    let o = rect(0, 0, 420, 450, PANEL, 22) + rect(450, 0, 550, 450, PANEL2, 22);
    o += clovek(125, 450, 290, { triko: '#6b6f8f', nalada: 'rovne', uces: 'dlouhe' }) + bankovky(310, 440, 150, 3);
    o += clovek(590, 450, 290, { triko: FIALOVA, nalada: 'vesele' }) + bankovky(800, 440, 190, 10);
    o += text(210, 505, 'nejchudší pětina', { s: 40 }) + text(725, 505, 'nejbohatší pětina', { s: 40, c: FIALOVA });
    o += text(210, 555, '1×', { s: 52 }) + text(725, 555, 'více než 3×', { s: 52, c: FIALOVA });
    return o;
  },
  // tři země: z 10 mincí patří nejbohatší desetině 7 / 7 / 6
  zeme() {
    let o = '';
    [['USA', 7, '70 %'], ['Švédsko', 7, '68 %'], ['Česko', 6, '59 %']].forEach(([z, k, p], r) => {
      const y = 92 + r * 170;
      o += rect(0, y - 72, 1000, 150, r === 1 ? PANEL2 : PANEL, 22);
      o += text(30, y + 16, z, { a: 'start', s: 46 });
      for (let i = 0; i < 10; i++) o += mince(262 + i * 62, y + 2, 28, '', i < k ? FIALOVA_SV : '#e4e0d3');
      o += text(920, y + 20, p, { s: 54, c: FIALOVA });
    });
    o += text(560, 555, 'fialové mince = patří nejbohatší desetině', { s: 34, c: FIALOVA });
    return o;
  },
};
const svg = (w, h, inner) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">${inner}</svg>`;
function scena(w, h, id) {
  const sc = Math.min(w / 1000, h / 564), ox = (w - 1000 * sc) / 2, oy = (h - 564 * sc) / 2;
  return svg(w, h, `<g transform="translate(${n(ox)} ${n(oy)}) scale(${sc.toFixed(4)})">${SCENY[id]()}</g>`);
}

// ---------- zadání coverů ----------
const DEF = {
  'one-pager': { rubrika: 'Přehled', zbarva: CERVENA, zvyraz: '600 tisíc lidí', scena: 'exekuce', titulek: 'Zhruba 600 tisíc lidí stále čelí exekucím', pod: 'Tři čtvrtiny z nich mají víc než jednu', zdroj: 'Exekutorská komora 2026' },
  '02-dluhy': { zbarva: CERVENA, zvyraz: 'zbude míň', scena: 'opak', titulek: 'V oddlužení můžete vydělat víc, a na život vám přitom zbude míň', pod: 'Z přidaných peněz jdou dvě třetiny věřitelům a k tomu může klesnout dávka', zdroj: 'PAQ Research' },
  '03-mobilita': { zbarva: CERVENA, zvyraz: 'třikrát častěji', scena: 'puvod', titulek: 'Kdo má rodiče se základkou, je chudý třikrát častěji než dítě vysokoškoláků', pod: 'Srovnání dospělých v Česku podle vzdělání jejich rodičů', zdroj: 'Eurostat' },
  '04-majetkova-koncentrace': { zbarva: FIALOVA, zvyraz: 'U majetku to neplatí', scena: 'majetek', titulek: 'Rovnostářské Česko? U majetku to neplatí', pod: 'Nejbohatší desetina drží podle odhadů šest až sedm z každých deseti korun', zdroj: 'PAQ Research, WID' },
  '05-francie-majetkova-dan': { rubrika: 'Evropa', zbarva: CERVENA, zvyraz: 'se neukázaly', scena: 'francie', titulek: 'Francie zrušila daň z bohatství. Slíbené investice do firem se neukázaly', pod: 'Peníze zůstaly nejbohatším a stát přichází zhruba o tři miliardy eur ročně', zdroj: 'France Stratégie, IPP' },
  '05-overili-40-procent-domacnosti': { zbarva: CERVENA, zvyraz: 'skoro nic neodloží', scena: 'pracka', titulek: 'Čtvrtina domácností si skoro nic neodloží. Rozbitá pračka pak může znamenat dluh', pod: 'Skoro pětina lidí by z vlastního nezaplatila nečekaný výdaj 16 800 korun', zdroj: 'PAQ Research, ČSÚ 2026' },
  '06-nemecko-minimalni-mzda': { rubrika: 'Komparace', zbarva: ZELENA, zvyraz: 'nevede', scena: 'nemecko', titulek: 'Německá zkušenost: vyšší minimální mzda nevede k vyšší nezaměstnanosti', pod: 'Od roku 2015 ji zvedli o dvě třetiny', zdroj: 'Mindestlohnkommission' },
  '07-realne-prijmy-a-dane': { zbarva: CERVENA, zvyraz: 'hůř', scena: 'tvare', titulek: 'Třetina domácností je na tom hůř než před pěti lety', pod: 'Po zdražení si koupí míň než v roce 2021, i když mzdy zase rostou', zdroj: 'PAQ Research 2026' },
  '08-davky-necerpani': { zbarva: CERVENA, zvyraz: 'průšvih', scena: 'papiry', titulek: 'Superdávka je průšvih: papíry dokola, čekání a pro mnohé méně peněz', pod: 'Z ministerstva odešli dva lidé, kteří ji měli na starosti', zdroj: 'ČT24, Seznam Zprávy, prosinec 2026' },
  'explainer-gini': { rubrika: 'Explainer', zbarva: FIALOVA, zvyraz: 'třikrát větší', scena: 'prijmy', titulek: 'Nejbohatší pětina Čechů má třikrát větší příjem než nejchudší', pod: 'V Evropské unii skoro pětkrát. U majetku ale Česko tak rovné není', zdroj: 'Eurostat 2025' },
  'svet-usa-vs-skandinavie': { rubrika: 'Svět', zbarva: FIALOVA, zvyraz: 'dvě třetiny majetku', scena: 'zeme', titulek: 'I v rovném Švédsku má desetina lidí dvě třetiny majetku', pod: 'Rovné platy na to nestačí. V Česku jde o šest z deseti korun', zdroj: 'World Inequality Database 2024' },
};

// ---------- sestavení stránky ----------
function coverHtml(F, d) {
  const { W, H, m } = F;
  const tz = d.titulek.length > 62 ? 0.9 : d.titulek.length > 45 ? 0.97 : 1.08;
  const bile = d.zbarva === ZLU ? NAVY : '#fff';
  const zvyr = typo(d.titulek).replace(typo(d.zvyraz), `<span style="background:${d.zbarva};color:${bile};padding:0 .16em;border-radius:.12em;-webkit-box-decoration-break:clone;box-decoration-break:clone">${typo(d.zvyraz)}</span>`);
  return `<div id="cv" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${KREM};font-family:'IBM Plex Sans',Arial,sans-serif;color:${NAVY};display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.72}px">
      <div style="height:${F.head * 0.72}px;width:${F.head * 0.72 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl * 0.82}px/1.05 'IBM Plex Serif',Georgia,serif;color:${FIALOVA};white-space:nowrap">Data pro budoucí premiérku</div>
      <div style="margin-left:auto;font:600 ${F.kick * 0.9}px 'IBM Plex Sans';letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;color:#5b5e78">${d.rubrika || 'Analýza'} · 06 Nerovnost</div>
    </div>
    <div style="margin-top:${F.head * 0.28}px;font:800 ${F.t * tz * 0.96}px/1.28 'Archivo','IBM Plex Sans',sans-serif;letter-spacing:-.01em;flex:none;text-wrap:balance">${zvyr}</div>
    <div id="sub" style="margin-top:${F.t * 0.28}px;font:600 ${F.sub}px/1.3 'IBM Plex Sans';color:#3d4060;flex:none;text-wrap:balance">${typo(d.pod)}</div>
    <div style="position:absolute;right:${m}px;bottom:${F.bot}px;font:500 ${F.dt * 0.58}px 'IBM Plex Sans';color:#5b5e78">Zdroj: ${d.zdroj}</div>
    <div id="motiv" style="position:absolute;left:${m}px;top:${F.rect}px;width:${W - 2 * m}px;height:${H - F.bot - F.dt * 1.4 - 14 - F.rect}px"></div>
    <div style="position:absolute;left:${m}px;bottom:${F.bot}px;display:flex;align-items:center;gap:12px;font:700 ${F.dt}px 'IBM Plex Serif',Georgia,serif"><span style="width:${F.dt * 1.4}px;height:${F.dt * 1.4}px;display:block">${donut}</span>DataTimes.cz</div>
  </div>`;
}

(async () => {
  const [, , which = 'all', ...fm] = process.argv;
  const ids = which === 'all' ? Object.keys(DEF) : which.split(',');
  const formats = fm.length ? fm : ['homepage', 'square', 'og', 'instagram', 'story'];
  const b = await chromium.launch({ channel: 'msedge' });
  for (const id of ids) {
    const d = DEF[id];
    if (!d) throw new Error('Neznámé id ' + id);
    const dir = path.join(OUTROOT, id);
    fs.mkdirSync(dir, { recursive: true });
    for (const fmt of formats) {
      const og = fmt === 'og';
      const F = FM[og ? 'square' : fmt];
      const W = og ? 1200 : F.W, H = og ? 630 : F.H;
      const inner = coverHtml(F, d);
      const wrap = og
        ? `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#fdfbf6"><div style="position:absolute;left:285px;top:0;width:630px;height:630px;overflow:hidden"><div style="transform:scale(${630 / 1080});transform-origin:0 0">${inner}</div></div></div>`
        : inner;
      const html = `<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,700;1,400&family=IBM+Plex+Sans:wght@500;600;700&family=Archivo:wght@800&display=swap" rel="stylesheet"><style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}</style></head><body>${wrap}</body></html>`;
      const pg = await b.newPage({ viewport: { width: W, height: H } });
      await pg.setContent(html, { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      const box = await pg.evaluate(() => {
        const m = document.querySelector('#motiv'), sub = document.querySelector('#sub');
        const bottom = sub.offsetTop + sub.offsetHeight + 18, end = m.offsetTop + m.offsetHeight;
        m.style.top = bottom + 'px'; m.style.height = (end - bottom) + 'px';
        return [m.offsetWidth, m.offsetHeight];
      });
      await pg.evaluate((h) => { document.querySelector('#motiv').innerHTML = h; }, scena(Math.floor(box[0]), Math.floor(box[1]), d.scena));
      await pg.waitForTimeout(250);
      const file = path.join(dir, og ? 'cover-og.jpg' : `cover-${fmt}.png`);
      for (let t = 0; ; t++) { try { const buf = await pg.screenshot(file.endsWith('.jpg') ? { type: 'jpeg', quality: 88 } : {}); fs.writeFileSync(file, buf); break; } catch (e) { if (t >= 5) throw e; await new Promise((r) => setTimeout(r, 1500)); } }
      await pg.close();
      console.log(path.relative(REPO, file), `${W}×${H}`);
    }
  }
  await b.close();
})();
