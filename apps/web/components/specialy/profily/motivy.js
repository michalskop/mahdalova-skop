// Motivy sítotisku řady Profily – společné pro covery (tools/profil-cover.cjs) i hlavičku na webu (sitotisk.ts → ProfilHero).
// CommonJS bez závislostí, aby ho načetl Node (generátor coverů) i Next (import z TS). Při změně se mění obojí najednou.
//
// Kateřina 12. 12. 2026: tvary teček nesmí být klon jednoho tvaru – každý profil dostane jeden z pěti motivů
// (inspirace: The Nerve, risograf, Lichtenstein): sloupce The Nerve, kotouč za hlavou, půlměsíc kolem týla, diagonální pás
// s přechodem velikosti teček, dvojice přesazených kruhů. Všechny tvary kulaté a do ztracena, barvy jen z palety:
// inkoust #101432, žlutá #ffcf02 a jasný odstín barvy osobnosti (SVIT). Obličej zůstává čistý (volný ovál),
// motivy „za“ leží pod kresbou (vykouknou kolem siluety), „před“ smí přes vlasy a sako.

const NAVY = '#101432';
const ZLUTA = '#ffcf02';

function nahoda(seed) { // mulberry32 – stejný profil = stejné tečky
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function seedZ(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

// Jasný odstín barvy osobnosti pro tečky: stejná škála palety, světlejší stupeň.
const SVIT = {
  '#351040': '#b262c0', '#023440': '#33b9d9', '#431320': '#d85a74', '#24150b': '#a87d58', '#272a59': '#697fe6',
  '#042319': '#12b886', '#7d1810': '#ff5c4a', '#101432': '#697fe6', '#c93020': '#ff5c4a', '#a81134': '#ff1a4a',
  '#a03250': '#d85a74', '#9f319e': '#b262c0', '#994800': '#ff7f2a', '#4a51ab': '#697fe6', '#06677d': '#33b9d9',
  '#0b6b4e': '#12b886', '#383d82': '#5e66d5', '#4c4f8e': '#697fe6', '#2f325c': '#5e66d5', '#044d5e': '#1a9fbd',
  '#a32318': '#ff3f30', '#812840': '#d85a74', '#663200': '#ff7f2a', '#8b6240': '#ff934d', '#6267a3': '#697fe6',
};

// Výška očí a brady v kresbě s rovným ořezem v2 (podíl ŠÍŘKY kresby od horního okraje), odečteno z mřížky 12. 12. 2026.
// Slouží k jednotné velikosti hlavy a výšce brady na coverech a k umístění teček kolem hlavy. Nová kresba = nový řádek.
const HLAVY = {
  'andrej-babis': [0.33, 0.55], 'andrej-kiska': [0.33, 0.55], 'barack-obama': [0.37, 0.6], 'bohuslav-sobotka': [0.42, 0.68],
  'dolly-parton': [0.38, 0.63], 'donald-trump': [0.37, 0.58], 'eduard-heger': [0.35, 0.57], 'friedrich-merz': [0.32, 0.53],
  'giorgia-meloni': [0.4, 0.63], 'igor-matovic': [0.36, 0.57], 'ivan-gasparovic': [0.4, 0.62], 'iveta-radicova': [0.42, 0.62],
  'jan-fischer': [0.35, 0.56], 'jiri-paroubek': [0.35, 0.57], 'jiri-rusnok': [0.33, 0.56], 'josef-tosovsky': [0.35, 0.57],
  'jozef-moravcik': [0.37, 0.57], 'kamala-harris': [0.37, 0.58], 'karin-kneissl': [0.38, 0.58], 'karol-nawrocki': [0.33, 0.55],
  'ludovit-odor': [0.35, 0.58], 'michael-jackson-v4': [0.4, 0.63], 'michael-jackson': [0.4, 0.63], 'michal-kovac': [0.42, 0.63],
  'michelle-obama-v2': [0.43, 0.63], 'mikulas-dzurinda': [0.36, 0.58], 'milos-zeman': [0.35, 0.57], 'mirek-topolanek': [0.35, 0.56],
  'nicusor-dan': [0.34, 0.56], 'peter-pellegrini': [0.36, 0.58], 'peter-thiel': [0.37, 0.59], 'petr-fiala': [0.37, 0.59],
  'petr-necas': [0.37, 0.58], 'petr-necas-v2': [0.37, 0.63], 'petr-pavel': [0.35, 0.57], 'robert-fico': [0.35, 0.56], 'rudolf-schuster': [0.37, 0.6],
  'stanislav-gross': [0.38, 0.6], 'vaclav-havel': [0.31, 0.52], 'vaclav-klaus': [0.34, 0.56], 'vladimir-meciar': [0.38, 0.6],
  'vladimir-putin': [0.33, 0.54], 'vladimir-spidla': [0.33, 0.52], 'zuzana-caputova': [0.33, 0.52],
};
const HLAVA_VYCHOZI = [0.35, 0.57];

const MOTIVY = ['nerve', 'kruh', 'mesic', 'pas', 'dvojice'];

/** Mřížka teček v úhlu `mrizka` kolem (cx, cy) do poloměru R; tvar(x, y) → [d, s]: d = vzdálenost od středu tvaru
 *  (1 = okraj), s = velikost tečky 0–1 (přechod uvnitř tvaru). Vnější ~55 % se tečky plynule zmenší k nule. */
function pole({ cx, cy, R, mrizka, krok, rMax, tvar, rnd, volno, jen }) {
  const cm = Math.cos(mrizka), sm = Math.sin(mrizka), out = [];
  for (let i = -R; i <= R; i += krok) for (let j = -R; j <= R; j += krok) {
    const x = cx + i * cm - j * sm, y = cy + i * sm + j * cm;
    const [d, s] = tvar(x, y);
    if (d >= 1) continue;
    const g = Math.max(0, Math.min(1, (1 - d) / 0.55)), bok = g * g * (3 - 2 * g);
    const r = rMax * s * bok * (volno ? volno(x, y) : 1) * (0.94 + rnd() * 0.12);
    if (r < rMax * 0.07) continue;
    if (jen && !jen(x, y)) continue;
    out.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(r * 10) / 10]);
  }
  return out;
}
const okrajSum = (rnd) => { const f = [rnd() * 6.28, rnd() * 6.28]; return (th) => 1 + 0.07 * Math.sin(2 * th + f[0]) + 0.05 * Math.sin(3 * th + f[1]); };
/** ovál podél osy (L × Wd), tečky se zmenšují od začátku osy ke konci (konec) */
const oval = ({ cx, cy, L, Wd, osa, konec = 0.5, rnd, sup = 2 }) => {
  const ca = Math.cos(osa), sa = Math.sin(osa), ok = okrajSum(rnd);
  return { R: Math.hypot(L, Wd) * 0.6, tvar: (x, y) => {
    const u = (x - cx) * ca + (y - cy) * sa, v = -(x - cx) * sa + (y - cy) * ca;
    const d = Math.pow(Math.abs(u / (L / 2)) ** sup + Math.abs(v / (Wd / 2)) ** sup, 1 / sup) / ok(Math.atan2(v, u));
    return [d, 1 - konec * (u / L + 0.5)];
  } };
};
/** kotouč: největší tečky uprostřed, k okraji menší (radialne) */
const kruh = ({ cx, cy, R, radialne = 0.7, rnd }) => {
  const ok = okrajSum(rnd);
  return { R: R * 1.15, tvar: (x, y) => { const q = Math.hypot(x - cx, y - cy) / R; return [q / ok(Math.atan2(y - cy, x - cx)), 1 - radialne * Math.pow(Math.min(q, 1), 1.3)]; } };
};
/** půlměsíc: oblouk poloměru Rm a tloušťky w od úhlu a0 v rozsahu span, tečky se zmenšují podél oblouku */
const mesic = ({ cx, cy, Rm, w, a0, span, konec = 0.6 }) => ({ R: Rm + w, tvar: (x, y) => {
  const q = Math.hypot(x - cx, y - cy);
  let da = Math.atan2(y - cy, x - cx) - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
  const tlust = w * (0.55 + 0.45 * Math.cos((da / (span / 2)) * Math.PI / 2)); // k cípům se ztenčuje
  const d = Math.pow(Math.abs((q - Rm) / (tlust / 2)) ** 2 + Math.abs(da / (span / 2)) ** 2.5, 1 / 2);
  return [d, 1 - konec * (da / span + 0.5)];
} });

/**
 * Skupiny teček kolem kresby. x0, y0 = levý horní roh kresby, S = šířka kresby, h = výška; strana = strana TEXTU;
 * u = měřítko (1 = plátno 1000 px); kresba = jméno kresby (HLAVY); o = { motiv, posunA, oblicej, hx, otocit, jen }.
 * Vrací [{ barva, tecky: [[x, y, r]], za }] v pořadí kreslení.
 */
function motivKresby({ x0, y0, S, h, strana, pozadi, seed, u, kresba, H = Infinity, o = {} }) {
  const rnd = nahoda(seed);
  const [oko, brada0] = HLAVY[kresba] ?? HLAVA_VYCHOZI;
  const ven = (strana === 'vpravo' ? -1 : 1) * (o.otocit ? -1 : 1); // +1 = týl vpravo (text vlevo)
  const hx = x0 + S * (0.5 + (o.hx ?? 0));
  const hs = (brada0 - oko) * S * 2.05; // šířka hlavy
  const hy = y0 + (oko - 0.04) * S; // střed hlavy
  const brada = y0 + brada0 * S;
  const svit = SVIT[pozadi] ?? pozadi;
  const deg = (d) => (d * Math.PI) / 180;
  const motiv = o.motiv ?? MOTIVY[seed % MOTIVY.length];
  const kv = 0.9 + rnd() * 0.2;
  const fx = hx + (o.oblicej?.[0] ?? 0) * hs, fy = hy + hs * (0.06 + (o.oblicej?.[1] ?? 0)), frx = hs * 0.4, fry = hs * 0.56;
  const volno = (x, y) => Math.max(0, Math.min(1, (Math.hypot((x - fx) / frx, (y - fy) / fry) - 1) / 0.45));
  const dole = Math.min(H - hs * 0.3, brada + hs * 0.95); // žlutá na saku, ne pod spodní okraj
  const zl = o.zluta ?? 1; // větší žlutá – zakryje useknuté rameno kresby (Nečas, Kateřina 12. 12. 2026)
  const skup = [];
  const pridej = (barva, za, mrizka, krok, rMax, t, r2 = rnd) => skup.push({ barva, za,
    tecky: pole({ cx: t.cx, cy: t.cy, R: t.R, mrizka: deg(mrizka), krok: krok * u, rMax: rMax * u, tvar: t.tvar, rnd: r2, volno: za ? null : volno, jen: o.jen }) });
  const P = (cx, cy) => ({ cx, cy });

  if (motiv === 'nerve') { // The Nerve: jasný sloupec u týlu, inkoust nad ramenem a u týlu, žlutá na saku
    const ROZ = 1.3;
    const A = { ...P(hx + ven * hs * 0.74 + (o.posunA?.[0] ?? 0) * hs, hy + hs * (0.5 + (o.posunA?.[1] ?? 0))) };
    const C = P(hx - ven * hs * 0.82, hy + hs * 0.95), B = P(hx + ven * hs * 0.95, Math.max(hy - hs * 0.42, y0 + hs * 0.3)), D = P(hx - ven * hs * 0.55, dole);
    pridej(NAVY, false, 45, 26, 11, { ...C, ...oval({ ...C, L: hs * 1.55 * kv * ROZ, Wd: hs * 0.75 * ROZ, osa: deg(-90 - ven * 30), konec: 0.6, rnd }) });
    pridej(NAVY, false, 45, 19, 7, { ...B, ...oval({ ...B, L: hs * 1.05 * ROZ, Wd: hs * 0.5 * ROZ, osa: deg(-90 + ven * 38), konec: 0.8, rnd }) });
    const rA = nahoda(seed + 99);
    pridej(svit, false, 0, 27, 11.5, { ...A, ...oval({ ...A, L: hs * 2.05 * kv * ROZ, Wd: hs * 0.62 * ROZ, osa: deg(-90 + ven * 14), konec: 0.45, rnd: rA }) }, rA);
    pridej(ZLUTA, false, 75, 23, 8, { ...D, ...oval({ ...D, L: hs * 0.9 * ROZ * zl, Wd: hs * 0.5 * ROZ * zl, osa: deg(-90 - ven * 40), konec: 0.5, rnd }) });
  } else if (motiv === 'kruh') { // pop-art kotouč za hlavou (posunutý k týlu), inkoust u ramene, žlutý kroužek na saku
    const K = P(hx + ven * hs * 0.38, hy - hs * 0.05), C = P(hx - ven * hs * 0.85, hy + hs * 1.05), D = P(hx + ven * hs * 0.72, dole);
    pridej(svit, true, 15, 24, 12, { ...K, ...kruh({ ...K, R: hs * 1.12 * kv, radialne: 0.65, rnd }) });
    pridej(NAVY, false, 45, 21, 8.5, { ...C, ...oval({ ...C, L: hs * 1.5, Wd: hs * 0.95, osa: deg(-90 - ven * 20), konec: 0.55, rnd }) });
    pridej(ZLUTA, false, 70, 21, 8, { ...D, ...kruh({ ...D, R: hs * 0.5 * zl, radialne: 0.5, rnd }) });
  } else if (motiv === 'mesic') { // půlměsíc kolem týla za hlavou, inkoustový kotouč u ramene na straně textu, žlutý pás přes sako na straně týlu
    const a0 = ven > 0 ? deg(-25) : deg(205);
    const M = P(hx + ven * hs * 0.05, hy + hs * 0.05), B = P(hx - ven * hs * 1.0, hy + hs * 1.0), D = P(hx + ven * hs * (0.55 + (o.posunZ?.[0] ?? 0)), dole + hs * (o.posunZ?.[1] ?? 0));
    pridej(svit, true, 0, 24, 11.5, { ...M, ...mesic({ ...M, Rm: hs * 0.92, w: hs * 0.62, a0, span: deg(170), konec: 0.55 }) });
    pridej(NAVY, false, 45, 21, 9, { ...B, ...kruh({ ...B, R: hs * 0.6 * kv, radialne: 0.55, rnd }) });
    pridej(ZLUTA, false, 75, 22, 8, { ...D, ...oval({ ...D, L: hs * 1.4 * zl, Wd: hs * 0.45 * zl, osa: deg(-ven * 25), konec: 0.6, rnd, sup: 3 }) });
  } else if (motiv === 'pas') { // diagonální pás za postavou zdola od textu nahoru k týlu, velké tečky dole
    const Q = P(hx + ven * hs * 0.35, hy + hs * 0.35), B = P(hx + ven * hs * 1.05, hy - hs * 0.55), D = P(hx - ven * hs * 0.6, dole);
    pridej(svit, true, 0, 25, 12, { ...Q, ...oval({ ...Q, L: hs * 3.6, Wd: hs * 0.95 * kv, osa: deg(-90 + ven * 48), konec: 0.75, rnd, sup: 3.2 }) });
    pridej(NAVY, false, 45, 18, 7, { ...B, ...kruh({ ...B, R: hs * 0.4, radialne: 0.5, rnd }) });
    pridej(ZLUTA, false, 75, 22, 8, { ...D, ...oval({ ...D, L: hs * 0.95 * zl, Wd: hs * 0.6 * zl, osa: deg(-90 - ven * 35), konec: 0.5, rnd }) });
  } else { // 'dvojice': dva přesazené kruhy jako u risografu – barva u temene, inkoust u ramene na straně týlu
    const K1 = P(hx + ven * hs * 0.62, hy - hs * 0.3), K2 = P(hx + ven * hs * 1.0, hy + hs * 0.7), D = P(hx - ven * hs * 0.75, dole);
    pridej(svit, true, 10, 23, 11, { ...K1, ...kruh({ ...K1, R: hs * 0.85 * kv, radialne: 0.45, rnd }) });
    pridej(NAVY, true, 45, 22, 9, { ...K2, ...kruh({ ...K2, R: hs * 0.7, radialne: 0.55, rnd }) });
    pridej(ZLUTA, false, 75, 21, 8, { ...D, ...kruh({ ...D, R: hs * 0.55 * zl, radialne: 0.4, rnd }) });
  }
  return skup;
}

module.exports = { NAVY, ZLUTA, nahoda, seedZ, SVIT, HLAVY, HLAVA_VYCHOZI, MOTIVY, motivKresby };
