'use client';

// Landing page /specialy/profily, v3 (20. 12. 2026, návrh po výtce Kateřiny, že celkové pojetí nefunguje).
// Nahoře žlutý úvod se slunečnicí: každé semínko = jeden profil (nejnovější uprostřed, starší ke kraji).
// Pod ním stěna portrétů na krémovém papíře se sítotiskem v původních barvách jako na coverech (Kateřina 20. 12. 2026:
// pozadí nebarvit, sítotisk nepřebarvovat). Chronologicky, nejnovější nahoře.
// Vybrané dlaždice jsou dvojnásobné a mají rukopisnou poznámku se šipkou (poznamky.ts).

import { useMemo, useState } from 'react';
import { ibmPlexSans, ibmPlexSerif } from '@/app/fonts';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import { BARVY_PROFILU, type BarvaProfilu } from './kresby';
import { POZNAMKY } from './poznamky';
import { rukopis } from './rukopis';
import ProfilyProchazet, { type PolozkaProchazeni } from './ProfilyProchazet';

export type Skupina = 'cesko' | 'slovensko' | 'svet' | 'koruna' | 'hvezdy';
export type Dlazdice = {
  slug: string;
  href: string;
  jmeno: string;
  titulek: string;
  popis: string;
  /** jméno doplněné pod přiblíženou hlavou v obláčku: národnost a nejvyšší funkce („francouzský prezident“) */
  oznaceni: string;
  barva: BarvaProfilu;
  /** jméno souboru portrétu na CDN */
  portret: string;
  /** strana textu v široké dlaždici (kam se portrét dívá) */
  text: 'vlevo' | 'vpravo';
  skupina: Skupina;
  /** na mobilu portrét bez prolínání a posunutý pod text */
  zaText?: boolean;
  /** přiblížení hlavy v obláčku (1 = beze změny) */
  priblizeni?: number;
};

const BASE = process.env.NEXT_PUBLIC_PROFILY_STENA_BASE ?? 'https://media.datatimes.org/shared/profily/stena-v1/';
/** hlavičky v kroužcích: nos uprostřed, celý obličej i krk (Kateřina 23. 12. 2026; skript Profily/f22/skripty/hlavy-v3.py) */
const HLAVY = 'https://media.datatimes.org/shared/profily/stena-v3/hlavy/';
const INK = '#101432';
const ZLUTA = '#ffcf02';
const PAPIR = '#f8f6f0';
const LINKA = '#d4b89e'; // brandChocolate.2 – jemná linka mezi dlaždicemi

/** Řádky po čtyřech sloupcích v pořadí podle data: 4 úzké, nebo 2 úzké + 1 široká s poznámkou. Vrací šířky dlaždic. */
export function radky(dily: Dlazdice[]): (1 | 2 | 4)[] {
  const sirky: (1 | 2 | 4)[] = [];
  let i = 0;
  let minule = -1; // kde stála široká dlaždice v předchozím řádku – ať neleží pod sebou
  while (i < dily.length) {
    const zbyva = dily.length - i;
    if (zbyva === 1) return [...sirky, 4];
    if (zbyva === 2) return [...sirky, 2, 2];
    const kandidati = [0, 1, 2].filter((k) => POZNAMKY[dily[i + k].slug]);
    let k = kandidati.find((x) => x !== minule) ?? kandidati[0] ?? -1;
    if (zbyva === 3 && k === -1) k = 0;
    // zbytek po tomhle řádku nesmí být 1 (jedna dlaždice přes celou šířku)
    if (k !== -1 && zbyva - 3 === 1) k = -1;
    if (k === -1 && zbyva - 4 === 1 && kandidati.length) k = kandidati[0];
    if (k === -1) {
      sirky.push(1, 1, 1, 1);
      i += 4;
    } else {
      sirky.push(...([0, 1, 2].map((x) => (x === k ? 2 : 1)) as (1 | 2)[]));
      i += 3;
    }
    minule = k;
  }
  return sirky;
}

/** Poloha semínek: zlatý úhel, střed = nejnovější. Souřadnice v % rámu. */
function seminka(n: number) {
  const uhel = Math.PI * (3 - Math.sqrt(5));
  const c = 43 / Math.sqrt(n);
  return Array.from({ length: n }, (_, i) => {
    const r = c * Math.sqrt(i + 0.4);
    return { x: +(50 + r * Math.cos(i * uhel)).toFixed(2), y: +(50 + r * Math.sin(i * uhel)).toFixed(2), d: +(c * 1.74).toFixed(2) };
  });
}

const CSS = `
.ps{font-family:${ibmPlexSans.style.fontFamily};background:${PAPIR}}
.ps a{text-decoration:none;color:inherit}
.ps-ruka{font-family:${rukopis.style.fontFamily};font-weight:700;line-height:1}
.ps-uvod{background:${ZLUTA};color:${INK};display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:center;gap:24px;padding:36px 40px;overflow:hidden}
.ps-h1{font-family:${ibmPlexSerif.style.fontFamily};font-weight:700;font-size:clamp(64px,11vw,132px);line-height:.95;letter-spacing:-.03em;margin:0}
.ps-perex{font-size:clamp(19px,2vw,24px);line-height:1.35;font-weight:500;max-width:19em;margin:30px 0 0;text-wrap:balance}
.ps-pozn{display:flex;align-items:flex-start;gap:10px;margin-top:44px;font-size:32px}
.ps-pozn span{max-width:8.6em;text-wrap:balance}
.ps-kvet{position:relative;width:100%;max-width:580px;aspect-ratio:1;justify-self:center;container-type:inline-size}
.ps-sem{position:absolute;transform:translate(-50%,-50%);border-radius:50%;transition:transform .35s cubic-bezier(.33,0,.2,1);outline-offset:3px}
.ps-sem img{display:block;width:100%;height:100%;border-radius:50%}
.ps-sem b{position:absolute;left:50%;top:100%;margin-top:1px;background:${INK};color:#fff;font:400 4.6px/1.25 ${ibmPlexSans.style.fontFamily};padding:1.6px 3.2px 1.8px;width:max-content;max-width:82px;text-align:center;opacity:0;pointer-events:none;border-radius:1.2px;transform:translateX(-50%) scale(.04);transform-origin:50% 0;transition:transform .35s cubic-bezier(.33,0,.2,1),opacity .2s ease-out}
.ps-sem b .ps-nw{white-space:nowrap}
.ps-sem b strong{display:block;font:700 6.2px/1.15 ${ibmPlexSerif.style.fontFamily}}
/* přiblížení hlavy: při najetí na hlavu i na linii v kartotéce (Kateřina 25. 12. 2026: větší než dřív) */
/* plynulé přiblížení s krátkým zdržením; štítek roste z tečky spolu s hlavou a je vždy pod ní,
   hlavy u spodního okraje se při přiblížení posunou nahoru o --posun (Kateřina 25. 12. 2026) */
.ps-sem:hover,.ps-sem:focus-visible,.ps-sem[data-pod=true]{transform:translate(-50%,-50%) translateY(calc(-1 * var(--posun, 0px))) scale(2.6);z-index:3;transition:transform .7s cubic-bezier(.22,.61,.36,1) .08s}
.ps-sem:focus-visible{outline:1px solid ${INK}}
.ps-sem:hover b,.ps-sem:focus-visible b,.ps-sem[data-pod=true] b{opacity:1;transform:translateX(-50%) scale(1);transition:transform .7s cubic-bezier(.22,.61,.36,1) .08s,opacity .2s ease-out .08s}
.ps-filtr{display:flex;flex-wrap:wrap;gap:4px 26px;padding:18px 40px;background:${INK};color:#fff}
.ps-filtr button{background:none;border:0;border-bottom:3px solid transparent;color:inherit;font:600 17px/1.3 ${ibmPlexSans.style.fontFamily};padding:8px 0 5px;cursor:pointer}
.ps-filtr button:hover{border-color:#ffffff66}
.ps-filtr button[aria-pressed=true]{border-color:${ZLUTA}}
.ps-filtr button:focus-visible{outline:2px solid ${ZLUTA};outline-offset:4px}
.ps-filtr small{font-size:13px;font-weight:500;opacity:.7;margin-left:5px;font-variant-numeric:tabular-nums}
.ps-stena{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:2px 0;background:${LINKA}}
.ps a.ps-d{color:${INK}}
.ps-d{background:${PAPIR};position:relative;overflow:hidden;height:470px;display:block}
.ps-d:focus-visible{outline:4px solid ${INK};outline-offset:-4px;z-index:2}
.ps-txt{position:relative;z-index:1;padding:22px 20px 0}
.ps-kdo{font-size:14px;font-weight:500;line-height:1.3;opacity:.86}
.ps-jm{font-family:${ibmPlexSerif.style.fontFamily};font-weight:700;font-size:28px;line-height:1.08;margin:5px 0 9px;text-wrap:balance;letter-spacing:-.01em}
.ps-d:hover .ps-jm{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.ps-ti{font-size:15.5px;line-height:1.38;font-weight:500;margin:0;text-shadow:0 0 2px ${PAPIR},0 0 4px ${PAPIR},0 0 6px ${PAPIR}}
.ps-im{position:absolute;bottom:0;left:50%;height:262px;width:auto;max-width:none;transform:translateX(-50%);transform-origin:50% 100%;transition:transform .25s ease-out}
.ps-d:hover .ps-im{transform:translateX(-50%) scale(1.05)}
.ps-s2{grid-column:span 2}.ps-s4{grid-column:span 4}
.ps-s2 .ps-im,.ps-s4 .ps-im{height:430px;left:71%}
.ps-s2[data-text=vpravo] .ps-im,.ps-s4[data-text=vpravo] .ps-im{left:29%}
.ps-s2 .ps-txt,.ps-s4 .ps-txt{width:47%;padding:28px 0 0 28px}
.ps-s2[data-text=vpravo] .ps-txt,.ps-s4[data-text=vpravo] .ps-txt{margin-left:53%;padding:28px 24px 0 0}
/* portrét vlevo → text zarovnaný doprava (Kateřina 25. 12. 2026) */
.ps-s2[data-text=vpravo] .ps-txt,.ps-s4[data-text=vpravo] .ps-txt{text-align:right}
.ps-s2 .ps-jm,.ps-s4 .ps-jm{font-size:38px}
.ps-s2 .ps-ti,.ps-s4 .ps-ti{font-size:17px}
.ps-dp{display:none}
.ps-s2 .ps-dp,.ps-s4 .ps-dp{display:block;position:absolute;z-index:2;left:28px;bottom:26px;width:38%;font-size:31px;text-shadow:0 0 3px ${PAPIR},0 0 5px ${PAPIR},0 0 8px ${PAPIR},0 0 8px ${PAPIR},0 0 12px ${PAPIR}}
.ps-s2[data-text=vpravo] .ps-dp,.ps-s4[data-text=vpravo] .ps-dp{left:auto;right:24px}
.ps-dp svg{position:absolute;left:78%;bottom:100%;width:74px;height:52px;overflow:visible;filter:drop-shadow(0 0 2px ${PAPIR}) drop-shadow(0 0 3px ${PAPIR})}
[data-text=vpravo] .ps-dp svg{left:auto;right:84%;transform:scaleX(-1)}
@media (prefers-reduced-motion:reduce){.ps-sem,.ps-im,.ps-sem[class],.ps-sem[class] b{transition:none!important}}
@media (max-width:1000px){
  .ps-stena{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ps-d,.ps-d.ps-s2,.ps-d.ps-s4{grid-column:span 1}
  .ps-d:last-child:nth-child(odd){grid-column:span 2}
  .ps-d .ps-txt,.ps-d[data-text=vpravo] .ps-txt{width:auto;margin:0;padding:22px 20px 0;text-align:left}
  .ps-d .ps-jm{font-size:28px}.ps-d .ps-ti{font-size:15.5px}
  .ps-d .ps-im,.ps-d[data-text=vpravo] .ps-im{left:50%;height:262px}
  .ps-d .ps-dp{display:none}
  .ps-uvod{padding:28px 24px}.ps-filtr{padding:14px 24px}
}
@media (max-width:640px){
  .ps-uvod{grid-template-columns:1fr;padding:28px 18px 20px;gap:18px}
  .ps-pozn{margin-top:22px;font-size:27px}
  /* hlavy jsou pod textem: šipka se stáčí dolů k obláčku (Kateřina 25. 12. 2026) */
  .ps-pozn{align-items:flex-end}
  .ps-pozn svg{transform:rotate(160deg) translate(4px,-26px)}
  .ps-pozn span{max-width:none}
  .ps-filtr{padding:10px 18px;gap:0 20px}
  .ps-stena{grid-template-columns:1fr}
  .ps-d:last-child:nth-child(odd){grid-column:span 1}
  .ps-d{height:auto;min-height:236px}
  .ps-d .ps-txt,.ps-d[data-text=vpravo] .ps-txt{width:58%;padding:18px 0 18px 18px}
  .ps-d .ps-jm{font-size:25px}.ps-d .ps-ti{font-size:15px}
  /* prolíná se jen horní pás vedle hlavy (tečky sítotisku), tělo dole zůstává celé (Kateřina 23. 12. 2026) */
  .ps-d .ps-im{left:79%;height:224px;-webkit-mask-image:linear-gradient(90deg,transparent 14%,#000 36%),linear-gradient(transparent 58%,#000 74%);mask-image:linear-gradient(90deg,transparent 14%,#000 36%),linear-gradient(transparent 58%,#000 74%)}
  .ps-d[data-text=vpravo] .ps-im{left:21%;height:224px;-webkit-mask-image:linear-gradient(270deg,transparent 14%,#000 36%),linear-gradient(transparent 58%,#000 74%);mask-image:linear-gradient(270deg,transparent 14%,#000 36%),linear-gradient(transparent 58%,#000 74%)}
  .ps-d[data-text=vpravo] .ps-txt{margin-left:43%;padding:18px 14px 18px 0;width:57%}
  .ps-d[data-text=vpravo] .ps-txt{text-align:right}
  .ps-d[data-zatext] .ps-im{left:74%;-webkit-mask-image:none;mask-image:none}
  .ps-d[data-zatext][data-text=vpravo] .ps-im{left:20%}
  .ps-d[data-zatext][data-text=vpravo] .ps-txt{margin-left:50%;width:50%}
}
`;

function Sipka({ d, hrot, vb, w }: { d: string; hrot: string; vb: string; w?: number }) {
  return (
    <svg viewBox={vb} width={w} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>
      <path d={d} />
      <path d={hrot} />
    </svg>
  );
}

export default function ProfilyStena({ dily, prochazet }: { dily: Dlazdice[]; prochazet: PolozkaProchazeni[] }) {
  const [pod, setPod] = useState<string | null>(null);
  const body = useMemo(() => seminka(dily.length), [dily.length]);
  const videt = dily;
  const sirky = useMemo(() => radky(videt), [videt]);

  return (
    <div className="ps">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className="ps-uvod">
        <div>
          <h1 className="ps-h1">Profily</h1>
          <p className="ps-perex">{fixCzechTypography('Co udělali s mocí, penězi a slávou, které získali.')}</p>
          <div className="ps-pozn ps-ruka">
            <span>{fixCzechTypography('Lidé, kteří ovlivnili svou dobu')}</span>
            <Sipka vb="0 0 120 60" w={120} d="M4 44 C34 60 78 50 112 16" hrot="M92 16 L113 15 L109 36" />
          </div>
        </div>
        <nav className="ps-kvet" aria-label="Všechny profily">
          {dily.map((p, i) => (
            <a
              key={p.slug}
              className="ps-sem"
              href={p.href}
              aria-label={p.jmeno}
              data-pod={pod === p.slug}
              onMouseEnter={() => setPod(p.slug)}
              onMouseLeave={() => setPod(null)}
              style={{ left: `${body[i].x}%`, top: `${body[i].y}%`, width: `${body[i].d}%`, height: `${body[i].d}%`, background: BARVY_PROFILU[p.barva][0], ['--posun' as string]: `max(0px, ${(body[i].y + 1.3 * body[i].d - 98).toFixed(2)}cqw + 52px)` }}
            >
              <img src={`${HLAVY}${p.portret}.webp`} alt="" width={160} height={160} decoding="async" style={p.priblizeni ? { transform: `scale(${p.priblizeni})`, clipPath: `circle(${(50 / p.priblizeni).toFixed(2)}%)` } : undefined} />
              <b>
                <strong>{p.jmeno.split(' ').map((w, j) => <span key={j}>{j > 0 && ' '}<span className="ps-nw">{w}</span></span>)}</strong>
                {p.oznaceni}
              </b>
            </a>
          ))}
        </nav>
      </header>

      <ProfilyProchazet polozky={prochazet} pod={pod} onPod={setPod} />

      <div className="ps-stena">
        {videt.map((p, i) => {
          const poznamka = POZNAMKY[p.slug];
          return (
            <a key={p.slug} href={p.href} className={`ps-d ps-s${sirky[i]}`} data-text={p.text} data-zatext={p.zaText || undefined}>
              <img className="ps-im" src={`${BASE}dlazdice/${p.portret}.webp`} alt="" width={1000} height={640} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
              <div className="ps-txt">
                <div className="ps-kdo">{p.popis}</div>
                <h2 className="ps-jm">{p.jmeno}</h2>
                <p className="ps-ti">{fixCzechTypography(p.titulek)}</p>
              </div>
              {poznamka && (
                <div className="ps-dp ps-ruka" style={{ color: BARVY_PROFILU[p.barva][0] }}>
                  <Sipka vb="0 0 74 52" d="M4 50 C6 26 30 10 66 12" hrot="M52 2 L68 12 L54 24" />
                  {fixCzechTypography(poznamka)}
                </div>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
