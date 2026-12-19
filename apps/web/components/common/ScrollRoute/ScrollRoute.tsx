'use client';

/**
 * ScrollRoute – a thin winding line drawn by scroll through a series of stops.
 *
 * - The shape comes from `windingRoute.ts`: a few soft waves, no two alike.
 *   `winding` changes its character per use (the route can be part of the
 *   story), everything else stays the same.
 * - No track shows the way ahead; the reader discovers it. Nothing is drawn
 *   before the first scroll.
 * - The head glides to `headAnchor` of the viewport and then travels with the
 *   reader. Its tempo matches the hover turn of SpinningLogo (1.6 s, soft
 *   start, soft stop): critically damped motion that never overshoots.
 * - The SVG is never stretched: the route is built in real px, so the drawn
 *   length always equals the head position and stop lighting is exact.
 * - End variants: `tail="node"` runs into an end marker; `tail="fade"` fades
 *   the line out over `fadeLength`.
 *
 * All values are px from the top left corner of `containerRef` (a positioned
 * element the SVG is absolutely placed in).
 */

import { RefObject, useEffect, useMemo, useRef } from 'react';
import { buildWindingRoute, Px, RouteBox, Winding } from './windingRoute';
import styles from './ScrollRoute.module.css';

export type { Px, RouteBox, Winding } from './windingRoute';

type ScrollRouteProps = {
  containerRef: RefObject<HTMLElement>;
  /** Container width in px (measure it; the route is rebuilt on change). */
  width: number;
  mobile: boolean;
  stops: Px[];
  /** The card of each stop; the line keeps out of them. */
  boxes: RouteBox[];
  end: Px;
  winding?: Winding;
  tail?: 'node' | 'fade';
  /** tail="fade": over how many px before `end.y` the line fades out. */
  fadeLength?: number;
  /** Radius of the stop markers: a stop counts as reached when the head touches its rim. */
  stopRadius?: number;
  /** Where the head settles in the viewport (fraction of its height). */
  headAnchor?: number;
  /** Over how many scrolled px the head glides from the first stop to the anchor. */
  headRamp?: number;
  /**
   * Index of the last reached stop (0 from load on), on every change.
   * `drawn` is false when the line was only placed there (load, relayout).
   */
  onReach?: (index: number, drawn: boolean) => void;
  /** Called once when the line arrives at its end. */
  onArrive?: () => void;
  /** The line counts as arrived this many px before its tip (tucked under an end marker). */
  arriveBefore?: number;
  /** Bookmark: until the line first arrives, it never draws back when the
   * reader scrolls up – it marks where they got to. After that it follows
   * the scroll again. */
  holdUntilEnd?: boolean;
};

// The end counts as reached this far before the tip once the line is on its
// final run (the soft stop would otherwise make the end logo wait 1–3 s).
const ARRIVE_LEAD = 30;
// tail="fade": the line reads as "arrived" once it has practically faded out.
const FADE_ARRIVAL = 60;
// Damping of the head: settles in about 1.6 s, like SpinningLogo.
const CALM = 3.6;
// Top speed in px/s; only a head left far behind may exceed it to catch up.
const CRUISE = 700;
const CATCH_UP_FROM = 400;
// Sampling of the path for the scroll → length table.
const SAMPLE = 6;
const SMOOTHING = 40;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const smoothstep = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

/**
 * Height → length table. The line runs level (or slightly up) in places, so
 * a plain lookup by height would shoot across them; a smoothed, always
 * rising profile spreads those stretches over more scrolling.
 */
function buildProfile(path: SVGPathElement, total: number) {
  const count = Math.ceil(total / SAMPLE) + 1;
  const sums = new Float64Array(count + 1);
  for (let i = 0; i < count; i += 1) {
    sums[i + 1] = sums[i] + path.getPointAtLength(Math.min(total, i * SAMPLE)).y;
  }
  const profile = new Float64Array(count);
  for (let i = 0; i < count; i += 1) {
    const reach = Math.min(SMOOTHING, i, count - 1 - i);
    const mean = (sums[i + reach + 1] - sums[i - reach]) / (2 * reach + 1);
    profile[i] = i ? Math.max(mean, profile[i - 1] + SAMPLE * 0.3) : mean;
  }
  return profile;
}

function lengthAt(profile: Float64Array, total: number, y: number) {
  let low = 0;
  let high = profile.length - 1;
  if (y <= profile[0]) return 0;
  if (y >= profile[high]) return total;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (profile[middle] < y) low = middle;
    else high = middle;
  }
  return Math.min(total, (low + (y - profile[low]) / (profile[high] - profile[low])) * SAMPLE);
}

export default function ScrollRoute({
  containerRef,
  width,
  mobile,
  stops,
  boxes,
  end,
  winding,
  tail = 'node',
  fadeLength = 300,
  stopRadius = 20,
  headAnchor = 0.55,
  headRamp = 360,
  onReach,
  onArrive,
  arriveBefore = 1,
  holdUntilEnd = false,
}: ScrollRouteProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const arrivedRef = useRef(false);
  const reachedRef = useRef(-1);
  // Furthest drawn share of the line (0–1), kept across relayouts.
  const furthestRef = useRef(0);
  // Latest callbacks without re-subscribing the scroll loop on every render.
  const callbacks = useRef({ onReach, onArrive });
  callbacks.current = { onReach, onArrive };

  // `key` stands in for the arrays (new on every render of the parent).
  const key = JSON.stringify([stops, boxes, end, width, mobile, winding]);
  const route = useMemo(
    () => buildWindingRoute({ stops, boxes, end, width, mobile, winding }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  const firstY = stops[0].y;
  const endY = end.y;
  const height = endY + 16;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = path.getTotalLength();
    const profile = buildProfile(path, total);
    const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const marks = route.upToStop.map((d, index) => {
      if (!index) return 0;
      probe.setAttribute('d', d);
      return probe.getTotalLength();
    });
    const arrival = total - (tail === 'fade' ? FADE_ARRIVAL : arriveBefore);
    path.setAttribute('stroke-dasharray', `${total} ${total + 10}`);

    let head = 0;
    let goal = 0;
    let speed = 0;
    let frame = 0;
    let before = 0;

    // How much of the line should be drawn at the current scroll position.
    const targetLength = () => {
      const container = containerRef.current;
      const scrollY = Math.max(0, window.scrollY);
      if (!container || scrollY <= 0) return 0;
      const viewport = window.innerHeight;
      const containerTop = container.getBoundingClientRect().top + scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - viewport);
      const firstScreenY = containerTop + firstY;
      const raw = (y: number) => {
        const headScreenY = firstScreenY + (viewport * headAnchor - firstScreenY) * smoothstep(y / headRamp);
        return y + headScreenY - containerTop;
      };
      // If the page ends too early for the head to reach the end, stretch the
      // whole run evenly instead of snapping at the bottom.
      const atBottom = raw(maxScroll);
      const stretch = atBottom < endY && atBottom > firstY ? (endY - firstY) / (atBottom - firstY) : 1;
      const y = firstY + (raw(scrollY) - firstY) * stretch;
      return y >= endY - 0.5 ? total : lengthAt(profile, total, y);
    };
    const goalLength = () => {
      const target = targetLength();
      if (!holdUntilEnd || arrivedRef.current) return target;
      return Math.max(target, furthestRef.current * total);
    };

    // Draws straight in the DOM (no React render per frame) and reports
    // reached stops from that very same head position.
    const render = (drawn: boolean) => {
      path.setAttribute('stroke-dashoffset', String(total - head));
      furthestRef.current = Math.max(furthestRef.current, head / total);
      path.setAttribute('visibility', head > 0.5 ? 'visible' : 'hidden');
      let reached = 0;
      marks.forEach((mark, index) => {
        if (head >= mark - stopRadius) reached = index;
      });
      if (reached !== reachedRef.current) {
        reachedRef.current = reached;
        callbacks.current.onReach?.(reached, drawn);
      }
      // The soft stop makes the last few px slow: count the line as arrived as
      // soon as it is on its final run and touches the end logo's rim, like
      // the stops above, not only once it has fully settled.
      if (head >= arrival - ARRIVE_LEAD && goal >= arrival && !arrivedRef.current) {
        arrivedRef.current = true;
        callbacks.current.onArrive?.();
      }
    };

    const tick = (time: number) => {
      frame = 0;
      // The frame's timestamp may precede the scroll event that asked for it.
      const dt = clamp(time - before, 4, 50) / 1000;
      before = time;
      goal = goalLength();
      const gap = goal - head;
      const decay = Math.exp(-CALM * dt);
      const pull = (speed - CALM * gap) * dt;
      let next = goal + (pull - gap) * decay;
      speed = (speed - CALM * pull) * decay;
      const limit = CRUISE + Math.max(0, Math.abs(gap) - CATCH_UP_FROM) * 4;
      if (Math.abs(next - head) > limit * dt) {
        speed = Math.sign(next - head) * limit;
        next = head + speed * dt;
      }
      if (reducedMotion || (Math.abs(goal - next) < 0.5 && Math.abs(speed) < 8)) {
        next = goal;
        speed = 0;
      }
      head = clamp(next, 0, total);
      render(true);
      if (head !== goal) frame = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame) return;
      before = performance.now();
      frame = window.requestAnimationFrame(tick);
    };

    // On load (or relayout) jump straight to the right place, no glide.
    head = goalLength();
    goal = head;
    render(false);
    const settleTimer = window.setTimeout(wake, 120);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
    };
  }, [containerRef, route, firstY, endY, tail, headAnchor, headRamp, stopRadius, arriveBefore, holdUntilEnd]);

  const fade = `linear-gradient(to bottom, #000 ${endY - fadeLength}px, transparent ${endY}px)`;

  return (
    <svg
      className={styles.route}
      viewBox={`0 0 ${width} ${height}`}
      style={{ height, ...(tail === 'fade' ? { WebkitMaskImage: fade, maskImage: fade } : null) }}
      aria-hidden="true"
    >
      {/* stroke-dasharray / -dashoffset / visibility are driven per frame */}
      <path ref={pathRef} className={styles.line} d={route.d} visibility="hidden" />
    </svg>
  );
}
