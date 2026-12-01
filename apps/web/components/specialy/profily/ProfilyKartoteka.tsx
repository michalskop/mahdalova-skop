// Dlaždice řady Profily v karuselu Speciály – NÁVRH faceliftu (Kateřina 2. 12. 2026):
// místo interaktivního „archivu profilů“ (ProfilyKarta, jména pod myší) klidná řada
// kartotékových složek, které ustupují do tmy. Přední složka nese zlatou linii profilu
// (motiv řady), záložky se střídají vlevo / uprostřed / vpravo jako v kartotéce.
// Bez interaktivity: při najetí myší se celá kartotéka jen pomalu přiblíží do hloubky
// (řeší CSS dlaždice v SpecialsHero, transform-origin vzadu vpravo nahoře).

import { BARVY as C, PROFIL_D, mix } from './archiv';

const N = 16; // počet složek včetně přední
const W = 330; // šířka složky (viewBox 600×600)
const H = 380; // výška složky bez záložky
const TAB_W = 92;
const TAB_H = 26;
const X0 = 70; // přední složka
const Y0 = 150;
const DX = 15; // každá další složka vzadu: doprava…
const DY = -13; // …a nahoru
const SHRINK = 0.975; // a o kousek menší (perspektiva)
const TAB_POS = [0.06, 0.37, 0.68]; // záložky se střídají

function slozka(i: number) {
  const s = Math.pow(SHRINK, i);
  const w = W * s;
  const h = H * s;
  const x = X0 + i * DX + (W - w) / 2;
  const y = Y0 + i * DY;
  const tw = TAB_W * s;
  const th = TAB_H * s;
  const tx = x + TAB_POS[i % 3] * w;
  const r = 6 * s;
  // obrys složky se záložkou jako jedna cesta
  const d = [
    `M ${x} ${y + r}`,
    `Q ${x} ${y} ${x + r} ${y}`,
    `H ${tx}`,
    `L ${tx + 6 * s} ${y - th + r}`,
    `Q ${tx + 7 * s} ${y - th} ${tx + 6 * s + r} ${y - th}`,
    `H ${tx + tw - 6 * s - r}`,
    `Q ${tx + tw - 7 * s} ${y - th} ${tx + tw - 6 * s} ${y - th + r}`,
    `L ${tx + tw} ${y}`,
    `H ${x + w - r}`,
    `Q ${x + w} ${y} ${x + w} ${y + r}`,
    `V ${y + h - r}`,
    `Q ${x + w} ${y + h} ${x + w - r} ${y + h}`,
    `H ${x + r}`,
    `Q ${x} ${y + h} ${x} ${y + h - r}`,
    'Z',
  ].join(' ');
  const t = i / (N - 1);
  return {
    d,
    // výplň: přední složka o odstín světlejší, vzadu splývá s pozadím
    fill: i === 0 ? '#522a7a' : mix('#4a1d5e', C.bg, Math.min(1, t * 1.15)),
    stroke: i === 0 ? C.front : mix(C.front, C.back, Math.min(1, 0.3 + t * 1.3)),
    opacity: i === 0 ? 1 : 0.9 * Math.pow(1 - t, 1.3) + 0.05,
  };
}

const SLOZKY = Array.from({ length: N }, (_, i) => ({ i, ...slozka(i) }));

export default function ProfilyKartoteka() {
  return (
    <svg
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Profily: kartotéka profilů mocných"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', transformOrigin: '78% 22%' }}
    >
      <defs>
        <radialGradient id="kartotekaZare" cx="72%" cy="24%" r="75%">
          <stop offset="0" stopColor={C.glow} />
          <stop offset="1" stopColor={C.bg} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width="600" height="600" fill={C.bg} />
      <rect width="600" height="600" fill="url(#kartotekaZare)" />

      {/* složky odzadu dopředu, přední překrývá zadní */}
      {SLOZKY.slice()
        .reverse()
        .map((f) => (
          <path key={f.i} d={f.d} fill={f.fill} stroke={f.stroke} strokeWidth={1.6} opacity={f.opacity} strokeLinejoin="round" />
        ))}

      {/* zlatá linie profilu na přední složce */}
      <path
        d={PROFIL_D}
        transform={`translate(${X0 + 92} ${Y0 + 10}) scale(0.68)`}
        fill="none"
        stroke={C.front}
        strokeWidth={2.2 / 0.68}
        strokeLinecap="round"
      />
    </svg>
  );
}
