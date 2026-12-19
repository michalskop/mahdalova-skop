// Covery kapitoly 1 Demografie (28. 10. 2026) – jeden jednoduchý systém pro všech deset dlaždic a všechny formáty.
//   hlavička: velké logo speciálu (hlava s tečkami) + „Data pro budoucí premiérku“
//   štítek, VELKÝ titulek (hlavní sdělení článku), podtitulek, JEDEN motiv z čísel článku, logo DataTimes.cz dole
//   pozadí ink blue se zářemi, hlavní barva dat = barva kapitoly 1 (dpbpChapters.json, #de1743)
// node covery.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '01-demografie');
const PODKLADY = __dirname;
const MAPA = JSON.parse(fs.readFileSync(path.join(REPO, 'apps', 'web', 'app', 'clanek', '_articles', 'volby-cr-2026-10-10-senat-komunalni-2026-predikce', 'senat-mapa.json'), 'utf8'));

const NAVY = '#101432', CRIMSON = '#de1743', CORAL = '#ff4970', BILA = '#f8f6f0', MOD = '#899aeb', ZLU = '#ffcf02', SED = '#4c4f8e';
const uri = (f, m) => `data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('#ffcf02', '@a').replace('#f76800', '@b').replace('#101432', '@c')
  .replace('@a', '#101432').replace('@b', '#a81134').replace('@c', '#ff8099')
  .replace('fill="#de1743"', `fill="${CORAL}"`)
  .replace('viewBox="-8 -8 716 716"', 'viewBox="-4 -4 548 701"')
  .replace('<svg ', '<svg style="height:100%;width:100%;transform:scaleX(-1)" ');
const DETI = uri(path.join(PODKLADY, 'deti-na-bodech-grafu.png'), 'image/png');

const typo = (s) => s
  .replace(/(^|[\s>])([vkszouaiVKSZOUAI]) /g, '$1$2&nbsp;')
  .replace(/([A-Za-zÁ-ž]) (\d)/g, '$1&nbsp;$2')
  .replace(/(\d)–(\d)/g, '$1⁠–⁠$2')
  .replace(/(\d) (%|žen|dětí|let|mil\.|tis\.|tisíc|milionů|milionu)/g, '$1&nbsp;$2');

// ---------- formáty (bezpečné zóny podle COVER-EDITOR.md) ----------
const FM = {
  homepage: { W: 1500, H: 1200, m: 180, top: 80, bot: 80, head: 175, hl: 58, kick: 24, t: 88, sub: 36, dt: 46 },
  square: { W: 1080, H: 1080, m: 70, top: 52, bot: 56, head: 135, hl: 45, kick: 21, t: 68, sub: 30, dt: 38 },
  instagram: { W: 1080, H: 1350, m: 70, top: 90, bot: 100, head: 150, hl: 48, kick: 22, t: 80, sub: 33, dt: 40 },
  story: { W: 1080, H: 1920, m: 80, top: 260, bot: 340, head: 165, hl: 52, kick: 24, t: 92, sub: 38, dt: 44 },
};

// ---------- motivy (kreslí se do plochy w × h) ----------
const halo = (fs_) => `stroke="${NAVY}" stroke-width="${(fs_ * 0.3).toFixed(1)}" paint-order="stroke" stroke-linejoin="round"`;
const T = (x, y, t, anchor, fill, fs_, weight = 600) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" font-family="IBM Plex Sans, Arial, sans-serif" font-weight="${weight}" font-size="${fs_.toFixed(1)}" fill="${fill}" ${halo(fs_)}>${t}</text>`;
const C = (x, y, r, fill, extra = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}"${extra}/>`;
const svgWrap = (w, h, inner) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block">${inner}</svg>`;
const fsOf = (w) => Math.max(20, Math.min(40, w * 0.032));

function lineChart(w, h, { x, y, serie, ticks, ref }) {
  const f = fsOf(w), L = f * 2.2, R = f * 0.6, Tp = f * 1.4, B = f * 2.6;
  const px = (v) => L + ((v - x[0]) / (x[1] - x[0])) * (w - L - R), py = (v) => Tp + (1 - (v - y[0]) / (y[1] - y[0])) * (h - Tp - B);
  let s = `<line x1="${L}" x2="${w - R * 0.4}" y1="${py(y[0])}" y2="${py(y[0])}" stroke="${BILA}" stroke-opacity=".35" stroke-width="2"/>`;
  if (ref) s += `<line x1="${L}" x2="${w - R * 0.4}" y1="${py(ref.y)}" y2="${py(ref.y)}" stroke="${ZLU}" stroke-width="${f * 0.14}" stroke-dasharray="${f * 0.6} ${f * 0.4}"/>` + T(w - R * 0.4, py(ref.y) - f * 0.5, ref.t, 'end', ZLU, f * 0.95, 700);
  ticks.forEach(([tx, tt], i) => { s += T(px(tx), py(y[0]) + f * 1.6, tt, i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle', BILA, f * 0.9, 500); });
  for (const se of serie) {
    const pts = se.body.map(([a, b]) => [px(a), py(b)]);
    s += `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${se.barva}" stroke-width="${f * 0.42}" stroke-linejoin="round" stroke-linecap="round"/>`;
    pts.forEach(([a, b], i) => { s += C(a, b, f * 0.55, se.barva, ` stroke="${NAVY}" stroke-width="${f * 0.16}"`); const lab = se.popisky?.[i]; if (lab) s += T(a + (lab[1] === 'r' ? f * 1.0 : lab[1] === 'l' ? -f * 1.0 : lab[1].endsWith('e') ? f * 0.4 : 0), b + (lab[1] === 'd' || lab[1] === 'de' ? f * 1.95 : lab[1] === 'r' || lab[1] === 'l' ? f * 0.4 : -f * 1.0), lab[0], lab[1] === 'r' ? 'start' : lab[1] === 'l' || lab[1].endsWith('e') ? 'end' : 'middle', BILA, f * 1.25, 700); });
  }
  return svgWrap(w, h, s);
}

const MOTIVY = {
  // 01: dětský graf plodnosti (původní kresba), roky pod koncovými body
  deti(w, h) {
    const iw = 1030, ih = 400, s = Math.min(w / iw, h / ih), dw = iw * s, dh = ih * s, x0 = (w - dw) / 2, y0 = (h - dh) / 2;
    const f = fsOf(w);
    const lab = T(x0 + 50 * s, y0 + dh + f * 1.1, '1990', 'middle', BILA, f, 600) + T(x0 + 977 * s, y0 + dh + f * 1.1, '2025', 'middle', BILA, f, 600);
    return `<div style="position:relative;width:${w}px;height:${h}px"><img src="${DETI}" style="position:absolute;left:${x0}px;top:${y0 - f * 0.6}px;width:${dw}px;filter:brightness(1.6) saturate(1.15)"><svg width="${w}" height="${h}" style="position:absolute;left:0;top:${-f * 0.6}px">${lab}</svg></div>`;
  },
  // 02: na 100 žen 128 dětí (plné), k obnově 210 (prázdné kroužky)
  waffle(w, h) {
    const total = 210, filled = 128, f = fsOf(w);
    let best = { k: 0, c: 14 };
    for (let c = 6; c <= 30; c++) { const k = Math.min((w * 0.96) / c, (h - f * 4.4) / Math.ceil(total / c)); if (k > best.k) best = { k, c }; }
    const { k, c } = best, rows = Math.ceil(total / c), gw = k * c, gx = (w - gw) / 2, gy = 0;
    let s = '';
    for (let i = 0; i < total; i++) {
      const cx = gx + ((i % c) + 0.5) * k, cy = gy + k * rows - (Math.floor(i / c) + 0.5) * k;
      s += i < filled ? C(cx, cy, k * 0.4, CRIMSON) : C(cx, cy, k * 0.34, 'none', ` stroke="${BILA}" stroke-opacity=".6" stroke-width="${Math.max(2, k * 0.08)}"`);
    }
    s += `<text font-family="IBM Plex Sans" font-size="${f * 1.05}" font-weight="600" fill="${BILA}"><tspan x="${gx}" y="${k * rows + f * 1.6}"><tspan fill="${CORAL}">●</tspan> dnes: 128 dětí na 100 žen</tspan><tspan x="${gx}" y="${k * rows + f * 3.0}"><tspan fill-opacity=".8">○</tspan> k obnově populace: 210 dětí na 100 žen</tspan></text>`;
    return svgWrap(w, h, s);
  },
  // 03: Togo 8,4 → 14,0 mil., Česko 10,9 → 10,7 mil. (OSN, ČSÚ; článek 03)
  krizeni(w, h) {
    const f = fsOf(w);
    return lineChart(w, h - f * 1.6, { x: [2024, 2050], y: [5, 15.5], ticks: [[2024, '2024'], [2050, '2050']],
      serie: [{ body: [[2024, 8.4], [2050, 14.0]], barva: CORAL, popisky: [['8,4', 'd'], ['Togo 14,0', 'ue']] },
        { body: [[2024, 10.9], [2050, 10.7]], barva: MOD, popisky: [['10,9', 'u'], ['Česko 10,7', 'de']] }] })
      .replace('</svg>', `<text x="0" y="${h - f * 0.2}" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.9}" fill="${BILA}" fill-opacity=".85">obyvatel v milionech, projekce OSN a ČSÚ</text></svg>`).replace(/height="\d+" viewBox="0 0 (\d+) \d+"/, `height="${h}" viewBox="0 0 $1 ${h}"`);
  },
  // 13: ženy ve věku 25–34 let k 1. 1.: 572 790 (2026), 525 143 (2030), 628 058 (2040); střední varianta projekce ČSÚ (článek 13)
  // bez osy: roky jsou v popiscích bodů, čárkovaně výchozí úroveň 2026
  zeny(w, h) {
    const f = fsOf(w), hh = h - f * 1.7, L = f * 0.8, R = w - f * 0.8, yT = f * 2.1, yB = hh - f * 2.6;
    const X = (r) => L + r * (R - L), Y = (v) => yT + (1 - (v - 515) / (630 - 515)) * (yB - yT);
    const P = [[X(0), Y(573)], [X(4 / 14), Y(525)], [X(1), Y(628)]];
    let g = `<line x1="${P[0][0]}" x2="${R}" y1="${P[0][1]}" y2="${P[0][1]}" stroke="${BILA}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="${f * 0.5} ${f * 0.4}"/>`;
    g += `<polyline points="${P.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${CORAL}" stroke-width="${f * 0.42}" stroke-linejoin="round" stroke-linecap="round"/>`;
    P.forEach(([a, b]) => { g += C(a, b, f * 0.6, CORAL, ` stroke="${NAVY}" stroke-width="${f * 0.16}"`); });
    g += T(P[0][0] - f * 0.4, P[0][1] - f * 1.1, '2026: 573 tis.', 'start', BILA, f * 1.25, 700);
    g += T(P[1][0], P[1][1] + f * 2.1, '2030: 525 tis.  −8 %', 'middle', BILA, f * 1.25, 700);
    g += T(P[2][0] + f * 0.4, P[2][1] - f * 1.1, '2040: 628 tis.  +20 %', 'end', BILA, f * 1.25, 700);
    g += `<text x="0" y="${h - f * 0.2}" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.9}" fill="${BILA}" fill-opacity=".85">ženy ve věku 25–34 let k 1. lednu, projekce ČSÚ</text>`;
    return svgWrap(w, h, g);
  },
  // vodorovné pruhy s podkladem: radky = [[popisek, hodnota, text hodnoty, zvýraznit]]; max = hodnota, které odpovídá celá délka podkladu
  podily(w, h, { radky, max, jednotka }) {
    const f = fsOf(w), n = radky.length, nameW = Math.max(...radky.map((r) => r[0].length)) * f * 0.6, L = Math.min(nameW + f * 0.6, w * 0.4), R = f * 5.6, lane = (h - (jednotka ? f * 2 : 0)) / n, bh = Math.min(lane * 0.5, f * 2.2);
    const x = (v) => L + (v / max) * (w - L - R);
    let s = '';
    radky.forEach(([nazev, v, text, zv], i) => {
      const cy = lane * (i + 0.5), b = zv ? ZLU : CORAL;
      s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${(w - L - R).toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh * 0.2).toFixed(1)}" fill="${SED}" fill-opacity=".45"/>`;
      s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${(x(v) - L).toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh * 0.2).toFixed(1)}" fill="${b}"/>`;
      s += T(L - f * 0.6, cy + f * 0.38, nazev, 'end', BILA, f * 1.05, zv ? 700 : 600) + T(x(v) + f * 0.6, cy + f * 0.45, text, 'start', zv ? ZLU : BILA, f * 1.3, 700);
    });
    if (jednotka) s += `<text x="${L}" y="${h - f * 0.2}" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.9}" fill="${BILA}" fill-opacity=".85">${jednotka}</text>`;
    return svgWrap(w, h, s);
  },
  // dvě mřížky 10 × 10 teček vedle sebe (1 tečka = 1 %): panely = [{ nazev, pocet, text, zv }]; na širokých plochách je popisek vlevo od mřížky
  dvemrizky(w, h, { panely, jednotka }) {
    const f = fsOf(w), wide = w / h > 2.1, cap = jednotka ? f * 1.8 : 0;
    let s = '';
    const dots = (gx, gy, k, p) => { const b = p.zv ? ZLU : CORAL; let g = ''; for (let i = 0; i < 100; i++) { const cx = gx + (i % 10 + 0.5) * k, cy = gy + (Math.floor(i / 10) + 0.5) * k; g += i < p.pocet ? C(cx, cy, k * 0.4, b) : C(cx, cy, k * 0.34, 'none', ` stroke="${BILA}" stroke-opacity=".45" stroke-width="${Math.max(2, k * 0.07)}"`); } return g; };
    if (wide) {
      const labW = f * 6.2, blk = w / 2, k = Math.min((blk - labW - f) / 10, (h - cap) / 10), gh = k * 10, gy = (h - cap - gh) / 2;
      panely.forEach((p, j) => {
        const bx = j * blk, gx = bx + labW, b = p.zv ? ZLU : CORAL;
        s += T(bx, gy + gh / 2 - f * 0.4, p.nazev, 'start', BILA, f * 1.1, 700) + T(bx, gy + gh / 2 + f * 1.9, p.text, 'start', b, f * 1.8, 700) + dots(gx, gy, k, p);
      });
    } else {
      const gap = f * 2.2, lab = f * 3.2, k = Math.min((w - gap) / 20, (h - lab - cap) / 10), gw = k * 10, x0 = (w - 2 * gw - gap) / 2;
      panely.forEach((p, j) => {
        const gx = x0 + j * (gw + gap), b = p.zv ? ZLU : CORAL;
        s += T(gx, f * 1.2, p.nazev, 'start', BILA, f * 1.1, 700) + T(gx + gw, f * 1.2, p.text, 'end', b, f * 1.3, 700) + dots(gx, lab - f * 0.6, k, p);
      });
    }
    if (jednotka) s += `<text x="0" y="${h - f * 0.2}" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.9}" fill="${BILA}" fill-opacity=".85">${jednotka}</text>`;
    return svgWrap(w, h, s);
  },
  // dva vodorovné pruhy 100 % s ryskou v polovině; v pruhu je zvýrazněná část (bez čísel): radky = [[popisek, podíl 0–100, zvýraznit]]
  pulka(w, h, { radky, uvnitr }) {
    const f = fsOf(w), n = radky.length, nameW = Math.max(...radky.map((r) => r[0].length)) * f * 0.62, L = nameW + f * 0.8, bw = w - L, lane = (h - f * 1.8) / n, bh = Math.min(lane * 0.62, f * 3.4);
    let s = '';
    radky.forEach(([nazev, v, zv], i) => {
      const cy = lane * (i + 0.5), b = zv ? ZLU : CORAL;
      s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh * 0.2).toFixed(1)}" fill="${SED}" fill-opacity=".45"/>`;
      s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${(bw * v / 100).toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh * 0.2).toFixed(1)}" fill="${b}"/>`;
      s += T(L - f * 0.7, cy + f * 0.4, nazev, 'end', BILA, f * 1.2, 700);
      if (uvnitr) s += `<text x="${(L + f * 0.9).toFixed(1)}" y="${(cy + f * 0.42).toFixed(1)}" font-family="IBM Plex Sans" font-weight="700" font-size="${(f * 1.15).toFixed(1)}" fill="${NAVY}">${uvnitr}</text>`;
    });
    const xm = L + bw / 2;
    s += `<line x1="${xm}" x2="${xm}" y1="0" y2="${h - f * 2.2}" stroke="${BILA}" stroke-width="${f * 0.12}" stroke-dasharray="${f * 0.5} ${f * 0.4}"/>` + T(xm, h - f * 0.7, 'polovina', 'middle', BILA, f * 1.0, 600);
    return svgWrap(w, h, s);
  },
  // hantle: jedna řada = země; prázdný bod = začátek (vyšší hodnota vlevo), plný bod = konec (pokles doprava); hodnoty vně bodů; plná šířka
  hantle(w, h, spec) {
    const f = fsOf(w), n = spec.rady.length, Lname = f * 7.2, V = f * 3.2, lane = Math.min(f * 3.3, (h - f * 1.8) / n), fl = f * 0.78;
    const vals = spec.rady.flatMap((r) => [r.a, r.b]), lo = Math.min(...vals), hi = Math.max(...vals);
    const x = (v) => Lname + V + ((hi - v) / (hi - lo)) * (w - Lname - 2 * V);
    const tot = f * 1.8 + lane * n, y0 = Math.max(0, (h - tot) * 0.3);
    const l2 = fl * 0.55 + fl * 0.92 * spec.hlavicka[0].length * 0.56 + fl * 1.6; // druhá položka legendy hned za první
    let s = C(fl * 0.5, y0 + fl * 0.8, fl * 0.42, NAVY, ` stroke="${BILA}" stroke-width="${fl * 0.14}"`) + T(fl * 1.3, y0 + fl * 1.1, spec.hlavicka[0], 'start', BILA, fl, 600)
      + C(fl * 0.5 + l2, y0 + fl * 0.8, fl * 0.42, BILA) + T(fl * 1.3 + l2, y0 + fl * 1.1, spec.hlavicka[1], 'start', BILA, fl, 600);
    spec.rady.forEach((r, i) => {
      const cy = y0 + f * 1.8 + lane * (i + 0.5), col = r.barva || CORAL;
      s += T(0, cy + f * 0.4, r.n, 'start', BILA, f * 1.1, 700);
      s += `<line x1="${x(r.a)}" x2="${x(r.b)}" y1="${cy}" y2="${cy}" stroke="${col}" stroke-width="${f * 0.34}" stroke-linecap="round"/>`;
      s += C(x(r.a), cy, f * 0.68, NAVY, ` stroke="${col}" stroke-width="${f * 0.22}"`) + C(x(r.b), cy, f * 0.68, col, ` stroke="${NAVY}" stroke-width="${f * 0.14}"`);
      s += T(x(r.a) - f * 1.0, cy + f * 0.4, String(r.a).replace('.', ','), 'end', BILA, f * 1.05, 700) + T(x(r.b) + f * 1.0, cy + f * 0.4, String(r.b).replace('.', ','), 'start', BILA, f * 1.05, 700);
    });
    return svgWrap(w, h, s);
  },
  // 05: průměrný věk matky při prvním dítěti 22,5 (1990) → 29,2 (2025), posun o 6,7 roku (ČSÚ, článek 05)
  vek(w, h) {
    const f = fsOf(w), n = 8, d = Math.min((w * 0.94) / n, h * 0.5), x0 = (w - d * n) / 2, cy = h * 0.5;
    let s = '';
    for (let i = 0; i < n; i++) {
      const krajni = i === 0 || i === n - 1, cx = x0 + (i + 0.5) * d;
      s += krajni ? C(cx, cy, d * 0.45, CRIMSON) : C(cx, cy, d * 0.32, 'none', ` stroke="${BILA}" stroke-opacity=".5" stroke-width="${Math.max(2, d * 0.05)}"`);
      if (krajni) s += `<text x="${cx.toFixed(1)}" y="${(cy + d * 0.12).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="700" font-size="${(d * 0.3).toFixed(1)}" fill="${BILA}">${i === 0 ? '22,5' : '29,2'}</text>`;
    }
    s += T(x0 + d * 0.5, cy + d * 0.62 + f * 1.3, '1990', 'middle', BILA, f * 0.95, 600) + T(x0 + d * (n - 0.5), cy + d * 0.62 + f * 1.3, '2025', 'middle', BILA, f * 0.95, 600);
    s += T(w / 2, cy - d * 0.62, '+ 6,7 roku', 'middle', ZLU, f * 1.5, 700);
    return svgWrap(w, h, s);
  },
  // 16: lidí ve věku 15–64 na jednoho seniora 65+: 3,1 (2023), 2,5 (2040), 2,0 (2050); projekce ČSÚ 2023–2100
  rady(w, h) {
    const f = fsOf(w), Lm = f * 3.6, Rm = f * 5.2, N = 41, d = Math.min((w - Lm - Rm) / N, h / 4.2);
    let s = '';
    [['2023', 10, 31, '1 : 3,1'], ['2040', 10, 25, '1 : 2,5'], ['2050', 10, 20, '1 : 2,0']].forEach(([rok, a, b, pom], i) => {
      const cy = h * (0.14 + 0.22 * i);
      for (let k = 0; k < N; k++) s += C(Lm + (k + 0.5) * d, cy, d * 0.36, 'none', ` stroke="${SED}" stroke-width="${Math.max(1.5, d * 0.06)}" stroke-opacity=".8"`);
      for (let k = 0; k < a + b; k++) s += C(Lm + (k + 0.5) * d, cy, d * 0.4, k < a ? ZLU : MOD);
      s += T(0, cy + f * 0.4, rok, 'start', BILA, f * 1.2, 700) + T(Lm + N * d + f * 0.8, cy + f * 0.45, pom, 'start', ZLU, f * 1.35, 700);
    });
    s += `<text x="${Lm}" y="${h * 0.78}" font-family="IBM Plex Sans" font-weight="600" font-size="${f}" fill="${BILA}"><tspan fill="${ZLU}">●</tspan> senioři 65+ &#160;&#160;<tspan fill="${MOD}">●</tspan> lidé ve věku 15–64</text>`;
    return svgWrap(w, h * 0.86, s);
  },
  // 11: tečkovaná mapa ČR, šipky (ne kolečka): Karviná −12 %, Říčany +30 %
  mapa(w, h) {
    const lon = MAPA.dots.map((d) => d[0]), lat = MAPA.dots.map((d) => d[1]);
    const [x0, x1, y0, y1] = [Math.min(...lon), Math.max(...lon), Math.min(...lat), Math.max(...lat)];
    const kx = Math.cos((49.8 * Math.PI) / 180), sc = Math.min(w / ((x1 - x0) * kx), h / (y1 - y0));
    const ox = (w - (x1 - x0) * kx * sc) / 2, oy = (h - (y1 - y0) * sc) / 2;
    const P = (lo, la) => [ox + (lo - x0) * kx * sc, oy + (y1 - la) * sc];
    const r = Math.max(1.8, sc * 0.02), f = Math.max(fsOf(w), 26);
    let s = MAPA.dots.map(([lo, la]) => { const [x, y] = P(lo, la); return C(x, y, r * 1.1, '#6e75c4', ' opacity=".7"'); }).join('');
    const sip = (x, y, dolu, barva, nazev, pct, vlevo) => {
      const R = f * 1.05, dir = dolu ? 1 : -1;
      let g = C(x, y, R, barva, ` stroke="${NAVY}" stroke-width="${f * 0.2}"`);
      g += `<path d="M ${x} ${y - dir * R * 0.5} L ${x} ${y + dir * R * 0.4} M ${x - R * 0.38} ${y + dir * R * 0.02} L ${x} ${y + dir * R * 0.45} L ${x + R * 0.38} ${y + dir * R * 0.02}" stroke="${NAVY}" stroke-width="${f * 0.24}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      const tx = x + (vlevo ? -R - f * 0.6 : R + f * 0.6), an = vlevo ? 'end' : 'start';
      return g + T(tx, y - f * 0.05, nazev, an, BILA, f * 1.05, 700) + T(tx, y + f * 1.2, pct, an, barva, f * 1.35, 700);
    };
    const [kx_, ky_] = P(18.5369, 49.8546), [rx, ry] = P(14.6544, 49.9918);
    s += sip(kx_, ky_, true, CORAL, 'Karviná', '−20 %', true) + sip(rx, ry, false, ZLU, 'Říčany', '+47 %', true);
    return svgWrap(w, h, s);
  },
  // 10: děti na ženu podle vzdělání (SLDB 2021, tabulka v článku): 45–49 let maturita 1,77 / vysoká škola 1,75; 30–34 let 1,10 / 0,89; 1 kolečko = 1 dítě
  dvewaffle(w, h, spec) {
    // tabulka o čtyřech sloupcích: věk (barva kapitoly) | vzdělání | dvě kolečka (1 kolečko = 1 dítě) | hodnota; jedna velikost písma, jedna barva dat
    const f = fsOf(w), TYRK = '#4fd6b4', fz = f * 1.25, nPan = spec.panely.length, nR = nPan * 2, mez = f * 2.4;
    const rh = Math.min((h - (nPan - 1) * mez) / nR, f * 3.8), d = rh * 0.86;
    const ageW = f * 5.2, eduW = f * 9.2, valW = f * 3.8, g = Math.min((w - ageW - eduW - 2 * d - valW) / 3, f * 5);
    const xE = ageW + g, xD = xE + eduW + g, xV = xD + 2 * d + g * 0.6;
    const hTot = nR * rh + (nPan - 1) * mez, y0 = Math.max(0, (h - hTot) / 2);
    let s = '', id = 0;
    spec.panely.forEach((p, j) => {
      const yy = y0 + j * (2 * rh + mez);
      s += T(0, yy + rh + fz * 0.35, p.nazev, 'start', CRIMSON, fz, 700);
      p.rady.forEach((r, i) => {
        const cy = yy + rh * (i + 0.5);
        s += T(xE, cy + fz * 0.35, r.n, 'start', BILA, fz, 600);
        for (let k = 0; k < 2; k++) {
          const cx = xD + (k + 0.5) * d, podil = Math.max(0, Math.min(1, r.v - k));
          s += C(cx, cy, d * 0.42, 'none', ` stroke="${SED}" stroke-width="${Math.max(1.5, d * 0.05)}" stroke-opacity=".6"`);
          if (podil > 0) { const cid = 'kl' + id++; s += `<clipPath id="${cid}"><rect x="${cx - d * 0.42}" y="${cy - d * 0.42}" width="${d * 0.84 * podil}" height="${d * 0.84}"/></clipPath><g clip-path="url(#${cid})">${C(cx, cy, d * 0.42, TYRK)}</g>`; }
        }
        s += T(xV, cy + fz * 0.35, r.v.toFixed(2).replace('.', ','), 'start', TYRK, fz, 700);
      });
    });
    return svgWrap(w, h, s);
  },
  // 19: dětí na jednu ženu (1,37) a na jednoho muže (1,23; ČSÚ 2024, vlastní výpočet) vs. 2,1 k obnově; 1 kolečko = 1 dítě
  kolecka(w, h, spec) {
    const f = fsOf(w), TYRK = '#4fd6b4', fz = f * 1.25, N = 3, mez = 0, lg = f * 1.9;
    const nR = spec.rady.length, rh = Math.min((h - lg - mez) / nR, f * 3.8), d = rh * 0.86;
    const eduW = f * 10.2, valW = f * 3.6, g = Math.min((w - eduW - N * d - valW) / 2, f * 4);
    const xD = eduW + g, xV = xD + N * d + g * 0.5;
    const tot = nR * rh + mez + lg, y0 = Math.max(0, (h - tot) / 2);
    let s = '', id = 0;
    spec.rady.forEach((r, i) => {
      const cy = y0 + rh * (i + 0.5) + (i === nR - 1 ? mez : 0);
      s += T(0, cy + fz * 0.35, r.n, 'start', BILA, fz, 600);
      for (let k = 0; k < N; k++) {
        const cx = xD + (k + 0.5) * d, podil = Math.max(0, Math.min(1, r.v - k));
        s += C(cx, cy, d * 0.42, 'none', ` stroke="${r.obrys ? BILA : SED}" stroke-width="${Math.max(1.5, d * 0.05)}" stroke-opacity="${r.obrys ? 0.8 : 0.6}"`);
        if (podil > 0) { const cid = 'kc' + id++; s += `<clipPath id="${cid}"><rect x="${cx - d * 0.42}" y="${cy - d * 0.42}" width="${d * 0.84 * podil}" height="${d * 0.84}"/></clipPath><g clip-path="url(#${cid})"${r.obrys ? ' opacity=".4"' : ''}>${C(cx, cy, d * 0.42, r.obrys ? BILA : TYRK)}</g>`; }
      }
      s += T(xV, cy + fz * 0.35, r.v.toFixed(2).replace('.', ','), 'start', r.obrys ? BILA : TYRK, fz, 700);
    });
    s += T(0, y0 + nR * rh + mez + f * 1.5, spec.pozn, 'start', BILA, f * 0.9, 500).replace('<text ', '<text fill-opacity=".8" ');
    return svgWrap(w, h, s);
  },
  // 12: plodnost 2023: Švédsko 1,45, Maďarsko ≈1,57, Francie ≈1,72, Kanada 1,4–1,5; hranice obnovy 2,1
  zebrik(w, h) {
    const f = fsOf(w), L = f * 8.5, R = f * 1.5, x = (v) => L + ((v - 1.0) / 1.1) * (w - L - R), lane = h / 4.9;
    let s = `<line x1="${x(2.1)}" x2="${x(2.1)}" y1="0" y2="${h - f * 2}" stroke="${ZLU}" stroke-width="${f * 0.14}" stroke-dasharray="${f * 0.6} ${f * 0.4}"/>` + T(x(2.1), h - f * 0.3, '2,1 = hranice obnovy', 'end', ZLU, f * 0.95, 700);
    [['Švédsko', 1.45, CORAL], ['Maďarsko', 1.57, CORAL], ['Francie', 1.72, CORAL], ['Kanada', null, MOD]].forEach(([n, v, b], i) => {
      const cy = lane * (i + 0.95);
      s += `<line x1="${L}" x2="${x(2.1)}" y1="${cy}" y2="${cy}" stroke="${SED}" stroke-width="${f * 0.12}" stroke-opacity=".7"/>` + T(0, cy + f * 0.4, n, 'start', BILA, f * 1.15, 700);
      if (v) s += C(x(v), cy, f * 0.75, b, ` stroke="${NAVY}" stroke-width="${f * 0.16}"`) + T(x(v) - f * 1.1, cy - f * 0.75, String(v).replace('.', ','), 'end', BILA, f * 1.05, 700);
      else s += `<rect x="${x(1.4)}" y="${cy - f * 0.55}" width="${x(1.5) - x(1.4)}" height="${f * 1.1}" rx="${f * 0.5}" fill="${b}"/>` + T(x(1.4) - f * 0.5, cy - f * 0.75, '1,4–1,5', 'end', BILA, f * 1.05, 700);
    });
    return svgWrap(w, h, s);
  },
  // 20: podle sčítání 2021 tvořili důchodci lehce přes 10 % zaměstnaných (ČSÚ); 1 postava = 1 % zaměstnaných
  desatina(w, h) {
    const f = fsOf(w), total = 100, filled = 10, c = 20, rows = 5;
    const k = Math.min((w * 0.96) / c, (h - f * 4.4) / rows), gx = (w - k * c) / 2;
    const osoba = (cx, cy, b) => C(cx, cy - k * 0.14, k * 0.17, b) + `<path d="M ${(cx - k * 0.3).toFixed(1)} ${(cy + k * 0.36).toFixed(1)} Q ${(cx - k * 0.3).toFixed(1)} ${(cy + k * 0.06).toFixed(1)} ${cx.toFixed(1)} ${(cy + k * 0.06).toFixed(1)} Q ${(cx + k * 0.3).toFixed(1)} ${(cy + k * 0.06).toFixed(1)} ${(cx + k * 0.3).toFixed(1)} ${(cy + k * 0.36).toFixed(1)} Z" fill="${b}"/>`;
    let s = '';
    for (let i = 0; i < total; i++) s += osoba(gx + ((i % c) + 0.5) * k, (Math.floor(i / c) + 0.5) * k, i >= total - filled ? CRIMSON : SED);
    s += `<text font-family="IBM Plex Sans" font-size="${f * 1.05}" font-weight="600" fill="${BILA}"><tspan x="${gx}" y="${k * rows + f * 1.6}"><tspan fill="${CORAL}">●</tspan> důchodci: lehce přes 10 % zaměstnaných</tspan><tspan x="${gx}" y="${k * rows + f * 3.0}" fill-opacity=".8">1 postava = 1 % zaměstnaných, sčítání 2021</tspan></text>`;
    return svgWrap(w, h, s);
  },
  // 08: v jeslích a školkách je 7,9 % dětí do tří let, v EU 40,6 % (Eurostat 2025); 1 tečka = 1 % (zaokrouhleno)
  bloky(w, h) {
    const f = fsOf(w), R = 5, cols = [2, 9], mez = 2.2, celkem = cols[0] + cols[1] + mez, k = Math.min(w / celkem, (h - f * 4) / R), x0 = (w - k * celkem) / 2;
    let s = '', gx = x0;
    [['Česko', 8, '7,9 %', CORAL, 2], ['EU', 41, '40,6 %', MOD, 9]].forEach(([n, pocet, lab, b, c]) => {
      for (let i = 0; i < pocet; i++) s += C(gx + (Math.floor(i / R) + 0.5) * k, k * R - (i % R + 0.5) * k, k * 0.4, b);
      s += T(gx + (c * k) / 2, k * R + f * 1.6, n, 'middle', BILA, f * 1.1, 600) + T(gx + (c * k) / 2, k * R + f * 3.1, lab, 'middle', b === MOD ? '#c9d0f5' : CORAL, f * 1.45, 700);
      gx += (c + mez) * k;
    });
    return svgWrap(w, h, s);
  },
};

// ---------- zadání deseti coverů (každé číslo je v textu článku; odvozená čísla jsou v komentáři) ----------
const DEF = {
  '01-proc-klesa-plodnost': { motiv: 'deti', titulek: 'Rodí se nejméně dětí za 240 let', pod: 'Plodnost klesla z 1,89 dítěte na ženu v roce 1990 na 1,28' },
  '02-co-znamena-plodnost': { rubrika: 'Explainer', motiv: 'waffle', titulek: 'Na čtyři ženy<br>připadá pět dětí', pod: 'K tomu, aby populace neubývala,<br>je třeba statisticky 2,1 dítěte na ženu' },
  '03-svet-populace': { rubrika: 'Kontext', motiv: 'krizeni', titulek: 'Togo předstihne Česko kolem roku 2036', pod: 'Togo má 8,4 milionu obyvatel a roste o 2,2 % ročně, Česko 10,9 milionu a stagnuje' },
  '04-skandinavska-past': { rubrika: 'Kontext', motiv: 'hantle', titulek: 'Švédsko, Francie i Maďarsko vzestup plodnosti neudržely', pod: 'Plodnost po vrcholu klesla o 0,3 až 0,6 dítěte na ženu',
    spec: { min: 1.1, max: 2.2, hlavicka: ['vrchol plodnosti', 'dnes'], rady: [{ n: 'Švédsko', a: 1.98, b: 1.42 }, { n: 'Francie', a: 2.03, b: 1.56, barva: '#899aeb' }, { n: 'Maďarsko', a: 1.61, b: 1.31, barva: '#ffcf02' }] } },
  '05-cas-rodicovstvi': { motiv: 'vek', titulek: 'Prvorodičky jsou o 6,7 roku starší než v roce 1990', pod: 'Průměrný věk matky při prvním dítěti vzrostl z 22,5 na 29,2 roku' },
  '16-starnuti-populace': { motiv: 'rady', logoVpravo: true, titulek: 'Na jednoho seniora dnes tři lidé v produktivním věku, v roce 2050 dva', pod: 'Poměr lidí ve věku 15–64 let k seniorům 65+: 3,1 v roce 2023, 2,5 v roce 2040, 2,0 v roce 2050' },
  '11-vylidnovani-obci': { motiv: 'mapa', bok: true, titulek: 'Od roku 2000 přibylo lidí ve 72 % obcí', pod: 'Karviná ztratila pětinu obyvatel,<br>Říčany o 47 % vyrostly' },
  '10-data-porody': { motiv: 'dvewaffle', posun: { homepage: 0.1, square: 0.045, og: 0.045, instagram: 0.02, story: 0.012 }, titulek: 'Vzdělání ovlivňuje, kdy má žena první dítě, ne kolik dětí bude mít', pod: 'Ve 45–49 letech mají ženy s maturitou 1,77 dítěte a s vysokou školou 1,75',
    spec: { panely: [
      { nazev: '45–49 let', rady: [{ n: 's maturitou', v: 1.77, barva: '#899aeb' }, { n: 'vysokoškolačky', v: 1.75, barva: CRIMSON }] },
      { nazev: '30–34 let', rady: [{ n: 's maturitou', v: 1.1, barva: '#899aeb' }, { n: 'vysokoškolačky', v: 0.89, barva: CRIMSON }] }] } },
  '12-mezinarodni-srovnani': { motiv: 'hantle', titulek: 'Čtyři různé politiky, podobný pokles plodnosti', pod: 'Švédsko, Francie, Maďarsko i Kanada ztratily v letech 2021–2024 asi 0,2 dítěte na ženu, Česko 0,47',
    spec: { min: 1.1, max: 2.0, hlavicka: ['rok 2021', 'rok 2024'], rady: [{ n: 'Švédsko', a: 1.67, b: 1.43 }, { n: 'Francie', a: 1.83, b: 1.61, barva: '#899aeb' }, { n: 'Maďarsko', a: 1.63, b: 1.41, barva: '#ffcf02' }, { n: 'Kanada', a: 1.44, b: 1.25, barva: '#4fd6b4' }] } },
  '19-plodnost-muzu': { rubrika: 'Explainer', motiv: 'kolecka', logoVpravo: true, posun: { homepage: 0.05, square: 0.04, og: 0.04, instagram: 0.02, story: 0.012 }, titulek: 'Plodnost mužů se dá spočítat, vychází o 10 až 17 % níž než u žen', pod: 'V roce 2024 vychází na jednoho muže 1,14 až 1,23 dítěte, na jednu ženu 1,37',
    spec: { pozn: '1 kolečko = 1 dítě, rok 2024', rady: [{ n: 'na jednu ženu', v: 1.37 }, { n: 'na jednoho muže', v: 1.23 }, { n: 'k obnově populace', v: 2.1, obrys: true }] } },
  '20-pracujici-duchodci': { motiv: 'desatina', titulek: 'Stát odpouští pracujícím důchodcům odvody.<br>Zda to funguje, nikdo neví', pod: 'Slevu 6,5 % z hrubé mzdy využívalo v říjnu 2025 asi 145&nbsp;600 lidí, za deset měsíců stála přes 3,56 miliardy korun' },
  '13-generace-z': { motiv: 'zeny', titulek: 'Žen ve věku 25–34 let<br>ubude do roku 2030<br>skoro o desetinu', pod: 'Pak jich podle ČSÚ do roku 2040 přibude o pětinu' },
  '06-zeny-rozhodovani': { rubrika: 'Přesah', motiv: 'podily', titulek: 'Ve Sněmovně sedí<br>třetina žen, v krajích<br>jen pětina', pod: 'Po volbách 2025 je mezi poslanci třetina žen, v krajských zastupitelstvech pětina',
    spec: { max: 100, jednotka: 'podíl žen mezi zvolenými', radky: [['Sněmovna', 33.5, '34 %'], ['obecní zastupitelstva', 30, '30 %'], ['krajská zastupitelstva', 21, '21 %', true]] } },
  '07-kohortni-plodnost': { rubrika: 'Explainer', motiv: 'kolecka', logoVpravo: true, titulek: 'Ženy narozené<br>v roce 1980 mají<br>1,7 dítěte, ne 1,28', pod: 'Obě čísla jsou správná, každé měří něco jiného',
    spec: { pozn: '1 kolečko = 1 dítě', rady: [{ n: 'roční plodnost 2025', v: 1.28 }, { n: 'ženy narozené 1980', v: 1.69 }, { n: 'k obnově populace', v: 2.1, obrys: true }] } },
  '09-pary-a-partnerstvi': { motiv: 'podily', titulek: 'Páry v Česku<br>nemizí, přibývá jich', pod: 'Ve věku 25–49 let žije v páru víc lidí než před dvaceti lety',
    spec: { max: 100, jednotka: 'podíl lidí ve věku 25–49 let, kteří žijí v páru', radky: [['Česko 2006', 48.7, '49 %'], ['Česko 2025', 57.3, '57 %', true], ['EU 2025', 50.8, '51 %']] } },
  '14-vzdelanostni-propast': { motiv: 'podily', titulek: 'Karlovarsko:<br>základní vzdělání<br>má 15 % mladých', pod: 'Ve věku 25–34 let, v Praze jen 4 %, podle sčítání 2021',
    spec: { max: 20, jednotka: 'podíl lidí 25–34 let se základním vzděláním', radky: [['Karlovarský kraj', 15.4, '15 %', true], ['Ústecký kraj', 14.1, '14 %'], ['Praha', 3.6, '4 %']] } },
  '15-volicska-zakladna': { motiv: 'pulka', titulek: 'Po volbách 2029<br>budou většinu<br>dospělých tvořit<br>padesátiletí', pod: 'Dospělých od 50 let v populaci přibývá',
    spec: { uvnitr: 'od 50 let', radky: [['po volbách 2017', 46.8], ['po volbách 2029', 53.4, true]] } },
  '17-migrace-demografie': { rubrika: 'Explainer', motiv: 'podily', tz: 0.82, titulek: 'Bez migrace<br>by se populace Česka<br>během tří generací<br>zmenšila skoro o třetinu', pod: 'Podíl seniorů ale poroste i s migrací',
    spec: { max: 12, jednotka: 'obyvatel v milionech, projekce ČSÚ', radky: [['rok 2018', 10.61, '10,6'], ['2101 s migrací', 10.53, '10,5'], ['2101 bez migrace', 7.40, '7,4', true]] } },
  '08-politicke-sliby': { motiv: 'bloky', titulek: 'Jesle a školky má v Česku 8 % dětí do tří let', pod: 'V Evropské unii je to 40,6 %, dostupná péče o děti patří k nejúčinnějším opatřením' },
};

// ---------- sestavení stránky ----------
const BG = (bez) => bez ? '' : `background:radial-gradient(ellipse 80% 70% at 0% 0%,#272a59cc 0%,#272a5900 60%),radial-gradient(ellipse 70% 60% at 100% 100%,#431320 0%,#43132000 70%),${NAVY}`;

function coverHtml(F, d, bez, fmt) {
  const bok = d.bok && fmt === 'homepage', ps = (d.posun && d.posun[fmt]) || 0; // posun: optické vyvážení mezery nad a pod motivem (podíl velikosti titulku)
  const { W, H, m } = F;
  const dlouhy = d.titulek.replace(/<br>/g, ' ').length > 50, tz = (dlouhy ? 0.92 : 1) * (d.tz || 1), tl = dlouhy ? 1.17 : 1.1; // dlouhé titulky: menší písmo, větší řádkování
  return `<div id="cv" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${BG(bez)};font-family:'IBM Plex Sans',Arial,sans-serif;color:#fff;display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.84}px">
      <div style="height:${F.head * 0.84}px;width:${F.head * 0.84 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl}px/1.05 'IBM Plex Serif',Georgia,serif;color:${CORAL};white-space:nowrap">Data pro budoucí premiérku</div>
    </div>
    <div style="flex:none;margin-top:${F.head * 0.1}px;align-self:flex-end;font:600 ${F.kick}px 'IBM Plex Sans';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap"><span style="color:${CORAL};border-bottom:3px solid ${CORAL};padding-bottom:5px">${d.rubrika || 'Analýza'}</span><span style="margin-left:${F.kick * 1.4}px">01 Demografie</span></div>
    <div style="margin-top:${F.head * 0.1}px;font:700 ${F.t * tz}px/${tl} 'IBM Plex Serif',Georgia,serif;flex:none">${typo(d.titulek)}</div>
    <div style="margin-top:${F.t * 0.4}px;font:500 ${F.sub}px/1.3 'IBM Plex Sans';color:#ffd0da;max-width:${(W - 2 * m) * (bok ? 0.5 : 0.94)}px;flex:none">${typo(d.pod).replace(/[.]$/, '')}</div>
    <div id="motiv" style="${bok ? `position:absolute;right:${m * 0.4}px;bottom:${F.bot + F.dt * 1.9}px;width:${(W - 2 * m) * 0.78}px;height:${H * 0.56}px` : `flex:1;margin-top:${F.t * (0.35 - ps)}px;min-height:0;position:relative`}"></div>
    <div style="flex:none;margin-top:${bok ? 'auto' : (F.t * (0.3 + ps)) + 'px'};${d.logoVpravo ? 'align-self:flex-end;' : ''}display:flex;align-items:center;gap:12px;font:700 ${F.dt}px 'IBM Plex Serif',Georgia,serif;color:#fff"><span style="width:${F.dt * 1.4}px;height:${F.dt * 1.4}px;display:block">${donut}</span>DataTimes.cz</div>
  </div>`;
}

(async () => {
  const [, , which = 'all', ...fm] = process.argv;
  const ids = which === 'all' ? Object.keys(DEF) : [which];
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
      const inner = coverHtml(F, d, og, fmt);
      const wrap = og
        ? `<div style="position:relative;width:1200px;height:630px;overflow:hidden;${BG()}"><div style="position:absolute;left:285px;top:0;width:630px;height:630px;overflow:hidden"><div style="transform:scale(${630 / 1080});transform-origin:0 0">${inner}</div></div></div>`
        : inner;
      const html = `<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,700;1,400&family=IBM+Plex+Sans:wght@500;600;700&display=swap" rel="stylesheet"><style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}</style></head><body>${wrap}</body></html>`;
      const pg = await b.newPage({ viewport: { width: W, height: H } });
      await pg.setContent(html, { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      const box = await pg.evaluate(() => { const m = document.querySelector('#motiv'); return [m.offsetWidth, m.offsetHeight]; });
      const scale = og ? 1080 / 1080 : 1;
      const html2 = MOTIVY[d.motiv](Math.floor(box[0]), Math.floor(box[1]), d.spec);
      await pg.evaluate((h) => { document.querySelector('#motiv').innerHTML = h; }, html2);
      await pg.waitForTimeout(250);
      const file = path.join(dir, og ? 'cover-og.jpg' : fmt === 'homepage' ? 'cover-homepage.png' : fmt === 'square' ? 'cover-square.png' : fmt === 'instagram' ? 'cover-instagram.png' : 'cover-story.png');
      await pg.screenshot(file.endsWith('.jpg') ? { path: file, type: 'jpeg', quality: 88 } : { path: file });
      await pg.close();
      console.log(path.relative(REPO, file), `${W}×${H}`, `${Math.round(fs.statSync(file).size / 1024)} kB`, 'motiv', box.slice(0, 2).map(Math.round).join('×'));
    }
  }
  await b.close();
})();
