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
// Motivy sítotisku jsou společné s covery: motivy.js (CommonJS, načítá ho i tools/profil-cover.cjs).
// Kateřina 12. 12. 2026: pět různých motivů (sloupce The Nerve, kotouč, půlměsíc, pás, dvojice kruhů), kulaté a do ztracena.
import motivy from './motivy';

export const seedZ: (text: string) => number = motivy.seedZ;
export const SVIT: Record<string, string> = motivy.SVIT;

/** Skupiny teček kolem kresby s rovným ořezem v plátně šířky W (kresba přes celou šíři od y = nad, výška h).
 *  kresba = jméno kresby (výška očí a brady v motivy.HLAVY); strana = strana TEXTU. za = kreslit pod kresbu. */
export function motivHlavicky(W: number, nad: number, h: number, strana: 'vlevo' | 'vpravo', pozadi: string, seed: number, kresba: string,
  o: { posunA?: [number, number]; motiv?: string; zluta?: number; posunZ?: [number, number] } = {}): { barva: string; tecky: Tecka[]; za: boolean }[] {
  return motivy.motivKresby({ x0: 0, y0: nad, S: W, h, strana, pozadi, seed, u: W / 1000, kresba, o });
}
