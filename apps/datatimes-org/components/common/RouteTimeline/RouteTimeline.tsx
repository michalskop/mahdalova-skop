'use client';

/**
 * RouteTimeline – the "wavy" timeline (vlnovka) first built for /o-nas.
 *
 * Alternative to the classic Timeline: cards alternate left / right, a thin
 * scroll-driven line (ScrollRoute) winds freely between them and runs through
 * a donut logo next to each card's title. Logos are grey until the line
 * reaches them, then light up for the rest of the visit and turn once; every logo also turns 360° on
 * hover. Optionally (`lightUpCards`, off by default) the cards do the same:
 * their content waits dimmed and grey and lights up together with its logo.
 * A choice per use – it suits the KVIFF special, not /o-nas. The line ends in a final donut that does the same.
 *
 * - Items carry their own card content (any ReactNode with an <h3> title –
 *   the stop sits level with the first <h3>, else with the card's middle).
 * - The end: by default an own donut below the last card. With `endSelector`
 *   the line instead runs into an element elsewhere on the page (/o-nas:
 *   the logo of the closing note) and `onArrive` tells the page to light it.
 *   `tail="fade"` ends with a fading line, no logo.
 * - `winding` sets the character of the line for this timeline (seed,
 *   amplitude, wavelength).
 */

import { CSSProperties, ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import ScrollRoute, { RouteBox, Winding } from '../ScrollRoute/ScrollRoute';
import SpinningLogo from './SpinningLogo';
import styles from './RouteTimeline.module.css';

export type RouteTimelineItem = {
  id: string;
  /** Which side the card sits on (desktop). Alternate them. */
  side: 'left' | 'right';
  content: ReactNode;
  /** Stop position, fraction of the width (desktop). Default by side: left card → 0.7, right → 0.3. */
  x?: number;
  /** Stop position on mobile. Default by side: left card → right edge, right card → left edge. */
  xMobile?: number;
  /** Extra class for the card (e.g. centred content). */
  cardClassName?: string;
};

type RouteTimelineProps = {
  items: RouteTimelineItem[];
  /** CSS selector of an element outside the timeline the line runs into (its top rim). */
  endSelector?: string;
  /** How the line ends when there is no `endSelector`. */
  tail?: 'node' | 'fade';
  /** Called once when the line arrives at its end. */
  onArrive?: () => void;
  /** Shape of the line; leave out for the default. */
  winding?: Winding;
  /** Cards wait dimmed and grey until the line reaches them (off by default). */
  lightUpCards?: boolean;
  /** The line marks how far the reader got: no drawing back on scroll up
   * until it has reached the end once (off by default). */
  holdLine?: boolean;
  /** Vertical gap between cards in px (the line crosses through it). */
  gap?: number;
  className?: string;
  style?: CSSProperties;
};

type Layout = {
  centers: number[];
  nodes: number[];
  boxes: RouteBox[];
  height: number;
  width: number;
  mobile: boolean;
};

const DEFAULT_X = { left: 0.7, right: 0.3 };
const DEFAULT_X_MOBILE = { left: 710 / 760, right: 50 / 760 };
// The line's tip tucks this far under the end logo (which sits above it).
const END_TUCK = 10;
// Own end logo (no endSelector): space above it and its size.
const END_GAP = 72;
const END_SIZE = 64;
const FADE_LENGTH = 260;
// Keep in sync with the media query in RouteTimeline.module.css.
const MOBILE_BREAKPOINT = 640;
const TOP = 24;

export default function RouteTimeline({
  items,
  endSelector,
  tail = 'node',
  onArrive,
  winding,
  lightUpCards = false,
  holdLine = false,
  gap = 72,
  className,
  style,
}: RouteTimelineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  // Furthest stop reached during this visit: what is lit stays lit when the
  // reader scrolls back up (until the page is reloaded).
  const [furthest, setFurthest] = useState(-1);
  const [arrived, setArrived] = useState(0);
  // Turns made by the arriving line, per stop.
  const [turns, setTurns] = useState<number[]>(() => items.map(() => 0));
  const reachedRef = useRef(0);
  const [layout, setLayout] = useState<Layout>({
    centers: items.map((_, index) => 300 + index * 500),
    nodes: items.map((_, index) => 300 + index * 500),
    boxes: items.map((item, index) => ({
      top: 100 + index * 500,
      bottom: 500 + index * 500,
      left: item.side === 'left' ? 0 : 440,
      right: item.side === 'left' ? 560 : 1000,
      side: item.side,
    })),
    height: items.length * 500 + 100,
    width: 1000,
    mobile: false,
  });
  const [externalEndY, setExternalEndY] = useState<number | null>(null);

  const ownEnd = !endSelector;
  const ownEndTop = layout.height + END_GAP;
  const endY = ownEnd
    ? tail === 'fade' ? layout.height + FADE_LENGTH * 0.6 : ownEndTop
    : externalEndY ?? layout.centers[layout.centers.length - 1] + 360;
  const sectionHeight = ownEnd
    ? tail === 'fade' ? endY : ownEndTop + END_SIZE
    : layout.height;

  const routeStops = items.map((item, index) => ({
    y: layout.nodes[index],
    x: item.x ?? DEFAULT_X[item.side],
    xMobile: item.xMobile ?? DEFAULT_X_MOBILE[item.side],
  }));

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-route-card]'));
    const measure = () => {
      let top = TOP;
      const centers: number[] = [];
      const boxes: RouteBox[] = [];
      const sectionLeft = section.getBoundingClientRect().left;
      // Each logo sits level with its card's title, not the card's middle.
      const nodes = cards.map((card) => {
        const cardRect = card.getBoundingClientRect();
        const title = card.querySelector('h3')?.getBoundingClientRect();
        const titleOffset = title
          ? title.top + title.height / 2 - cardRect.top : cardRect.height / 2;
        centers.push(top + cardRect.height / 2);
        boxes.push({
          top,
          bottom: top + cardRect.height,
          left: cardRect.left - sectionLeft,
          right: cardRect.right - sectionLeft,
          side: card.dataset.side === 'right' ? 'right' : 'left',
        });
        const node = top + titleOffset;
        top += cardRect.height + gap;
        return node;
      });
      const next: Layout = {
        centers,
        nodes,
        boxes,
        height: top - gap + 48,
        width: section.getBoundingClientRect().width,
        mobile: window.innerWidth <= MOBILE_BREAKPOINT,
      };
      setLayout((previous) => (JSON.stringify(previous) === JSON.stringify(next) ? previous : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    cards.forEach((card) => observer.observe(card));
    // Fallbacks for late fonts / images and environments without observer callbacks.
    window.addEventListener('load', measure);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', measure);
      window.removeEventListener('resize', measure);
    };
  }, [items.length, gap]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const target = endSelector ? document.querySelector<HTMLElement>(endSelector) : null;
    if (!section || !target) return;
    const measureEnd = () => {
      const offset = target.getBoundingClientRect().top - section.getBoundingClientRect().top;
      setExternalEndY((previous) => (previous === offset ? previous : offset));
    };
    measureEnd();
    window.addEventListener('resize', measureEnd);
    return () => window.removeEventListener('resize', measureEnd);
  }, [layout, endSelector]);

  // A first turn says hello: these circles move.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTurns((previous) => previous.map((count, index) => (index === 0 ? count + 1 : count)));
    }, 500);
    return () => window.clearTimeout(timer);
  }, []);

  const handleReach = (index: number, drawn: boolean) => {
    const previous = reachedRef.current;
    reachedRef.current = index;
    setActive(Math.max(0, index));
    setFurthest((previousFurthest) => Math.max(previousFurthest, index, 0));
    // Every stop the line has just drawn itself into turns once.
    if (drawn && index > previous) {
      setTurns((counts) => counts.map((count, i) => (i > previous && i <= index ? count + 1 : count)));
    }
  };

  const routeTail = ownEnd ? tail : 'node';

  return (
    <div
      ref={sectionRef}
      className={`${styles.timeline} ${lightUpCards ? styles.lightUpCards : ''} ${className ?? ''}`}
      style={{ height: sectionHeight, ...style }}
    >
      <ScrollRoute
        containerRef={sectionRef}
        width={layout.width}
        mobile={layout.mobile}
        stops={routeStops.map((stop) => ({
          x: (layout.mobile ? stop.xMobile : stop.x) * layout.width,
          y: stop.y,
        }))}
        boxes={layout.boxes}
        end={{ x: layout.width / 2, y: routeTail === 'fade' ? endY : endY + END_TUCK }}
        winding={winding}
        tail={routeTail}
        fadeLength={FADE_LENGTH}
        arriveBefore={END_TUCK}
        holdUntilEnd={holdLine}
        stopRadius={layout.mobile ? 17 : 20}
        onReach={handleReach}
        onArrive={() => {
          setArrived((count) => count + 1);
          onArrive?.();
        }}
      />

      {/* Donut stops on the line: grey until reached, 360° turn on arrival and hover. */}
      {items.map((item, index) => (
        <SpinningLogo
          key={item.id}
          lit={index <= furthest}
          spinSignal={turns[index]}
          duration={1600}
          className={`${styles.stop} ${index === active ? styles.stopActive : ''}`}
          style={{
            top: layout.nodes[index],
            '--stop-left-d': `${routeStops[index].x * 100}%`,
            '--stop-left-m': `${routeStops[index].xMobile * 100}%`,
          } as CSSProperties}
        />
      ))}

      {ownEnd && tail === 'node' ? (
        <SpinningLogo
          lit={arrived > 0}
          spinSignal={arrived}
          size={END_SIZE}
          className={styles.endLogo}
          style={{ top: ownEndTop }}
        />
      ) : null}

      {items.map((item, index) => (
        <article
          key={item.id}
          data-route-card={index}
          data-side={item.side}
          className={`${styles.milestone} ${styles[item.side]} ${
            index <= furthest ? styles.milestoneReached : ''
          }`}
          style={{ '--milestone-y': `${layout.centers[index]}px` } as CSSProperties}
        >
          <div className={`${styles.card} ${item.cardClassName ?? ''}`}>
            <span className={styles.cardFrame} aria-hidden="true" />
            <div className={styles.cardBody}>{item.content}</div>
          </div>
        </article>
      ))}
    </div>
  );
}
