// Covery kapitoly 3 Nedostupnost bydlení (30. 11. 2026, návrh před revizí textů) – jeden jednoduchý systém pro všech deset dlaždic a všechny formáty.
//   hlavička: velké logo speciálu (hlava s tečkami) + „Data pro budoucí premiérku“
//   štítek, VELKÝ titulek (hlavní sdělení článku), podtitulek, JEDEN motiv z čísel článku, logo DataTimes.cz dole
//   pozadí ink blue se zářemi, hlavní barva dat = barva kapitoly 1 (dpbpChapters.json, #de1743)
// node covery.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '03-nedostupnost-bydleni');
const PODKLADY = __dirname;
const MAPA = JSON.parse(fs.readFileSync(path.join(REPO, 'apps', 'web', 'app', 'clanek', '_articles', 'volby-cr-2026-10-10-senat-komunalni-2026-predikce', 'senat-mapa.json'), 'utf8'));

const NAVY = '#101432', CRIMSON = '#ff5c4a', CORAL = '#ff5c4a', BILA = '#f8f6f0', MOD = '#899aeb', ZLU = '#ffcf02', SED = '#4c4f8e';
const uri = (f, m) => `data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('#ffcf02', '@a').replace('#f76800', '@b').replace('#101432', '@c')
  .replace('@a', '#101432').replace('@b', '#a8281c').replace('@c', '#ffa397')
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

const SV = '#ff8a7c'; // světlejší odstín barvy kapitoly pro text na tmavém pozadí
const MOTIVY = {
  // vodorovné pruhy s podkladem: radky = [[popisek, hodnota, text hodnoty, zvýraznit]]; max = hodnota, které odpovídá celá délka podkladu
  podily(w, h, { radky, max, jednotka }) {
    const f = fsOf(w), n = radky.length, nameW = Math.max(...radky.map((r) => r[0].length)) * f * 0.6, L = Math.min(nameW + f * 0.6, w * 0.4), R = f * 6.2, lane = (h - (jednotka ? f * 2 : 0)) / n, bh = Math.min(lane * 0.5, f * 2.2);
    const x = (v) => L + (v / max) * (w - L - R);
    let s = '';
    radky.forEach(([nazev, v, text, zv], i) => {
      const cy = lane * (i + 0.5), b = zv ? CORAL : MOD;
      s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${(w - L - R).toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh * 0.2).toFixed(1)}" fill="${SED}" fill-opacity=".45"/>`;
      s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${(x(v) - L).toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh * 0.2).toFixed(1)}" fill="${b}"/>`;
      s += T(L - f * 0.6, cy + f * 0.38, nazev, 'end', BILA, f * 1.05, zv ? 700 : 600) + T(x(v) + f * 0.6, cy + f * 0.45, text, 'start', zv ? SV : BILA, f * 1.3, 700);
    });
    if (jednotka) s += `<text x="${L}" y="${h - f * 0.2}" font-family="IBM Plex Sans" font-weight="500" font-size="${f * 0.9}" fill="${BILA}" fill-opacity=".85">${jednotka}</text>`;
    return svgWrap(w, h, s);
  },
  // dvě karty vedle sebe, stejně velké (nic se nesrovnává délkou): karty = [{ kdo, velke, pod: [řádky], zv }]
  // výška obsahu se počítá z velikosti písma, obsah se svisle vystředí v kartě
  karty(w, h, { karty }) {
    const f = fsOf(w), gap = f * 1.2, cw = (w - gap) / 2;
    const nPod = Math.max(...karty.map((k) => k.pod.length)), bigMax = Math.min(f * 2.2, h * 0.2);
    const bigFs = (k) => Math.min(bigMax, (cw - f * 2.6) / (k.velke.length * 0.58));
    const need = f * 1.3 + bigMax * 0.95 + f * 1.7 + (nPod - 1) * f * 1.4 + f * 0.9 + f * 1.2, ch = Math.min(h * 0.96, Math.max(need, h * 0.9)), off = Math.max(0, (ch - need) / 2);
    let s = '';
    karty.forEach((k, i) => {
      const x = i * (cw + gap), b = k.zv ? CORAL : MOD, y0 = off + f * 0.6;
      s += `<rect x="${x + f * 0.07}" y="${f * 0.07}" width="${cw - f * 0.14}" height="${ch - f * 0.14}" rx="${f * 0.8}" fill="${b}" fill-opacity=".12" stroke="${b}" stroke-width="${f * 0.14}"/>`;
      const yB = y0 + f * 1.3 + bigMax * 0.95;
      s += T(x + f * 1.3, y0 + f * 1.0, k.kdo, 'start', BILA, f * 1.15, 700);
      s += T(x + f * 1.3, yB, k.velke, 'start', k.zv ? SV : b, bigFs(k), 700);
      k.pod.forEach((l, j) => { s += T(x + f * 1.3, yB + f * 1.7 + j * f * 1.4, l, 'start', BILA, f * 1.1, 500); });
    });
    return svgWrap(w, h, s);
  },
};

// ---------- zadání devíti coverů kapitoly 3 (čísla z textů článků, texty zatím nezrevidované) ----------
const DEF = {
  '01-platy': { motiv: 'podily', titulek: 'Byt v Praze stojí<br>17 ročních platů,<br>v Berlíně deset', pod: 'Z 49 evropských měst je na tom hůř jen albánská Vlorë',
    spec: { max: 20, jednotka: 'hrubé roční mzdy na nový byt o 70 m², Deloitte 2026', radky: [['Praha', 16.9, '17', true], ['Bratislava', 13.7, '14'], ['Berlín', 9.8, '10'], ['Varšava', 9.4, '9']] } },
  '02-deficit': { motiv: 'podily', titulek: 'Praha staví<br>o 3 700 bytů ročně<br>míň, než sama chce', pod: 'Strategie města počítá s 9 000 byty ročně, loni se jich dokončilo 5 300',
    spec: { max: 10000, jednotka: 'dokončené byty za rok', radky: [['cíl města', 9000, '9 000'], ['dokončeno 2025', 5303, '5 300', true]] } },
  '03-rent': { motiv: 'podily', titulek: 'Bydlení pohlcuje<br>přes 40 % příjmu<br>43 % chudších lidí', pod: 'V Evropské unii je to u chudších domácností 29 %',
    spec: { max: 100, jednotka: 'chudší domácnosti, kde bydlení bere přes 40 % příjmu', radky: [['Česko', 43.4, '43 %', true], ['průměr EU', 29.0, '29 %']] } },
  '04-polsko-a-tokio': { rubrika: 'Komparace', motiv: 'karty', titulek: 'Víc povolení<br>ani víc staveb<br>ceny nesráží', pod: 'Polsko povolilo nejvíc bytů v EU, Tokio staví víc než Praha, ceny přesto rostou',
    spec: { karty: [{ kdo: 'Polsko v roce 2024', velke: '+19 %', pod: ['ceny nových bytů,', 'i když povolilo nejvíc v EU'] }, { kdo: 'Tokio od roku 2010', velke: 'dvojnásobek', pod: ['ceny bytů, i když se', 'tam staví víc než v Praze'], zv: true }] } },
  '06-obecni-a-neziskove-bydleni': { motiv: 'karty', titulek: 'Obecních bytů<br>nepřibývá,<br>Brno je prodává', pod: 'Brno jich v letech 2018 až 2024 prodalo víc, než postavilo',
    spec: { karty: [{ kdo: 'Brno 2018–2024', velke: '423', pod: ['obecních bytů prodáno,', 'postaveno jen 318'], zv: true }, { kdo: 'Praha do roku 2030', velke: '35 000', pod: ['obecních bytů chce město,', 'dnes jich je 29 836'] }] } },
  '07-najmy-a-bytova-nouze': { motiv: 'podily', titulek: 'Příspěvek na bydlení<br>stojí třikrát víc<br>než v roce 2021', pod: 'V roce 2025 přes 23 miliard korun, v roce 2021 necelých 7',
    spec: { max: 25, jednotka: 'miliardy korun ročně na příspěvek na bydlení', radky: [['rok 2021', 6.6, '7 mld.'], ['rok 2025', 23.5, '23 mld.', true]] } },
  '05-overili-159-mezd': { rubrika: 'Ověřeno', motiv: 'karty', titulek: 'Číslo 15,9 platů<br>za pražský byt<br>v indexu není', pod: 'Správně je 15, letos skoro 17 ročních mezd',
    spec: { karty: [{ kdo: 'Deloitte 2025', velke: '15', pod: ['ročních mezd', 'za byt v Praze'] }, { kdo: 'Deloitte 2026', velke: '17', pod: ['ročních mezd,', 'druhé nejhorší z 49 měst'], zv: true }] } },
  'one-pager': { rubrika: 'Přehled', motiv: 'karty', titulek: 'Drahé bydlení,<br>málo nových bytů', pod: 'Praha dokončila o 41 % méně bytů, než sama plánuje',
    spec: { karty: [{ kdo: 'Byt v Praze stojí', velke: '17 platů', pod: ['hrubých ročních mezd,', 'v Berlíně deset'] }, { kdo: 'Dokončené byty 2025', velke: '5 300', pod: ['bytů dokončila Praha,', 'plán města je 9 000'], zv: true }] } },
  'svet-viden-socialni-bydleni': { rubrika: 'Svět', motiv: 'podily', titulek: 'Vídeň má pětkrát<br>víc obecních bytů<br>než Praha', pod: 'Na tisíc obyvatel je ve Vídni 108 obecních bytů, v Praze 21',
    spec: { max: 120, jednotka: 'obecní byty na 1 000 obyvatel', radky: [['Vídeň', 108, '108', true], ['Praha', 21, '21']] } },
};

// ---------- sestavení stránky ----------
const BG = (bez) => bez ? '' : `background:radial-gradient(ellipse 80% 70% at 0% 0%,#272a59cc 0%,#272a5900 60%),radial-gradient(ellipse 70% 60% at 100% 100%,#4a1c12 0%,#4a1c1200 70%),${NAVY}`;

function coverHtml(F, d, bez, fmt) {
  const bok = d.bok && fmt === 'homepage', ps = (d.posun && d.posun[fmt]) || 0; // posun: optické vyvážení mezery nad a pod motivem (podíl velikosti titulku)
  const { W, H, m } = F;
  const dlouhy = d.titulek.replace(/<br>/g, ' ').length > 50, tz = (dlouhy ? 0.92 : 1) * (d.tz || 1), tl = dlouhy ? 1.17 : 1.1; // dlouhé titulky: menší písmo, větší řádkování
  return `<div id="cv" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${BG(bez)};font-family:'IBM Plex Sans',Arial,sans-serif;color:#fff;display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.84}px">
      <div style="height:${F.head * 0.84}px;width:${F.head * 0.84 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl}px/1.05 'IBM Plex Serif',Georgia,serif;color:${CORAL};white-space:nowrap">Data pro budoucí premiérku</div>
    </div>
    <div style="flex:none;margin-top:${F.head * 0.1}px;align-self:flex-end;font:600 ${F.kick}px 'IBM Plex Sans';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap"><span style="color:${CORAL};border-bottom:3px solid ${CORAL};padding-bottom:5px">${d.rubrika || 'Analýza'}</span><span style="margin-left:${F.kick * 1.4}px">03 Bydlení</span></div>
    <div style="margin-top:${F.head * 0.1}px;font:700 ${F.t * tz}px/${tl} 'IBM Plex Serif',Georgia,serif;flex:none">${typo(d.titulek)}</div>
    <div style="margin-top:${F.t * 0.4}px;font:500 ${F.sub}px/1.3 'IBM Plex Sans';color:#ffd9d3;max-width:${(W - 2 * m) * (bok ? 0.5 : 0.94)}px;flex:none">${typo(d.pod).replace(/[.]$/, '')}</div>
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
