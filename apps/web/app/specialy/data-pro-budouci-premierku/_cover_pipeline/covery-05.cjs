// Covery kapitoly 5 Úroveň vzdělávání (6. 12. 2026, po revizi textů) – jeden jednoduchý systém pro všech deset dlaždic a všechny formáty.
//   hlavička: velké logo speciálu (hlava s tečkami) + „Data pro budoucí premiérku“
//   štítek, VELKÝ titulek (hlavní sdělení článku), podtitulek, JEDEN motiv z čísel článku, logo DataTimes.cz dole
//   pozadí ink blue se zářemi, hlavní barva dat = barva kapitoly 1 (dpbpChapters.json, #de1743)
// node covery.cjs <id|all> [formát…]      formáty: homepage square instagram story og
const { chromium } = require('C:/Users/datov/Desktop/datatimes/mahdalova-skop/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..', '..', '..', '..', '..', '..');
const OUTROOT = path.join(__dirname, '..', '..', '..', '..', 'public', 'specialy', 'dpbp', 'og', '05-uroven-vzdelavani');
const PODKLADY = __dirname;
const MAPA = JSON.parse(fs.readFileSync(path.join(REPO, 'apps', 'web', 'app', 'clanek', '_articles', 'volby-cr-2026-10-10-senat-komunalni-2026-predikce', 'senat-mapa.json'), 'utf8'));

const NAVY = '#101432', CRIMSON = '#86c418', CORAL = '#86c418', BILA = '#f8f6f0', MOD = '#899aeb', ZLU = '#ffcf02', SED = '#4c4f8e';
const uri = (f, m) => `data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const donut = fs.readFileSync(path.join(REPO, 'apps', 'web', 'public', 'images', 'datatimes-donut.svg'), 'utf8').replace('<svg ', '<svg style="width:100%;height:100%" ');
const hlava = fs.readFileSync(path.join(__dirname, 'logo-dpbp-hlava.svg'), 'utf8')
  .replace('#ffcf02', '@a').replace('#f76800', '@b').replace('#101432', '@c')
  .replace('@a', '#101432').replace('@b', '#3f6607').replace('@c', '#cfee98')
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

const SV = '#b2e35c'; // světlejší odstín barvy kapitoly pro text na tmavém pozadí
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
  // deset stejných značek, zvýrazněných je „kolik“ z nich: typ = 'skola' | 'clovek'
  deset(w, h, { typ, kolik, popis }) {
    const f = fsOf(w), n = 10, cols = 5, rows = 2, cap = popis ? f * 2.0 : 0, k = Math.min(w / cols, (h - cap) / rows), gx = (w - k * cols) / 2;
    let s = '';
    for (let i = 0; i < n; i++) {
      const cx = gx + ((i % cols) + 0.5) * k, cy = (Math.floor(i / cols) + 0.5) * k, b = i < kolik ? CORAL : SED, u = k * 0.4;
      if (typ === 'skola') s += `<path d="M ${cx - u} ${cy + u * 0.9} V ${cy - u * 0.15} L ${cx} ${cy - u * 0.95} L ${cx + u} ${cy - u * 0.15} V ${cy + u * 0.9} Z" fill="${b}"/><rect x="${cx - u * 0.18}" y="${cy + u * 0.3}" width="${u * 0.36}" height="${u * 0.6}" fill="${NAVY}"/>`;
      else s += C(cx, cy - u * 0.45, u * 0.42, b) + `<path d="M ${cx - u * 0.75} ${cy + u * 0.95} Q ${cx - u * 0.75} ${cy + u * 0.05} ${cx} ${cy + u * 0.05} Q ${cx + u * 0.75} ${cy + u * 0.05} ${cx + u * 0.75} ${cy + u * 0.95} Z" fill="${b}"/>`;
    }
    if (popis) s += `<text x="${gx}" y="${rows * k + f * 1.5}" font-family="IBM Plex Sans" font-weight="600" font-size="${f * 1.0}" fill="${BILA}">${popis}</text>`;
    return svgWrap(w, h, s);
  },
};

// ---------- zadání devíti coverů kapitoly 5 (čísla z revidovaných textů) ----------
const DEF = {
  '01-pisa': { motiv: 'karty', titulek: 'Čeští žáci umějí<br>matematiku hůř než<br>před dvaceti lety', pod: 'Pořád jsou ale nad průměrem vyspělých zemí',
    spec: { karty: [{ kdo: 'Rok 2003', velke: '516 bodů', pod: ['takový výsledek by dnes', 'v Evropě nepřekonal nikdo'] }, { kdo: 'Rok 2025', velke: '477 bodů', pod: ['dnešní výsledek,', 'stále nad průměrem OECD'], zv: true }] } },
  '07-propad-ve-cteni': { motiv: 'deset', titulek: 'Čeští patnáctiletí<br>čtou hůř než<br>před třemi lety', pod: 'Základ čtení nezvládá 27 % z nich, dřív 21 %',
    spec: { typ: 'clovek', kolik: 3, popis: 'zhruba tři z deseti nezvládají základ čtení' } },
  '02-nerovnost': { motiv: 'podily', titulek: 'Na rodině záleží<br>v českých školách<br>víc než jinde', pod: 'Děti z lépe a hůře zajištěných rodin se liší víc než v průměru vyspělých zemí',
    spec: { max: 110, jednotka: 'o kolik bodů testu mají lépe zajištěné děti víc', radky: [['Česko', 96, '96', true], ['průměr OECD', 85, '85']] } },
  '08-vicelete-gymnazia': { motiv: 'karty', titulek: 'Víceletá gymnázia<br>mají nejlepší výsledky,<br>ale vybírají si žáky', pod: 'Nejlepší výsledky samy neukazují, kolik žáky naučila škola',
    spec: { karty: [{ kdo: 'Hlásí se', velke: '18 %', pod: ['páťáků na osmiletá', 'gymnázia'] }, { kdo: 'Přijato', velke: '8 %', pod: ['všech páťáků,', 'polovina hlásících se'], zv: true }] } },
  '09-podpora-od-ucitelu': { motiv: 'podily', titulek: 'Učitelé se podle žáků<br>zajímají o učení<br>míň než jinde', pod: 'Ve většině hodin to říká 46 % českých žáků, v OECD 69 %',
    spec: { max: 100, jednotka: 'žáků, podle nichž se učitel zajímá o učení každého', radky: [['Česko', 46, '46 %', true], ['průměr OECD', 69, '69 %']] } },
  '03-zrizovatele': { motiv: 'deset', titulek: 'Devět z deseti obcí<br>se základní školou<br>má jen jednu', pod: 'Veřejné základní školy zřizuje 2 635 obcí',
    spec: { typ: 'skola', kolik: 9, popis: 'z deseti zřizujících obcí má jedinou školu' } },
  '10-overili-chybejici-ucitele': { rubrika: 'Ověřeno', motiv: 'karty', titulek: 'Chybějící učitelé:<br>čísla neměří<br>totéž', pod: 'Počítají se úvazky, osoby, nebo kvalifikovaní učitelé',
    spec: { karty: [{ kdo: 'Chybí na příští rok', velke: '5 400', pod: ['úvazků kvalifikovaných', 'učitelů (MŠMT)'] }, { kdo: 'Učitelé od 55 let', velke: '30 %', pod: ['učitelských úvazků', 'patří lidem 55+'], zv: true }] } },
  'explainer-pisa': { rubrika: 'Explainer', motiv: 'podily', titulek: 'Co vlastně měří<br>test PISA', pod: 'Zda patnáctiletí umějí použít, co se naučili',
    spec: { max: 560, jednotka: 'body českých patnáctiletých v testu, 2025', radky: [['přírodní vědy', 490, '490', true], ['matematika', 477, '477'], ['čtení', 468, '468']] } },
  '04-estonsko-rovnost': { rubrika: 'Komparace', motiv: 'karty', titulek: 'Estonsko má nejlepší<br>výsledky v Evropě<br>a menší rozdíly', pod: 'Samotný pozdní výběr škol to ale nevysvětluje',
    spec: { karty: [{ kdo: 'Estonsko', velke: '508 bodů', pod: ['v matematice,', 'nejvíc v Evropě'], zv: true }, { kdo: 'Česko', velke: '477 bodů', pod: ['v matematice,', 'stále nad průměrem OECD'] }] } },
  'svet-polsko-vs-finsko': { rubrika: 'Svět', motiv: 'podily', titulek: 'Polsko v matematice<br>předstihlo Finsko', pod: 'Svůj vzestup z počátku století ale ztratilo',
    spec: { max: 560, jednotka: 'body v matematice, PISA 2025', radky: [['Polsko', 484, '484', true], ['Finsko', 469, '469']] } },
  'one-pager': { rubrika: 'Přehled', motiv: 'karty', titulek: 'Čeští žáci jsou<br>pořád nad průměrem,<br>ale zhoršují se', pod: 'Hodně přitom záleží na rodině',
    spec: { karty: [{ kdo: 'Čtení', velke: '27 %', pod: ['patnáctiletých nezvládá', 'základ čtení'], zv: true }, { kdo: 'Učitelé od 55 let', velke: '30 %', pod: ['učitelských úvazků', 'patří lidem 55+'] }] } },
};

// ---------- sestavení stránky ----------
const BG = (bez) => bez ? '' : `background:radial-gradient(ellipse 80% 70% at 0% 0%,#272a59cc 0%,#272a5900 60%),radial-gradient(ellipse 70% 60% at 100% 100%,#1d3a12 0%,#1d3a1200 70%),${NAVY}`;

function coverHtml(F, d, bez, fmt) {
  const bok = d.bok && fmt === 'homepage', ps = (d.posun && d.posun[fmt]) || 0; // posun: optické vyvážení mezery nad a pod motivem (podíl velikosti titulku)
  const { W, H, m } = F;
  const dlouhy = d.titulek.replace(/<br>/g, ' ').length > 50, tz = (dlouhy ? 0.92 : 1) * (d.tz || 1), tl = dlouhy ? 1.17 : 1.1; // dlouhé titulky: menší písmo, větší řádkování
  return `<div id="cv" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${BG(bez)};font-family:'IBM Plex Sans',Arial,sans-serif;color:#fff;display:flex;flex-direction:column;padding:${F.top}px ${m}px ${F.bot}px ${m}px;box-sizing:border-box">
    <div style="display:flex;align-items:center;gap:${F.head * 0.14}px;flex:none;height:${F.head * 0.84}px">
      <div style="height:${F.head * 0.84}px;width:${F.head * 0.84 * 0.78}px;flex:none">${hlava}</div>
      <div style="font:700 ${F.hl}px/1.05 'IBM Plex Serif',Georgia,serif;color:${CORAL};white-space:nowrap">Data pro budoucí premiérku</div>
    </div>
    <div style="flex:none;margin-top:${F.head * 0.1}px;align-self:flex-end;font:600 ${F.kick}px 'IBM Plex Sans';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap"><span style="color:${CORAL};border-bottom:3px solid ${CORAL};padding-bottom:5px">${d.rubrika || 'Analýza'}</span><span style="margin-left:${F.kick * 1.4}px">05 Vzdělávání</span></div>
    <div style="margin-top:${F.head * 0.1}px;font:700 ${F.t * tz}px/${tl} 'IBM Plex Serif',Georgia,serif;flex:none">${typo(d.titulek)}</div>
    <div style="margin-top:${F.t * 0.4}px;font:500 ${F.sub}px/1.3 'IBM Plex Sans';color:#e3f6c4;max-width:${(W - 2 * m) * (bok ? 0.5 : 0.94)}px;flex:none">${typo(d.pod).replace(/[.]$/, '')}</div>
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
