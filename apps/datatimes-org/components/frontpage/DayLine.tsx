'use client';

import { useEffect, useState } from 'react';
import s from './DayLine.module.css';

// Line of the day, the look of datatimes.cz (ListaDne, variant "trajektorie"): the height of the
// sun over Prague during 24 hours, with the current time, sunrise and sunset. No seconds.

const TZ = 'Europe/Prague';
const PRAGUE = { lat: 50.0755, lon: 14.4378 };
const RAD = Math.PI / 180;

const hhmm = (d: Date) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d);
const minuteOfDay = (d: Date) => {
  const [h, m] = hhmm(d).split(':').map(Number);
  return h * 60 + m;
};

/** Sunrise, sunset and solar noon in Prague (sunrise equation, accurate to about 1 min). */
function sunTimes(now: Date) {
  const [y, mo, d] = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(now).split('-').map(Number);
  const jd = Date.UTC(y, mo - 1, d, 12) / 86400000 + 2440587.5;
  const jStar = Math.ceil(jd - 2451545 + 0.0008) - PRAGUE.lon / 360;
  const M = (357.5291 + 0.98560028 * jStar) % 360;
  const C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
  const lambda = (M + C + 180 + 102.9372) % 360;
  const transit = 2451545 + jStar + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * lambda * RAD);
  const sinD = Math.sin(lambda * RAD) * Math.sin(23.4397 * RAD);
  const cosD = Math.cos(Math.asin(sinD));
  const cosW = (Math.sin(-0.833 * RAD) - Math.sin(PRAGUE.lat * RAD) * sinD) / (Math.cos(PRAGUE.lat * RAD) * cosD);
  const w = Math.acos(Math.min(1, Math.max(-1, cosW))) / RAD;
  const toDate = (j: number) => new Date((j - 2440587.5) * 86400000);
  return { sunrise: toDate(transit - w / 360), sunset: toDate(transit + w / 360), noon: toDate(transit), sinD, cosD };
}

const W = 1000;
const H = 26;
const HORIZON = 24;
const SCALE = 22 / 64; // 64° is about the June maximum

export default function DayLine() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    // once a minute, at the start of the minute
    let every: ReturnType<typeof setInterval> | undefined;
    const first = setTimeout(() => {
      setNow(new Date());
      every = setInterval(() => setNow(new Date()), 60000);
    }, (60 - new Date().getSeconds()) * 1000 + 50);
    return () => { clearTimeout(first); if (every) clearInterval(every); };
  }, []);

  const frame = `${s.lista} ${s.listaSlunovrat} ${s.listaTraj}`;
  // empty holder of the same height in the static HTML: the page does not jump
  if (!now) return <div className={frame} aria-hidden="true"><div className={s.stred}><div className={s.slunovrat}><div className={s.obloha} /></div></div></div>;

  const { sunrise, sunset, noon, sinD, cosD } = sunTimes(now);
  const t = minuteOfDay(now);
  const up = minuteOfDay(sunrise);
  const down = minuteOfDay(sunset);
  const n = minuteOfDay(noon);
  const sinLat = Math.sin(PRAGUE.lat * RAD);
  const cosLat = Math.cos(PRAGUE.lat * RAD);
  const height = (m: number) => Math.asin(sinLat * sinD + cosLat * cosD * Math.cos(((m - n) / 4) * RAD)) / RAD;
  const X = (m: number) => (m / 1440) * W;
  const Y = (m: number) => HORIZON - height(m) * SCALE;
  const path = (ms: number[]) => ms.map((m, i) => `${i ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(m).toFixed(2)}`).join(' ');
  const day = Array.from({ length: 97 }, (_, i) => i * 15);
  const night = t < up || t > down;
  const pct = (m: number) => `${(m / 1440) * 100}%`;

  return (
    <div className={frame} role="img" aria-label={`The sun over Prague today: sunrise ${hhmm(sunrise)}, sunset ${hhmm(sunset)}, now ${hhmm(now)}`}>
      <div className={s.stred}>
        <div className={s.slunovrat}>
          <svg className={s.obloha} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs><clipPath id="aboveHorizon"><rect x="0" y="0" width={W} height={HORIZON} /></clipPath></defs>
            <path d={`${path(day)} L${W} ${HORIZON} L0 ${HORIZON} Z`} className={s.svetlo} clipPath="url(#aboveHorizon)" />
            {/* horizon: solid by day, dotted by night */}
            <line x1={0} y1={HORIZON} x2={X(up)} y2={HORIZON} className={s.obzorNoc} vectorEffect="non-scaling-stroke" />
            <line x1={X(up)} y1={HORIZON} x2={X(down)} y2={HORIZON} className={s.obzor} vectorEffect="non-scaling-stroke" />
            <line x1={X(down)} y1={HORIZON} x2={W} y2={HORIZON} className={s.obzorNoc} vectorEffect="non-scaling-stroke" />
            <path d={path([...day.filter((m) => m <= t), t])} className={s.krivkaMinula} clipPath="url(#aboveHorizon)" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* the dot is HTML, so stretching the SVG does not deform it; hollow at night */}
          <span className={`${s.tecka} ${night ? s.teckaNoc : ''}`} style={{ left: pct(t), top: `${Math.min(Y(t), HORIZON)}px` }}>
            <span className={`${s.teckaCas} ${t < 90 ? s.kotvaVlevo : t > 1350 ? s.kotvaVpravo : ''}`}>Prague {hhmm(now)}</span>
          </span>
          <span className={`${s.casObzor} ${s.casVychod}`} style={{ left: pct(up), top: `${HORIZON + 5}px` }} title="Sunrise in Prague">{hhmm(sunrise)}</span>
          <span className={`${s.casObzor} ${s.casZapad}`} style={{ left: pct(down), top: `${HORIZON + 5}px` }} title="Sunset in Prague">{hhmm(sunset)}</span>
        </div>
      </div>
    </div>
  );
}
