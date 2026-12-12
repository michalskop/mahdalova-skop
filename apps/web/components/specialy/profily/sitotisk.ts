// Pop-art sítotisk v hlavičce profilu (Kateřina 12. 12. 2026, vzor: její covery Svobodná média s retro televizí):
// jedno souvislé rastrové pole – kuličky v pravidelné mřížce, u jádra velké a skoro se dotýkají, k okraji se plynule
// zmenšují, žádné díry ani rozházené tečky, žádná svatozář kolem hlavy. Pole vychází zpoza ramene a stoupá k uchu,
// leží ZA kresbou a vybíhá do volné plochy; malý akcent (žlutá) na druhém rameni. Stejný výpočet mají covery
// (tools/profil-cover.cjs → rastr) – při změně upravit obojí.

export type Tecka = [number, number, number]; // cx, cy, r

type Rastr = {
  ax: number; ay: number; // kotva = jádro pole (za ramenem)
  smer: number; // směr od jádra ven (rad, 0 = doprava, -π/2 = nahoru): tam se tečky zmenšují
  delka: number; sirka: number; krok: number; rMax: number;
};

/** pravidelné rastrové pole: mřížka srovnaná se směrem pole, velikost teček plynule klesá od jádra */
export function rastr({ ax, ay, smer, delka, sirka, krok, rMax }: Rastr): Tecka[] {
  const dx = Math.cos(smer), dy = Math.sin(smer); // podél pole
  const nx = -dy, ny = dx; // napříč
  const out: Tecka[] = [];
  const s0 = -delka * 0.2;
  for (let s = s0; s <= delka; s += krok)
    for (let q = -sirka / 2; q <= sirka / 2 + 0.01; q += krok) {
      const t = (s - s0) / (delka - s0); // 0 jádro … 1 konec
      const e = Math.hypot(q / (sirka / 2), (t - 0.5) * 2); // tvar pole (elipsa)
      if (e > 1) continue;
      const r = rMax * Math.pow(1 - t, 0.75) * Math.sqrt(1 - Math.pow(e, 4));
      if (r < krok * 0.06) continue;
      out.push([Math.round((ax + s * dx + q * nx) * 10) / 10, Math.round((ay + s * dy + q * ny) * 10) / 10, Math.round(r * 10) / 10]);
    }
  return out;
}

/**
 * Tečky pro kresbu s rovným ořezem v plátně W × H (kresba přes celou šíři, spodkem na dolním okraji, nahoře rezerva `nad`).
 * strana = strana TEXTU (tam se kresba dívá). Hlavní pole jde zpoza ramene u týlu (od textu), pokud `pole` neurčí jinak.
 */
export function teckyHlavicky(W: number, H: number, nad: number, strana: 'vlevo' | 'vpravo', pole?: { strana?: 'vlevo' | 'vpravo'; uhel?: number }) {
  const h = H - nad;
  const tyl = strana === 'vlevo' ? 1 : -1;
  const sm = pole?.strana === 'vpravo' ? 1 : pole?.strana === 'vlevo' ? -1 : tyl; // strana obrázku s hlavním polem
  const krok = W * 0.03;
  // výchozí směr: ven a nahoru k uchu (−60° vpravo, −120° vlevo); pole.uhel ve stupních přebije
  const smer = ((pole?.uhel ?? (sm > 0 ? -60 : -120)) * Math.PI) / 180;
  const hlavni = rastr({ ax: W * 0.5 + sm * W * 0.3, ay: nad + h * 0.86, smer, delka: h * 0.9, sirka: W * 0.42, krok, rMax: krok * 0.48 });
  const akcent = rastr({ ax: W * 0.5 - sm * W * 0.44, ay: nad + h * 0.96, smer: sm > 0 ? (-150 * Math.PI) / 180 : (-30 * Math.PI) / 180,
    delka: h * 0.42, sirka: W * 0.2, krok, rMax: krok * 0.44 });
  return { hlavni, akcent };
}

// ── Skvrny teček podle The Nerve (Kateřina 12. 12. 2026, vzor: portrét Stewarta Leeho na titulce thenerve.news) ──
// Stejný výpočet jako covery (tools/profil-cover.cjs → skvrna, skvrnyKresby) – při změně upravit obojí.
// Oválné skvrny do ztracena (žádné hranaté hrany), pravidelná mřížka v jiném úhlu pro každou barvu, tečky smí přes vlasy
// a ramena, kolem obličeje volný ovál. Barvy jen z palety: inkoust #101432, žlutá #ffcf02, jasný odstín barvy osobnosti.

function nahoda(seed: number) { // mulberry32 – stejný profil = stejné tečky
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function seedZ(text: string) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

export const SVIT: Record<string, string> = {
  '#351040': '#b262c0', '#023440': '#33b9d9', '#431320': '#d85a74', '#24150b': '#a87d58', '#272a59': '#697fe6',
  '#042319': '#12b886', '#7d1810': '#ff5c4a', '#101432': '#697fe6', '#c93020': '#ff5c4a', '#a81134': '#ff1a4a',
  '#a03250': '#d85a74', '#9f319e': '#b262c0', '#994800': '#ff7f2a', '#4a51ab': '#697fe6', '#06677d': '#33b9d9',
  '#0b6b4e': '#12b886', '#383d82': '#5e66d5', '#4c4f8e': '#697fe6', '#2f325c': '#5e66d5', '#044d5e': '#1a9fbd',
  '#a32318': '#ff3f30', '#812840': '#d85a74', '#663200': '#ff7f2a', '#8b6240': '#ff934d', '#6267a3': '#697fe6',
};

type Skvrna = { cx: number; cy: number; L: number; Wd: number; osa: number; mrizka: number; krok: number; rMax: number; konec: number;
  rnd: () => number; volno?: (x: number, y: number) => number };

function skvrna({ cx, cy, L, Wd, osa, mrizka, krok, rMax, konec, rnd, volno }: Skvrna): Tecka[] {
  const ca = Math.cos(osa), sa = Math.sin(osa), cm = Math.cos(mrizka), sm = Math.sin(mrizka);
  const f = [rnd() * 6.28, rnd() * 6.28];
  const R = Math.hypot(L, Wd) * 0.6, out: Tecka[] = [];
  for (let i = -R; i <= R; i += krok) for (let j = -R; j <= R; j += krok) {
    const x = cx + i * cm - j * sm, y = cy + i * sm + j * cm;
    const u = (x - cx) * ca + (y - cy) * sa, v = -(x - cx) * sa + (y - cy) * ca;
    const th = Math.atan2(v, u);
    const okraj = 1 + 0.07 * Math.sin(2 * th + f[0]) + 0.05 * Math.sin(3 * th + f[1]);
    const d = Math.hypot(u / (L / 2), v / (Wd / 2)) / okraj;
    if (d >= 1) continue;
    const t = u / L + 0.5;
    const bok = Math.pow(1 - d * d, 0.4);
    const vz = volno ? volno(x, y) : 1;
    const r = rMax * (1 - konec * t) * bok * vz * (0.94 + rnd() * 0.12);
    if (r < krok * 0.1) continue;
    out.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(r * 10) / 10]);
  }
  return out;
}

/** Čtyři skupiny teček kolem kresby s rovným ořezem v plátně W × H (kresba přes celou šíři od y = nad, výška h).
 *  strana = strana TEXTU. Vrací skupiny v pořadí kreslení (všechny před kresbou). */
export function skvrnyHlavicky(W: number, nad: number, h: number, strana: 'vlevo' | 'vpravo', pozadi: string, seed: number, posunA: [number, number] = [0, 0]) {
  const rnd = nahoda(seed);
  const u = W / 1000;
  const ven = strana === 'vpravo' ? -1 : 1;
  const S = W, hx = S * 0.5, hy = nad + h * 0.33, hs = S * 0.45, brada = nad + h * 0.58;
  const deg = (d: number) => (d * Math.PI) / 180;
  const kv = 0.9 + rnd() * 0.2;
  const fx = hx, fy = hy + hs * 0.06, frx = hs * 0.4, fry = hs * 0.56;
  const volno = (x: number, y: number) => Math.max(0, Math.min(1, (Math.hypot((x - fx) / frx, (y - fy) / fry) - 1) / 0.45));
  const A: Skvrna = { cx: hx + ven * hs * 0.74 + posunA[0] * hs, cy: hy + hs * (0.5 + posunA[1]), L: hs * 2.05 * kv, Wd: hs * 0.62, osa: deg(-90 + ven * 14), mrizka: 0, krok: 27 * u, rMax: 11.5 * u, konec: 0.45, rnd: nahoda(seed + 99), volno };
  const B: Skvrna = { cx: hx + ven * hs * 0.42, cy: hy - hs * 0.5, L: hs * 1.05, Wd: hs * 0.42, osa: deg(-90 + ven * 22), mrizka: deg(45), krok: 19 * u, rMax: 7 * u, konec: 0.8, rnd, volno };
  const C: Skvrna = { cx: hx - ven * hs * 0.82, cy: hy + hs * 0.95, L: hs * 1.55 * kv, Wd: hs * 0.75, osa: deg(-90 - ven * 30), mrizka: deg(45), krok: 26 * u, rMax: 11 * u, konec: 0.6, rnd, volno };
  const D: Skvrna = { cx: hx - ven * hs * 0.55, cy: Math.min(nad + h - hs * 0.3, brada + hs * 0.95), L: hs * 0.9, Wd: hs * 0.5, osa: deg(-90 - ven * 40), mrizka: deg(75), krok: 23 * u, rMax: 8 * u, konec: 0.5, rnd, volno };
  // pořadí jako na coverech: inkoust u ramene, inkoust nad hlavou, jasná barva osobnosti, žlutá
  const c = skvrna(C), b = skvrna(B), a = skvrna(A), d = skvrna(D);
  return [
    { barva: '#101432', tecky: c }, { barva: '#101432', tecky: b },
    { barva: SVIT[pozadi] ?? pozadi, tecky: a }, { barva: '#ffcf02', tecky: d },
  ];
}
