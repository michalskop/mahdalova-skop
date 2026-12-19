// Společná geometrie a barvy „archivu profilů“ (ProfilyKarta, ProfilyHlavicka).
// Jedna linie lidského profilu (začíná na temeni) a její přesně stejné 2D kopie; zlato na ametystu.

export const PROFIL_D =
  'M 238 64 C 170 66 124 110 114 174 C 110 198 112 220 106 236 C 98 252 86 268 72 290 C 66 300 74 308 90 310 C 88 322 84 332 94 340 C 86 348 88 360 98 366 C 94 388 100 408 130 418 C 150 424 166 422 174 442 L 182 540';

// paleta (ThemeProvider.tsx): brandYellow.6, brandAmethyst.7–9
export const BARVY = {
  bg: '#351040',
  glow: '#522a7a',
  front: '#ffcf02',
  back: '#6e227d',
  hi: '#ffe680',
  tab: '#ffcf02',
  tabTxt: '#351040',
  tabLow: '#351040',
  tabSub: '#ffcf02',
  plan: '#c49ad8',
  text: '#faf5fc',
};

export function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, k) => Math.round(v + (pb[k] - v) * t).toString(16).padStart(2, '0')).join('');
}

/** Barva a průhlednost i-té kopie (0 = přední) z celkem n linek, z toho `jmen` pojmenovaných. */
export function vzhledLinky(i: number, n: number, jmen: number) {
  const t = i / (n - 1);
  const archiv = n - jmen;
  return {
    barva: i === 0 ? BARVY.front : mix(BARVY.front, BARVY.back, Math.min(1, 0.35 + t * 1.2)),
    // zaokrouhleno: Math.pow dává na serveru a v prohlížeči jinou poslední číslici → chyba hydratace
    pruhlednost: i === 0 ? 1 : i < jmen ? 0.8 : Math.round(850 * Math.pow(1 - (i - jmen) / archiv, 1.6)) / 1000,
  };
}

/** Body základní linie (pro hledání nejbližší linky pod myší). */
export function bodyLinie(p: SVGPathElement, kroku = 90): [number, number][] {
  const L = p.getTotalLength();
  return Array.from({ length: kroku + 1 }, (_, k) => {
    const q = p.getPointAtLength((L * k) / kroku);
    return [q.x, q.y];
  });
}
