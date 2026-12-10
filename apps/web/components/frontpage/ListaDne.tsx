'use client';

import { useEffect, useState } from 'react';
import { JMENINY, SVATKY_DNE } from '@/data/jmeniny';
import s from './ListaDne.module.css';

// NÁHLED faceliftu „DataTimes“ – lišta dne v2 (Kateřina 10. 12. 2026):
// - datum a čas (pražský); u času kroužek, jehož obvod se za 60 s jednou vybarví
// - den jako 24 koleček (hodiny): uplynulé vyplněné, aktuální se po obvodu
//   vybarvuje podle minut
// - ikonky východ / západ slunce v Praze (vlastní výpočet, ~1 min přesnost)
// - teplota a počasí v Praze (Open-Meteo, bez klíče, jen souřadnice Prahy;
//   když nedorazí, jen se nezobrazí)
// - kdo má svátek (data/jmeniny.ts)
// Vše se počítá v prohlížeči; statický export by jinak ukázal den buildu.

const TZ = 'Europe/Prague';
const PRAHA = { lat: 50.0755, lon: 14.4378 };
const POCASI_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=50.0755&longitude=14.4378&current=temperature_2m,weather_code,is_day&timezone=Europe%2FPrague';

function prazsky(d: Date) {
  const p = new Intl.DateTimeFormat('cs-CZ', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(d);
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value);
  return { y: g('year'), m: g('month'), d: g('day'), h: g('hour'), min: g('minute'), sec: g('second') };
}

/** Východ a západ slunce (rovnice východu slunce) jako okamžiky v čase. */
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

/* ── ikonky (tenké linky, barva textu) ── */
const Ikona = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <svg className={s.ikona} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={title}>
    <title>{title}</title>
    {children}
  </svg>
);
const Vychod = () => (
  <Ikona title="Východ slunce">
    <path d="M4 18h16M7 18a5 5 0 0 1 10 0" /><path d="M12 4v5M9.5 6.5 12 4l2.5 2.5" /><path d="M4.5 13.5l1.4.8M19.5 13.5l-1.4.8" />
  </Ikona>
);
const Zapad = () => (
  <Ikona title="Západ slunce">
    <path d="M4 18h16M7 18a5 5 0 0 1 10 0" /><path d="M12 9V4M9.5 6.5 12 9l2.5-2.5" /><path d="M4.5 13.5l1.4.8M19.5 13.5l-1.4.8" />
  </Ikona>
);
function IkonaPocasi({ kod, den }: { kod: number; den: boolean }) {
  const mrak = <path d="M7 18h9.5a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.2A3 3 0 0 0 7 18Z" />;
  if (kod === 0 || kod === 1) {
    return den ? (
      <Ikona title={kod === 0 ? 'Jasno' : 'Skoro jasno'}><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></Ikona>
    ) : (
      <Ikona title="Jasno"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" /></Ikona>
    );
  }
  if (kod === 2) return <Ikona title="Polojasno"><path d="M9 6.5V5M4.6 8.6 3.5 7.5M3.5 12H2M14.4 7.5l-1 1" /><path d="M6.5 13.5a3 3 0 0 1 4.6-3.7" />{mrak}</Ikona>;
  if (kod === 45 || kod === 48) return <Ikona title="Mlha"><path d="M4 9h16M3 13h18M5 17h14" /></Ikona>;
  if ((kod >= 71 && kod <= 77) || kod === 85 || kod === 86) return <Ikona title="Sněžení">{mrak}<path d="M9 21v.01M12 20.5v.01M15 21v.01" /></Ikona>;
  if (kod >= 95) return <Ikona title="Bouřka">{mrak}<path d="m12 18-1.5 3h3L12 23" /></Ikona>;
  if (kod >= 51) return <Ikona title="Déšť">{mrak}<path d="m9 20-.8 1.5M12.5 20l-.8 1.5M16 20l-.8 1.5" /></Ikona>;
  return <Ikona title="Oblačno">{mrak}</Ikona>;
}

/** 24 koleček = 24 hodin; uplynulé vyplněné, aktuální se po obvodu vybarvuje podle minut. */
function Hodiny({ h, min }: { h: number; min: number }) {
  const R = 4.2;
  const O = 2 * Math.PI * R;
  return (
    <svg className={s.hodiny} viewBox="0 0 336 14" role="img" aria-label={`${h}. hodina z 24, uplynulo ${min} minut`}>
      {Array.from({ length: 24 }, (_, i) => {
        const cx = 7 + i * 14;
        if (i < h) return <circle key={i} cx={cx} cy={7} r={R + 0.6} className={s.hPlna} />;
        if (i > h) return <circle key={i} cx={cx} cy={7} r={R} className={s.hPrazdna} />;
        return (
          <g key={i}>
            <circle cx={cx} cy={7} r={R} className={s.hPrazdna} />
            <circle cx={cx} cy={7} r={R} className={s.hTed}
              strokeDasharray={O} strokeDashoffset={O * (1 - min / 60)}
              transform={`rotate(-90 ${cx} 7)`} />
          </g>
        );
      })}
    </svg>
  );
}

export default function ListaDne() {
  const [ted, setTed] = useState<Date | null>(null);
  const [pocasi, setPocasi] = useState<{ t: number; kod: number; den: boolean } | null>(null);

  useEffect(() => {
    setTed(new Date());
    const t = setInterval(() => setTed(new Date()), 15000);
    fetch(POCASI_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const c = j?.current;
        if (c && typeof c.temperature_2m === 'number') setPocasi({ t: c.temperature_2m, kod: c.weather_code, den: c.is_day === 1 });
      })
      .catch(() => {});
    return () => clearInterval(t);
  }, []);

  if (!ted) return <div className={s.lista} aria-hidden="true" />;

  const p = prazsky(ted);
  const klic = `${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;
  const jmeno = JMENINY[klic];
  const svatekDne = SVATKY_DNE[klic];
  const datum = new Intl.DateTimeFormat('cs-CZ', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' }).format(ted);
  const { vychod, zapad } = slunce(p.y, p.m, p.d);

  return (
    <div className={s.lista}>
      <div className={s.datum}>
        <span className={s.den}>{datum.charAt(0).toUpperCase() + datum.slice(1)}</span>
        <span className={s.cas}>
          {String(p.h).padStart(2, '0')}:{String(p.min).padStart(2, '0')}
          {/* kroužek minuty: obvod se vybarví za 60 s; animace začíná v aktuální vteřině */}
          <svg className={s.minuta} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6" className={s.mStopa} />
            <circle cx="8" cy="8" r="6" className={s.mBeh} transform="rotate(-90 8 8)"
              style={{ animationDelay: `-${p.sec}s` }} />
          </svg>
        </span>
      </div>

      <Hodiny h={p.h} min={p.min} />

      <div className={s.vpravo}>
        <span className={s.udaj} title="Východ slunce v Praze"><Vychod />{hhmm(vychod)}</span>
        <span className={s.udaj} title="Západ slunce v Praze"><Zapad />{hhmm(zapad)}</span>
        {pocasi ? (
          <span className={s.udaj} title="Teď v Praze">
            <IkonaPocasi kod={pocasi.kod} den={pocasi.den} />
            {Math.round(pocasi.t).toLocaleString('cs-CZ')}&nbsp;°C
          </span>
        ) : null}
        <span className={s.svatek}>
          {jmeno ? (
            <>Svátek {/ a |, /.test(jmeno) ? 'mají' : 'má'} <strong>{jmeno}</strong></>
          ) : svatekDne ? (
            <strong>{svatekDne}</strong>
          ) : null}
        </span>
      </div>
    </div>
  );
}
