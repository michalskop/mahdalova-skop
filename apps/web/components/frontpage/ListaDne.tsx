'use client';

import { useEffect, useState } from 'react';
import { JMENINY, SVATKY_DNE } from '@/data/jmeniny';
import s from './ListaDne.module.css';

// NÁHLED faceliftu „DataTimes“ – lišta dne v3 (Kateřina 10. 12. 2026):
// klidná, bez vteřin. Vlevo datum a čas (HH:MM, mění se jednou za minutu),
// uprostřed průběh dne v návrzích k výběru (varianta / ?lista=):
//   'kolecka' – 24 koleček, v aktuální hodině od středu přibývá výseč
//   'ctverce' – 24 čtverečků se zaoblenými rohy, uplynulé hodiny vyplněné,
//               aktuální se plní zdola podle minut
//   'pruh'    – tenký pruh přes celý den s jemnými ryskami 6 / 12 / 18
//   'slunce'  – dráha slunce: oblouk od východu do západu, po kterém se
//               posouvá slunce; v noci je oblouk prázdný a nad ním měsíc
//   'slunovrat' – podle aplikace Solstice (Daniel Eden): výška slunce nad
//               obzorem během 24 hodin jako křivka „oblohy“, nad obzorem
//               vyplněná, tečka = teď; pod ní délka dne, rozdíl proti
//               včerejšku a počet dní do slunovratu
//   'trajektorie' (výchozí) – jen dráha slunce; datum, počasí a svátek se ukážou až po
//               najetí myší (na mobilu po ťuknutí) jako rozšíření štítku s časem
//   'obzor'   – jako slunovrat, ale údaje sedí účařím na myšleném prodloužení
//               linky obzoru a pás je podmalovaný béžovou jako Další články
// vpravo minimalistické ikonky východ / západ slunce, počasí (Open-Meteo,
// jen souřadnice Prahy) a svátek (data/jmeniny.ts).
// Barvy jen béžové z řady pozadí: prázdné background.4, vyplněné background.7.

export type VariantaListy = 'kolecka' | 'ctverce' | 'pruh' | 'slunce' | 'slunovrat' | 'obzor' | 'trajektorie';

const TZ = 'Europe/Prague';
const PRAHA = { lat: 50.0755, lon: 14.4378 };
const POCASI_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=50.0755&longitude=14.4378&current=temperature_2m,weather_code,is_day&timezone=Europe%2FPrague';

function prazsky(d: Date) {
  const p = new Intl.DateTimeFormat('cs-CZ', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(d);
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value);
  return { y: g('year'), m: g('month'), d: g('day'), h: g('hour'), min: g('minute') };
}

/** Východ a západ slunce v Praze (rovnice východu slunce, přesnost ~1 min). */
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
  return { vychod: toDate(jTransit - w / 360), zapad: toDate(jTransit + w / 360), poledne: toDate(jTransit), sinD };
}

const hhmm = (d: Date) => new Intl.DateTimeFormat('cs-CZ', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(d);
const minutyDne = (d: Date) => { const p = prazsky(d); return p.h * 60 + p.min; };

/* ── minimalistické ikonky: tenká linka, barva textu ── */
function Ikona({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg className={s.ikona} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={title}>
      <title>{title}</title>
      {children}
    </svg>
  );
}
// Východ / západ: čistý půlkruh slunce s pěti paprsky a vedle šipka stejně vysoká jako sluníčko i s paprsky (y 3.2–13)
// na společné základně y = 13 (Kateřina 10. 12. 2026: paprsky se v malém ztrácely).
const Slunce = ({ title }: { title: string }) => (
  <svg className={s.slunce} viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinejoin="round" role="img" aria-label={title}>
    <title>{title}</title>
    {/* jen oblouk, bez spodní čáry (průměru) – Kateřina 10. 12. 2026 */}
    <path d="M5.6 13a5.4 5.4 0 0 1 10.8 0" strokeLinecap="round" />
    {/* pět stejně dlouhých paprsků vějířovitě nad půlkruhem (0°, ±42°, ±82°) */}
    <path d="M11.00 5.80L11.00 3.20 M6.18 7.65L4.44 5.72 M15.82 7.65L17.56 5.72 M3.87 12.00L1.30 11.64 M18.13 12.00L20.70 11.64" strokeLinecap="round" />
  </svg>
);
const Sipka = ({ nahoru }: { nahoru: boolean }) => (
  <svg className={s.sipka} viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {nahoru ? <path d="M5 13V3.2M2.4 5.8 5 3.2l2.6 2.6" /> : <path d="M5 3.2V13M2.4 10.4 5 13l2.6-2.6" />}
  </svg>
);
/** Jmeniny: kytička bez stonku (místo „Svátek má…“, ať nevzniká „Svátek má Nový rok“).
 *  Většinu roku pět okvětních lístků; v zimě (prosinec–únor) astra / chryzantéma
 *  s mnoha úzkými lístky (Kateřina 10. 12. 2026). */
const Kyticka = ({ title, zima }: { title: string; zima: boolean }) => (
  <Ikona title={title}>
    {zima ? (
      <>
        {/* astra: 12 úzkých protáhlých lístků (ne čárky – ty by připomínaly vločku) */}
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cx="12" cy="6.4" rx="1.05" ry="2.9" transform={`rotate(${i * 30} 12 12)`} />
        ))}
        <circle cx="12" cy="12" r="2" />
      </>
    ) : (
      <>
        {Array.from({ length: 5 }, (_, i) => (
          <ellipse key={i} cx="12" cy="7.3" rx="2.6" ry="3.6" transform={`rotate(${i * 72} 12 12)`} />
        ))}
        <circle cx="12" cy="12" r="1.9" />
      </>
    )}
  </Ikona>
);
/** Státní / významný den bez jména v kalendáři: kalendářní list. */
const Kalendar = ({ title }: { title: string }) => (
  <Ikona title={title}>
    <rect x="5" y="6.5" width="14" height="12" rx="2" />
    <path d="M5 10.5h14M9 4.8v3M15 4.8v3M12 13.2l.8 1.6 1.7.2-1.3 1.2.4 1.7-1.6-.9-1.6.9.4-1.7-1.3-1.2 1.7-.2Z" />
  </Ikona>
);
const mrak = <path d="M7.5 16.5h9a3 3 0 0 0 .2-6 4.6 4.6 0 0 0-8.8 1.1 2.5 2.5 0 0 0-.4 4.9Z" />;
function IkonaPocasi({ kod, den }: { kod: number; den: boolean }) {
  if (kod <= 1) {
    return den ? (
      <Ikona title="Jasno"><circle cx="12" cy="12" r="3.5" /><path d="M12 4.5v1.5M12 18v1.5M4.5 12H6M18 12h1.5M6.7 6.7l1 1M16.3 16.3l1 1M6.7 17.3l1-1M16.3 7.7l1-1" /></Ikona>
    ) : (
      <Ikona title="Jasno"><path d="M17.5 14.5A6 6 0 0 1 9.5 6.5a6 6 0 1 0 8 8Z" /></Ikona>
    );
  }
  if (kod === 2) return <Ikona title="Polojasno"><path d="M9.5 5v1M5.3 6.8l.7.7M4 11h1M10.4 8.6a2.8 2.8 0 0 0-3.9 3" />{mrak}</Ikona>;
  if (kod === 45 || kod === 48) return <Ikona title="Mlha"><path d="M5 10h14M4 13.5h16M6 17h12" /></Ikona>;
  if ((kod >= 71 && kod <= 77) || kod === 85 || kod === 86) {
    return <Ikona title="Sněžení">{mrak}<path d="M9 19.5v.01M12 20.5v.01M15 19.5v.01" strokeWidth="2" /></Ikona>;
  }
  if (kod >= 95) return <Ikona title="Bouřka">{mrak}<path d="m12.5 17-1.4 2.1h2L11.8 21" /></Ikona>;
  if (kod >= 51) return <Ikona title="Déšť">{mrak}<path d="m9.5 18.6-.7 1.6M12.5 18.6l-.7 1.6M15.5 18.6l-.7 1.6" /></Ikona>;
  return <Ikona title="Oblačno">{mrak}</Ikona>;
}

/* ── průběh dne: návrhy ── */

/** 24 koleček = 24 hodin; uplynulé plné, budoucí duté (jen kružnice), v aktuální od středu přibývá výseč podle minut. */
function Kolecka({ h, min }: { h: number; min: number }) {
  const R = 5.5;
  const vysec = (podil: number) => {
    if (podil <= 0) return '';
    const a = podil * 2 * Math.PI;
    const x = 6 + R * Math.sin(a);
    const y = 6 - R * Math.cos(a);
    return `M 6 6 L 6 ${6 - R} A ${R} ${R} 0 ${podil > 0.5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`;
  };
  // 24 samostatných koleček v pružném řádku: na širokém displeji se rozestupy
  // roztáhnou přes celou šíři (tečkovaná časová osa), kolečka zůstanou stejně malá.
  return (
    <div className={s.kolecka} role="img" aria-label={`Uplynulo ${h} h ${min} min z 24 hodin`}>
      {Array.from({ length: 24 }, (_, i) => (
        <svg key={i} viewBox="0 0 12 12" className={s.kolecko} aria-hidden="true">
          {/* uplynulé hodiny plné, aktuální a budoucí jen kružnice; v aktuální přibývá výseč */}
          <circle cx={6} cy={6} r={i < h ? R : R - 0.6} className={i < h ? s.plne : s.obrys} />
          {i === h ? <path d={vysec(min / 60)} className={s.plne} /> : null}
        </svg>
      ))}
    </div>
  );
}

function Ctverce({ h, min }: { h: number; min: number }) {
  return (
    <svg className={s.prubeh} viewBox="0 0 334 12" role="img" aria-label={`Uplynulo ${h} h ${min} min z 24 hodin`}>
      {Array.from({ length: 24 }, (_, i) => {
        const x = i * 14;
        const plne = i < h ? 1 : i === h ? min / 60 : 0;
        return (
          <g key={i}>
            <rect x={x} y={0} width={12} height={12} rx={3} className={s.prazdne} />
            {plne > 0 ? <rect x={x} y={12 - 12 * plne} width={12} height={12 * plne} rx={plne < 0.25 ? 1 : 3} className={s.plne} /> : null}
          </g>
        );
      })}
    </svg>
  );
}

function Pruh({ tMin }: { tMin: number }) {
  return (
    <div className={s.pruh} role="img" aria-label={`Uplynulo ${Math.round((tMin / 1440) * 100)} % dne`}>
      <div className={s.pruhPlny} style={{ width: `${(tMin / 1440) * 100}%` }} />
      {[6, 12, 18].map((h) => <span key={h} className={s.ryska} style={{ left: `${(h / 24) * 100}%` }} />)}
    </div>
  );
}

function DrahaSlunce({ tMin, vMin, zMin }: { tMin: number; vMin: number; zMin: number }) {
  // oblouk = polovina elipsy nad obzorem; x podle času mezi východem a západem
  const W = 320, Hh = 26, x0 = 10, x1 = W - 10, y0 = 30;
  const den = tMin >= vMin && tMin <= zMin;
  const f = den ? (tMin - vMin) / (zMin - vMin) : 0;
  const bod = (t: number) => {
    const a = Math.PI * (1 - t);
    return { x: (x0 + x1) / 2 + ((x1 - x0) / 2) * Math.cos(a), y: y0 - Hh * Math.sin(a) };
  };
  const p = bod(f);
  const arc = `M ${x0} ${y0} A ${(x1 - x0) / 2} ${Hh} 0 0 1 ${x1} ${y0}`;
  const usek = den ? `M ${x0} ${y0} A ${(x1 - x0) / 2} ${Hh} 0 0 1 ${p.x} ${p.y}` : '';
  return (
    <svg className={s.draha} viewBox={`0 0 ${W} 34`} role="img"
      aria-label={den ? 'Slunce je nad obzorem' : 'Slunce je pod obzorem'}>
      <path d={arc} className={s.obloukPrazdny} />
      {den ? <path d={usek} className={s.obloukPlny} /> : null}
      <line x1={0} y1={y0} x2={W} y2={y0} className={s.obzorLinka} />
      {den ? (
        <circle cx={p.x} cy={p.y} r={7} className={s.slunicko} />
      ) : (
        // v noci: srpek měsíce nad prázdným obloukem
        <path d={`M ${W / 2 + 3} 8 a 7 7 0 1 0 0 14 a 5.4 5.4 0 1 1 0 -14 Z`} className={s.mesic} />
      )}
    </svg>
  );
}

/** Délka dne v minutách (západ − východ). */
const delkaDne = (y: number, m: number, d: number) => {
  const { vychod, zapad } = slunce(y, m, d);
  return (zapad.getTime() - vychod.getTime()) / 60000;
};

/** Nejbližší slunovrat: den, kdy se délka dne přestane zkracovat / prodlužovat. */
function slunovrat(y: number, m: number, d: number) {
  const den = (k: number) => { const x = new Date(Date.UTC(y, m - 1, d + k)); return [x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()] as const; };
  const smer = Math.sign(delkaDne(...den(1)) - delkaDne(...den(0)));
  let k = 0;
  while (k < 200 && Math.sign(delkaDne(...den(k + 1)) - delkaDne(...den(k))) === smer) k++;
  return { za: k, zimni: smer < 0 };
}

const hMin = (min: number) => `${Math.floor(min / 60)} h ${Math.round(min % 60)} min`;

/** Popisek k délce dne: rozdíl proti včerejšku a odpočet do slunovratu. */
function popisDne(y: number, m: number, d: number) {
  const dnes = delkaDne(y, m, d);
  const x = new Date(Date.UTC(y, m - 1, d - 1));
  const rozdil = Math.round(dnes - delkaDne(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()));
  const sv = slunovrat(y, m, d);
  const druh = sv.zimni ? 'zimní' : 'letní';
  return [
    rozdil !== 0 ? `o ${Math.abs(rozdil)} min ${rozdil < 0 ? 'kratší' : 'delší'} než včera` : 'stejně dlouhý jako včera',
    sv.za === 0 ? `dnes je ${druh} slunovrat` : `${druh} slunovrat za ${sv.za} ${sv.za === 1 ? 'den' : sv.za < 5 ? 'dny' : 'dní'}`,
  ].join(', ');
}

// detail === null = varianta trajektorie (časy východu/západu pod linkou, štítek s časem v oválném rámečku)
function Slunovrat({ tMin, y, m, d, vychod, zapad, detail }: { tMin: number; y: number; m: number; d: number; vychod: Date; zapad: Date; detail?: React.ReactNode | null }) {
  const rad = Math.PI / 180;
  const { poledne, sinD } = slunce(y, m, d);
  const nMin = minutyDne(poledne);
  // výška slunce nad obzorem (°) v minutě dne
  const vyskaPri = (sd: number) => (t: number) => Math.asin(Math.sin(PRAHA.lat * rad) * sd + Math.cos(PRAHA.lat * rad) * Math.cos(Math.asin(sd)) * Math.cos(((t - nMin) / 4) * rad)) / rad;
  const vyska = vyskaPri(sinD);
  const W = 1000, H = 26, obzor = 24, k = 22 / 64; // kompaktně: jen část nad obzorem, 64° ≈ nejvýš v červnu → 22 px
  const X = (t: number) => (t / 1440) * W;
  const Y = (t: number) => obzor - vyska(t) * k;
  const body = Array.from({ length: 97 }, (_, i) => i * 15);
  const krivka = body.map((t, i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(t).toFixed(2)}`).join(' ');
  const minule = body.filter((t) => t <= tMin).concat(tMin).map((t, i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(t).toFixed(2)}`).join(' ');
  const dnes = delkaDne(y, m, d);
  const vX = (minutyDne(vychod) / 1440) * 100, zX = (minutyDne(zapad) / 1440) * 100;
  return (
    <div className={s.slunovrat}>
      <svg className={s.obloha} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
        aria-label={`Výška slunce nad obzorem během dne, den trvá ${hMin(dnes)}`}>
        <defs>
          <clipPath id="nadObzorem"><rect x="0" y="0" width={W} height={obzor} /></clipPath>
        </defs>
        {/* světlo dne: plocha mezi křivkou a obzorem, jen nad obzorem */}
        <path d={`${krivka} L${W} ${obzor} L0 ${obzor} Z`} className={s.svetlo} clipPath="url(#nadObzorem)" />
        {/* den a noc na obzoru: přes den plná linka, v noci (před východem a po západu) tečkovaná */}
        <line x1={0} y1={obzor} x2={X(minutyDne(vychod))} y2={obzor} className={s.obzorNoc} vectorEffect="non-scaling-stroke" />
        <line x1={X(minutyDne(vychod))} y1={obzor} x2={X(minutyDne(zapad))} y2={obzor} className={s.obzor} vectorEffect="non-scaling-stroke" />
        <line x1={X(minutyDne(zapad))} y1={obzor} x2={W} y2={obzor} className={s.obzorNoc} vectorEffect="non-scaling-stroke" />
        <path d={minule} className={s.krivkaMinula} clipPath="url(#nadObzorem)" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* tečka zvlášť (HTML), aby se při roztažení SVG nedeformovala do elipsy */}
      {/* tečka nese trvale aktuální čas (štítek v nejtmavší béžové) */}
      {/* v noci (slunce pod obzorem) je tečka dutá: slunce „není vidět“ */}
      <span className={`${s.tecka} ${tMin < minutyDne(vychod) || tMin > minutyDne(zapad) ? s.teckaNoc : ''}`}
        style={{ left: `${(tMin / 1440) * 100}%`, top: `${Math.min(Y(tMin), obzor)}px` }}
        aria-label={`Teď je ${Math.floor(tMin / 60)}:${String(tMin % 60).padStart(2, '0')}`}>
        {/* trajektorie: štítek se po najetí myší na lištu rozbalí o datum, počasí a svátek;
            u kraje dne se kotví ke straně, aby nevyjel z obrazovky */}
        <span className={`${s.teckaCas} ${detail === null ? (tMin < 45 ? s.kotvaVlevo : tMin > 1395 ? s.kotvaVpravo : '') : ''}`}>
          {/* bublina roste nahoru: nad časem datum, pod ním počasí a svátek */}
          {detail ? <span className={s.detailObal}><span className={s.detail}>{detail}</span></span> : null}
          <span className={s.cas}>{Math.floor(tMin / 60)}:{String(tMin % 60).padStart(2, '0')}</span>
        </span>
      </span>
      {/* východ a západ jako časy u průsečíků křivky s obzorem; trajektorie: pod linkou, vycentrované */}
      <span className={`${s.casObzor} ${s.casVychod}`} style={{ left: `${vX}%`, top: `${detail === null ? obzor + 5 : obzor - 18}px` }} title="Východ slunce v Praze">{hhmm(vychod)}</span>
      <span className={`${s.casObzor} ${s.casZapad}`} style={{ left: `${zX}%`, top: `${detail === null ? obzor + 5 : obzor - 18}px` }} title="Západ slunce v Praze">{hhmm(zapad)}</span>
    </div>
  );
}

export default function ListaDne({ varianta }: { varianta?: VariantaListy }) {
  const [ted, setTed] = useState<Date | null>(null);
  const [v, setV] = useState<VariantaListy>(varianta ?? 'trajektorie');
  const [pocasi, setPocasi] = useState<{ t: number; kod: number; den: boolean } | null>(null);

  useEffect(() => {
    if (!varianta) {
      const q = new URLSearchParams(window.location.search).get('lista');
      if (q === 'kolecka' || q === 'ctverce' || q === 'pruh' || q === 'slunce' || q === 'slunovrat' || q === 'obzor' || q === 'trajektorie') setV(q);
    }
    setTed(new Date());
    // jednou za minutu (na začátku každé minuty), žádné vteřiny
    let t: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setTed(new Date());
      t = setInterval(() => setTed(new Date()), 60000);
    }, (60 - new Date().getSeconds()) * 1000 + 50);
    fetch(POCASI_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const c = j?.current;
        if (c && typeof c.temperature_2m === 'number') setPocasi({ t: c.temperature_2m, kod: c.weather_code, den: c.is_day === 1 });
      })
      .catch(() => {});
    return () => { clearTimeout(start); if (t) clearInterval(t); };
  }, [varianta]);

  if (!ted) return <div className={s.lista} aria-hidden="true" />;

  const p = prazsky(ted);
  const klic = `${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;
  const jmeno = JMENINY[klic];
  const svatekDne = SVATKY_DNE[klic];
  const datum = new Intl.DateTimeFormat('cs-CZ', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(ted);
  const { vychod, zapad } = slunce(p.y, p.m, p.d);
  const tMin = p.h * 60 + p.min;
  const obzor = v === 'obzor';
  const traj = v === 'trajektorie';
  const sl = v === 'slunovrat' || obzor || traj; // obzor a trajektorie = slunovrat s jinou úpravou

  const udaje = (
    <>
        {sl ? (
          // slunovrat: vpravo datum, počasí, teplota, svátek (délka dne je v popisku křivky)
          <span className={`${s.udaj} ${s.datumVpravo}`}>{datum.charAt(0).toUpperCase() + datum.slice(1)}</span>
        ) : (
          <>
            <span className={s.udaj} title="Východ slunce v Praze"><Slunce title="Východ slunce" /><Sipka nahoru />{hhmm(vychod)}</span>
            <span className={s.udaj} title="Západ slunce v Praze"><Slunce title="Západ slunce" /><Sipka nahoru={false} />{hhmm(zapad)}</span>
          </>
        )}
        {pocasi ? (
          <span className={s.udaj} title="Teď v Praze">
            <IkonaPocasi kod={pocasi.kod} den={pocasi.den} />
            {Math.round(pocasi.t).toLocaleString('cs-CZ')}&nbsp;°C
          </span>
        ) : null}
        {/* jmeniny: kytička + jméno (celá věta v popisku); den bez jména: kalendářní list + název svátku */}
        {jmeno ? (
          <span className={`${s.udaj} ${s.svatek}`} title={`Svátek ${/ a |, /.test(jmeno) ? 'mají' : 'má'} ${jmeno}`}>
            <Kyticka title={`Svátek ${/ a |, /.test(jmeno) ? 'mají' : 'má'} ${jmeno}`} zima={p.m === 12 || p.m <= 2} />
            <strong>{jmeno}</strong>
          </span>
        ) : svatekDne ? (
          <span className={`${s.udaj} ${s.svatek}`} title={svatekDne}>
            <Kalendar title={svatekDne} />
            <strong>{svatekDne}</strong>
          </span>
        ) : null}
    </>
  );

  return (
    <div className={`${s.lista} ${sl ? s.listaSlunovrat : ''} ${obzor ? s.listaObzor : ''} ${traj ? s.listaTraj : ''}`}
      aria-label={traj ? 'Průběh dne: východ a západ slunce v Praze, teď' : undefined}>
      {/* slunovrat: vlevo nic – čas je u tečky na křivce, datum vpravo */}
      {sl ? null : <div className={s.datum}>
        <span className={s.den}>{datum.charAt(0).toUpperCase() + datum.slice(1)}</span>
        <span className={s.cas}>{String(p.h).padStart(2, '0')}:{String(p.min).padStart(2, '0')}</span>
      </div>}

      <div className={s.stred}>
        {v === 'kolecka' ? <Kolecka h={p.h} min={p.min} /> : null}
        {v === 'ctverce' ? <Ctverce h={p.h} min={p.min} /> : null}
        {v === 'pruh' ? <Pruh tMin={tMin} /> : null}
        {sl ? <Slunovrat tMin={tMin} y={p.y} m={p.m} d={p.d} vychod={vychod} zapad={zapad} detail={traj ? null : undefined} /> : null}
        {v === 'slunce' ? <DrahaSlunce tMin={tMin} vMin={minutyDne(vychod)} zMin={minutyDne(zapad)} /> : null}
      </div>

      {traj ? null : <div className={s.vpravo}>{udaje}</div>}
    </div>
  );
}
