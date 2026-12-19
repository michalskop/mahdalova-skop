/**
 * windingRoute – the shape of the ScrollRoute line: a few soft waves, no two
 * alike, like a path drawn by hand. Deterministic: the same `seed` and the
 * same layout always give the same line.
 *
 * Beside a card the line wanders through the free half; to change sides it
 * crosses in the gap between two cards, so it never disappears behind them.
 */

export type Winding = {
  /** Another number = another line with the same character. */
  seed?: number;
  /** Width of the waves: 1 = default, 0 = almost straight, 2 = wide swings. */
  amplitude?: number;
  /** Vertical distance between waves: 1 = default, 0.5 = twice as many waves. */
  wavelength?: number;
};

export type RouteBox = { top: number; bottom: number; left: number; right: number; side: 'left' | 'right' };
export type Px = { x: number; y: number };
type Knot = Px & { angle: number };

// Wave widths (fraction of the free space) and vertical spacing in px.
const WAVES = [0.12, 0.2, 0.32, 0.45];
const SPACING: [number, number] = [140, 270];
const TILT = 16;
const DOWN = Math.PI / 2;

const rad = (deg: number) => (deg * Math.PI) / 180;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function randomFrom(start: number) {
  let seed = start;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth join of two knots. The handles follow how much of the way leads along
// the tangent, so the bends stay round and the line never crosses itself.
function curve(a: Knot, b: Knot, random: () => number) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);
  const handle = (knot: Knot) => {
    const along = dx * Math.cos(knot.angle) + dy * Math.sin(knot.angle);
    const length = along > 0 ? along * (0.45 + random() * 0.3) + distance * 0.07 : distance * 0.22;
    return Math.min(length, distance * 0.75);
  };
  const ha = handle(a);
  const hb = handle(b);
  const f = (value: number) => value.toFixed(1);
  return `C ${f(a.x + Math.cos(a.angle) * ha)} ${f(a.y + Math.sin(a.angle) * ha)}, `
    + `${f(b.x - Math.cos(b.angle) * hb)} ${f(b.y - Math.sin(b.angle) * hb)}, ${f(b.x)} ${f(b.y)}`;
}

/** Returns the path and, for every stop, the path up to that stop. */
export function buildWindingRoute({ stops, boxes, end, width, mobile, winding = {} }: {
  stops: Px[];
  boxes: RouteBox[];
  end: Px;
  width: number;
  mobile: boolean;
  winding?: Winding;
}) {
  const { seed = 7, amplitude = 1, wavelength = 1 } = winding;
  const random = randomFrom(seed * 7919);
  const pad = mobile ? 7 : 26;
  const edge = mobile ? 3 : 10;
  const stretch = Math.max(0.2, wavelength) * (mobile ? 0.8 : 1);

  let d = `M ${stops[0].x.toFixed(1)} ${stops[0].y.toFixed(1)}`;
  const upToStop = [d];

  stops.forEach((stop, index) => {
    const box = boxes[index];
    const next = boxes[index + 1];
    const [x0, x1] = box.side === 'left' ? [box.right + pad, width - edge] : [edge, box.left - pad];
    const middle = (x0 + x1) / 2;
    const half = Math.max(0, (x1 - x0) / 2);
    const knots: Knot[] = [{ ...stop, angle: DOWN }];

    // Waves beside the card.
    let side = random() < 0.5 ? 1 : -1;
    let drift = 0;
    let y = stop.y + (mobile ? 60 : 95);
    while (y < box.bottom - 45) {
      const wave = WAVES[Math.floor(random() * WAVES.length)];
      drift = clamp(drift + (random() - 0.5) * 0.4, -0.25, 0.25);
      knots.push({
        x: clamp(middle + half * (drift * (1 - wave) + side * wave) * amplitude, x0, Math.max(x0, x1)),
        y,
        angle: rad(90 + (random() - 0.5) * 2 * TILT),
      });
      y += (SPACING[0] + random() * (SPACING[1] - SPACING[0])) * stretch * (0.6 + wave * 0.8);
      side = -side;
    }

    if (!next) {
      // The last bend below the last card, then straight down into the end.
      const span = end.y - (box.bottom + 20);
      if (span > 110) {
        const toLeft = stop.x > end.x;
        knots.push({
          x: end.x + (toLeft ? 0.1 : -0.1) * width,
          y: box.bottom + 20 + span * 0.4,
          angle: rad(toLeft ? 142 : 38),
        });
      }
      knots.push({ ...end, angle: DOWN });
    } else {
      if (next.side !== box.side) {
        // Crossing through the gap between the cards.
        const from = box.side === 'left' ? box.right : box.left;
        const to = next.side === 'left' ? next.right : next.left;
        const room = Math.max(0, (next.top - box.bottom) / 2 - 13);
        const upOrDown = random() < 0.5 ? 1 : -1;
        knots.push({
          x: from + (to - from) * (0.4 + random() * 0.2),
          y: (box.bottom + next.top) / 2 + upOrDown * room * random() * 0.5,
          angle: rad((box.side === 'left' ? 180 : 0) + (random() - 0.5) * 16),
        });
      }
      // A stop low in its card (photo above the title): one more wave on the way.
      const target = stops[index + 1];
      const approach = target.y - next.top;
      if (approach > 170) {
        const [n0, n1] = next.side === 'left' ? [next.right + pad, width - edge] : [edge, next.left - pad];
        const room = Math.max(0, n1 - n0);
        const outward = next.side === 'left' ? 1 : -1;
        knots.push({
          x: clamp(target.x + outward * room * (0.14 + random() * 0.2) * amplitude, n0, Math.max(n0, n1)),
          y: next.top + approach * (0.38 + random() * 0.16),
          angle: rad(90 + (random() - 0.5) * 2 * TILT),
        });
      }
      knots.push({ ...target, angle: DOWN });
    }

    for (let k = 1; k < knots.length; k += 1) d += ` ${curve(knots[k - 1], knots[k], random)}`;
    if (next) upToStop.push(d);
  });

  return { d, upToStop };
}
