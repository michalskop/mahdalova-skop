'use client';

import { useEffect, useState } from 'react';
import { JMENINY, SVATKY_DNE } from '@/data/jmeniny';
import s from './ListaDne.module.css';

// NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): nenápadná lišta dne pod hero
// hlavičkou. Vlevo datum a čas (pražský čas), uprostřed osa dne 0–24 h se zvýrazněným
// denním světlem v Praze (východ–západ slunce, vlastní výpočet) a tečkou „teď“,
// vpravo kdo má svátek (data/jmeniny.ts). Vše se počítá v prohlížeči a obnovuje
// každou minutu; statický export by jinak ukázal den buildu.

const TZ = 'Europe/Prague';
const PRAHA = { lat: 50.0755, lon: 14.4378 };

/** Části data a času v pražském čase. */
function prazsky(d: Date) {
  const p = new Intl.DateTimeFormat('cs-CZ', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(d);
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value);
  return { y: g('year'), m: g('month'), d: g('day'), h: g('hour'), min: g('minute') };
}

/** Východ a západ slunce (rovnice východu slunce, přesnost ~1 min) jako okamžiky v čase. */
function slunce(y: number, m: number, d: number) {
  const rad = Math.PI / 180;
  const jd = Date.UTC(y, m - 1, d, 12) / 86400000 + 2440587.5;
  const n = Math.ceil(jd - 2451545 + 0.0008);
  const jStar = n - PRAHA.lon / 360;
  const M = (357.5291 + 0.98560028 * jStar) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const lambda = (M + C + 180 + 102.9372) % 360;
  const jTransit = 2451545 + jStar + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * lambda * rad);
  const sinD = Math.sin(lambda * rad) * Math.sin(23.4397 * rad);
  const cosD = Math.cos(Math.asin(sinD));
  const cosW = (Math.sin(-0.833 * rad) - Math.sin(PRAHA.lat * rad) * sinD) / (Math.cos(PRAHA.lat * rad) * cosD);
  const w = Math.acos(Math.min(1, Math.max(-1, cosW))) / rad;
  const toDate = (j: number) => new Date((j - 2440587.5) * 86400000);
  return { vychod: toDate(jTransit - w / 360), zapad: toDate(jTransit + w / 360) };
}

const hhmm = (d: Date) => new Intl.DateTimeFormat('cs-CZ', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(d);
const minutyDne = (d: Date) => { const p = prazsky(d); return p.h * 60 + p.min; };

export default function ListaDne() {
  const [ted, setTed] = useState<Date | null>(null);
  useEffect(() => {
    setTed(new Date());
    const t = setInterval(() => setTed(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  // Bez JS / před hydratací: prázdná lišta stejné výšky (žádné poskakování stránky).
  if (!ted) return <div className={s.lista} aria-hidden="true" />;

  const p = prazsky(ted);
  const klic = `${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;
  const jmeno = JMENINY[klic];
  const svatekDne = SVATKY_DNE[klic];
  const datum = new Intl.DateTimeFormat('cs-CZ', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' }).format(ted);
  const { vychod, zapad } = slunce(p.y, p.m, p.d);
  const vMin = minutyDne(vychod);
  const zMin = minutyDne(zapad);
  const tMin = p.h * 60 + p.min;
  const delka = zMin - vMin;
  const pct = (x: number) => `${(x / 1440) * 100}%`;
  const svetlo = tMin >= vMin && tMin <= zMin;
  const popisSvetla = `Světlo v Praze: východ slunce ${hhmm(vychod)}, západ ${hhmm(zapad)}, den trvá ${Math.floor(delka / 60)} h ${delka % 60} min`;

  return (
    <div className={s.lista}>
      <div className={s.datum}>
        <span className={s.den}>{datum.charAt(0).toUpperCase() + datum.slice(1)}</span>
        <span className={s.cas}>{String(p.h).padStart(2, '0')}:{String(p.min).padStart(2, '0')}</span>
      </div>

      <div className={s.osa} title={popisSvetla} aria-label={popisSvetla} role="img">
        <div className={s.draha} />
        <div className={s.svetlo} style={{ left: pct(vMin), width: pct(delka) }} />
        <span className={s.popisek} style={{ left: pct(vMin) }}>{hhmm(vychod)}</span>
        <span className={s.popisek} style={{ left: pct(zMin) }}>{hhmm(zapad)}</span>
        <span className={`${s.ted} ${svetlo ? s.tedDen : s.tedNoc}`} style={{ left: pct(tMin) }} />
      </div>

      <div className={s.svatek}>
        {jmeno ? (
          <>Svátek {/ a |, /.test(jmeno) ? 'mají' : 'má'} <strong>{jmeno}</strong></>
        ) : svatekDne ? (
          <strong>{svatekDne}</strong>
        ) : null}
      </div>
    </div>
  );
}
