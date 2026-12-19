'use client';

/**
 * SpinningLogo – the DataTimes donut used as a stop of RouteTimeline.
 *
 * - Grey until `lit`, then in full colour.
 * - Every mouse hover makes one full 360° turn (turns add up, so the logo
 *   never spins back).
 * - Each change of `spinSignal` adds one more turn (e.g. when the route line
 *   arrives at the end logo).
 *
 * The rotation sits on an inner element, so the outer one stays free for
 * positioning / scaling by the consumer.
 *
 * The donut is drawn inline, so its three colours follow the place it is used
 * in: set --donut-red / --donut-orange / --donut-yellow on any ancestor (the
 * KVIFF history: amethyst, gold, yellow). Defaults are the DataTimes logo.
 */

import { CSSProperties, HTMLAttributes, useEffect, useId, useRef, useState } from 'react';
import styles from './SpinningLogo.module.css';

export const DONUT_LOGO_SRC = '/images/datatimes-donut.svg';

type SpinningLogoProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  lit?: boolean;
  /** Diameter in px (overridable from CSS via `--spinning-logo-size`). */
  size?: number;
  /** Bump the number to spin once more (0 = no spin on mount). */
  spinSignal?: number;
  /** Length of one turn in ms. */
  duration?: number;
  /** Another picture instead of the themable donut. */
  src?: string;
};

const RED = 'var(--donut-red, #de1743)';
const ORANGE = 'var(--donut-orange, #f76800)';
const YELLOW = 'var(--donut-yellow, #ffdc33)';

/** The DataTimes donut (same geometry as DONUT_LOGO_SRC), colours from CSS. */
function Donut({ className }: { className: string }) {
  const id = `donut-${useId().replace(/:/g, '')}`;
  return (
    <svg className={className} viewBox="112 112 276 276" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="1" x2="0.25" y1="0.5" y2="1">
          <stop offset="50%" stopColor={YELLOW} stopOpacity="0" />
          <stop offset="50%" stopColor={YELLOW} stopOpacity="1" />
        </linearGradient>
      </defs>
      <g transform="rotate(-30 250 250)" fill="none" strokeWidth="76" strokeLinecap="round">
        <path stroke={YELLOW} d="M 250 350 A 100 100 0 0 0 336.60254037844385 300" />
        <path stroke={ORANGE} d="M 336.6025403784439 300 A 100 100 0 0 0 250 150" />
        <path stroke={RED} d="M 250 150 A 100 100 0 0 0 250 350" />
        <path stroke={`url(#${id})`} d="M 250 350 A 100 100 0 0 0 336.60254037844385 300" />
      </g>
    </svg>
  );
}

export default function SpinningLogo({
  lit = false,
  size,
  spinSignal = 0,
  duration = 2400,
  src,
  className,
  style,
  onMouseEnter,
  ...rest
}: SpinningLogoProps) {
  const [turns, setTurns] = useState(0);
  const lastSignal = useRef(spinSignal);

  useEffect(() => {
    if (spinSignal === lastSignal.current) return;
    lastSignal.current = spinSignal;
    setTurns((count) => count + 1);
  }, [spinSignal]);

  return (
    <span
      aria-hidden="true"
      {...rest}
      className={`${styles.logo} ${lit ? styles.lit : ''} ${className ?? ''}`}
      style={{
        ...(size ? { '--spinning-logo-size': `${size}px` } : null),
        '--spinning-logo-duration': `${duration}ms`,
        ...style,
      } as CSSProperties}
      onMouseEnter={(event) => {
        setTurns((count) => count + 1);
        onMouseEnter?.(event);
      }}
    >
      <span className={styles.spinner} style={{ transform: `rotate(${turns * 360}deg)` }}>
        {src ? <img src={src} alt="" className={styles.img} /> : <Donut className={styles.img} />}
      </span>
    </span>
  );
}
