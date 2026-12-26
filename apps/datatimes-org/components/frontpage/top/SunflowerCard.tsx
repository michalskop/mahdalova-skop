'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SUPPORT_URL } from '@/components/common/SupportMenuButton';
import holder from './TopStories.module.css';
import classes from './SunflowerCard.module.css';

// English version of the anchored support card from datatimes.cz (SlunecniceKarta `kotva`
// in apps/web/components/common/SupportPopup.tsx): a sunflower of dots unfolds when the
// card scrolls into view, the last dot stays empty for the next piece.

const DOTS = 420;
const GOLDEN = 137.50776405003785; // degrees
const HALF = 108; // half of the viewBox; the empty dot sits at r = 100

/** Dot colour by distance from the centre; palette tokens only. */
function dotColor(f: number): string {
  if (f < 0.12) return '#101432'; // brandNavy.9
  if (f < 0.38) return '#9f319e'; // brandAmethyst.6
  if (f < 0.68) return '#de1743'; // brand.6
  return '#f76800'; // brandOrange.6
}

function buildFlower(emptyAtDeg: number) {
  const rot = emptyAtDeg - ((DOTS * GOLDEN) % 360);
  const place = (i: number) => {
    const f = i / DOTS;
    const r = 100 * Math.sqrt(f);
    const a = ((i * GOLDEN + rot) * Math.PI) / 180;
    return { f, r, x: r * Math.cos(a), y: r * Math.sin(a) };
  };
  const dots = Array.from({ length: DOTS }, (_, i) => {
    const p = place(i);
    return { i, f: p.f, x: p.x, y: p.y, size: 2.7 + 1.4 * Math.sqrt(p.f) };
  });
  const empty = place(DOTS);
  return { dots, empty: { x: empty.x, y: empty.y, size: 3.4 } };
}

export default function SunflowerCard() {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const flower = useMemo(() => buildFlower(-125), []);
  const emptyLeft = ((flower.empty.x + HALF) / (2 * HALF)) * 100;
  const emptyTop = ((flower.empty.y + HALF) / (2 * HALF)) * 100;

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // the holder is in the static HTML, so nothing jumps after load
  return (
    <div ref={ref} className={holder.kp}>
      {inView ? (
      <aside className={`${classes.card} ${classes.kotva}`} aria-label="Support DataTimes">
        <div className={classes.copy}>
          <p className={classes.kicker} aria-label="DataTimes.org">
            <span className={classes.kickerCap}>D</span>ata<span className={classes.kickerCap}>T</span>imes.org
          </p>
          <p className={classes.title}>
            <span className={classes.titleLine}>Behind every number is a story</span>{' '}
            <span className={`${classes.titleLine} ${classes.titleAccent}`}>Help us tell it</span>
          </p>
          <p className={`${classes.text} ${classes.textPrvni}`}>
            At DataTimes we connect data and context, so that it is clearer what is happening around us and what it means for all our lives.
          </p>
          <p className={classes.text}>
            Your support gives us time to verify facts, find the connections and explore topics in depth.
          </p>
          <div className={classes.actions}>
            <a className={classes.cta} href={SUPPORT_URL}>Support DataTimes</a>
          </div>
        </div>
        <div className={classes.flowerWrap} aria-hidden="true">
          <div className={classes.flower}>
            <svg viewBox={`${-HALF} ${-HALF} ${2 * HALF} ${2 * HALF}`} className={classes.svg}>
              {flower.dots.map(d => (
                <circle
                  key={d.i}
                  className={classes.dot}
                  cx={d.x.toFixed(2)}
                  cy={d.y.toFixed(2)}
                  r={d.size.toFixed(2)}
                  fill={dotColor(d.f)}
                  style={{ ['--i' as string]: d.i }}
                />
              ))}
              <circle
                className={classes.emptyRing}
                cx={flower.empty.x.toFixed(2)}
                cy={flower.empty.y.toFixed(2)}
                r={flower.empty.size}
                fill="none"
                strokeWidth="1.8"
              />
            </svg>
            <span className={classes.callout} style={{ left: `${emptyLeft}%`, top: `${emptyTop}%` }}>
              <svg viewBox="-52 -86 56 72" className={`${classes.arrow} ${classes.arrowWide}`}>
                <path
                  className={classes.arrowLine}
                  pathLength={1}
                  d="M-6 -80 C -40 -64, -46 -40, -34 -28.8 L -26 -22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  className={classes.arrowHead}
                  d="M-29.05 -31.52 L-26 -22 L-35.89 -23.44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg viewBox="-112 -48 104 62" className={`${classes.arrow} ${classes.arrowKotva}`}>
                <path
                  className={classes.arrowLine}
                  pathLength={1}
                  d="M-106 -2 C -92 -40, -42 -46, -17 -17 L -11.3 -11.3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  className={classes.arrowHead}
                  d="M-13.1 -19.1 L-11.3 -11.3 L-19.1 -13.1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={classes.emptyLabel}>
                Next piece
                <br />
                goes here
              </span>
            </span>
          </div>
        </div>
      </aside>
      ) : null}
    </div>
  );
}
