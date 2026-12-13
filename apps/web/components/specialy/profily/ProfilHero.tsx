'use client';

// Hero hlavička profilu (Kateřina 30. 11. 2026): kreslená karta osobnosti + „archiv profilů“ jako listy knihy.
// - Hlavička je zároveň záhlavím článku: štítek, jméno v akcentu a titulek článku jako jediný H1 (pod hlavičkou se
//   neopakuje – ArticleRenderer hideTitle). Krátký příběh (coverPodtitulek) patří jen na covery a karty na landing page,
//   v hlavičce by zdvojil titulek (Kateřina 30. 11.). Barva pozadí a akcent podle osobnosti (kresby.ts).
// - Text tam, kam se kresba dívá, a lícuje na tu stranu (text vpravo = zarovnaný vpravo, Kateřina 1. 12.); kresbu nikdy nezrcadlit. Na mobilu (≤ 768 px) kresba nahoře, text pod ní.
// - Pod kresbou (ne za obličejem – Kateřina 1. 12. 2026) leží řada listů knihy: přesně stejné 2D kopie linie profilu
//   (archiv.ts), každý list jedna osobnost řady, kresba na nich stojí jako na polici. List aktuální osobnosti svítí,
//   pod myší se rozsvítí nejbližší list a nad ním se ukáže záložka se jménem a funkcí; klik na hotový profil vede
//   na článek. Na dotyku první klepnutí ukáže záložku, druhé přejde.

import { useEffect, useRef, useState } from 'react';
import { ibmPlexSans, ibmPlexSerif } from '@/app/fonts';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import { PROFILY, PROFILY_HREF } from './profily';
import { PROFIL_D as D, bodyLinie, mix } from './archiv';
import { BARVY_LISTU, BARVY_PROFILU, KRESBY_BASE, KRESBY_F22_BASE, KRESBY_ROVNE_BASE, f22Kresba, rovnaKresba, type Kresba } from './kresby';
import { seedZ, motivHlavicky } from './sitotisk';

const PAPIR = '#f8f6f0'; // naše béžová (papír coverů)
const NAVY = '#101432';
const NAD = 70; // rezerva nad bustou pro svatozář (jednotky viewBoxu kresby, šířka 1000)

const W = 600; // viewBox pruhu s listy pod kresbou
const H = 116;
const SC = 0.2; // linie profilu (x 72–238, y 64–540) zmenšená na ~95 px vysoký list
const OKRAJ = 16;
const ARCHIV = 14; // tiché listy bez jmen na konci
const N = PROFILY.length + ARCHIV;

type Props = { kresba: Kresba; jmeno: string; titulek: string; zeme?: string };

export default function ProfilHero({ kresba: kresbaVstup, jmeno, titulek }: Props) {
  // sada F2.2 (13. 12. 2026): hotový obrázek se sítotiskem jako na coverech, strana textu podle jeho kompozice
  const f22 = f22Kresba(kresbaVstup);
  const kresba = f22 ? { ...kresbaVstup, text: f22.text } : kresbaVstup;
  const [bg, akcent] = BARVY_PROFILU[kresba.barva];
  // listy v jiném odstínu než štítek a jméno (akcent), ať nesplývají
  const [listBarva, listJa] = BARVY_LISTU[kresba.barva];
  const kresbaVlevo = kresba.text === 'vpravo';
  const ja = PROFILY.findIndex((p) => p.jmeno === jmeno);
  // když titulek článku jméno obsahuje („Kamala Harris nevyhrála…“), samostatný řádek se jménem by ho zdvojil
  const prijmeni = jmeno.split(' ').pop() ?? jmeno;
  const jmenoVTitulku = titulek.includes(prijmeni);
  // busta s rovným ořezem stojí na polici listů; sítotisk podle kompozice (svatozář z druhé strany tváře, rameno až k uchu)
  const rovna = rovnaKresba(kresba);
  // starší kresba bez rovného ořezu (Dolly Parton – jen hlava, Musk, Lula, Sarkozy, Bolsonarovi): čtverec 627 px, jen svatozář,
  // pop tečky „přes rameno“ by u kresby bez ramen padly na bradu
  const obr = f22 ? { src: `${KRESBY_F22_BASE}${f22.slug}.webp`, pomer: 0.8 } : rovna ? { src: `${KRESBY_ROVNE_BASE}${rovna.jmeno}.webp`, pomer: rovna.pomer } : { src: `${KRESBY_BASE}${kresba.kresba}.webp`, pomer: 1 };
  const vyskaR = Math.round(NAD + 1000 * obr.pomer);
  // tečky podle The Nerve (12. 12. 2026), stejně jako covery – všechny před kresbou, obličej v oválu volný
  // seed = jméno kresby jako v cover.config (Michelle a Dolly tam mají kresbu bez -v2), ať je motiv stejný jako na coveru
  const skvrny = f22 ? [] : motivHlavicky(1000, NAD, 1000 * obr.pomer, kresba.text, bg, seedZ(`${kresba.kresba.replace(/-v2$/, '')}.png`),
    rovna?.jmeno ?? kresba.kresba, { posunA: kresba.sitotisk?.posunA, motiv: kresba.sitotisk?.motiv, zluta: kresba.sitotisk?.zluta, posunZ: kresba.sitotisk?.posunZ });
  // Busta s rovným ořezem = béžový papír jako na coverech (Kateřina 12. 12. 2026: „béžový bylo lepší, bysta posazená až dolů“):
  // tmavé písmo, barva osobnosti jen ve štítku, jménu, listu archivu a tečkách. Řada listů jde pod titulek, ať busta sedí na dolní hraně.
  const papir = true; // béžový papír u všech profilů (Kateřina 12. 12. 2026)
  const barvy = papir
    ? { pozadi: PAPIR, text: NAVY, akcent: bg, zalTxt: '#ffffff', list: bg, listJa: bg, hover: NAVY, smichat: PAPIR }
    : { pozadi: bg, text: '#ffffff', akcent, zalTxt: bg, list: listBarva, listJa, hover: '#ffffff', smichat: bg };

  // listy v řadě pod kresbou vždy zleva doprava, jak se čte (Kateřina 1. 12.): vlevo nejjasnější, doprava blednou do archivu
  const sirkaListu = (238 - 72) * SC;
  const s = (W - 2 * OKRAJ - sirkaListu) / (N - 1);
  const smer = 1;
  const x0 = OKRAJ - 72 * SC;
  const listy = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    return {
      i,
      x: x0 + smer * i * s,
      y: H - 6 - 540 * SC,
      barva: mix(barvy.list, barvy.smichat, Math.min(0.85, (papir ? 0.45 : 0.25) + t * (papir ? 0.5 : 0.7))),
      pruhlednost: i < PROFILY.length ? 0.75 : Math.round(600 * Math.pow(1 - (i - PROFILY.length) / ARCHIV, 1.5)) / 1000, // zaokrouhleno kvůli hydrataci
    };
  });

  const svgRef = useRef<SVGSVGElement>(null);
  const zakladRef = useRef<SVGPathElement>(null);
  const body = useRef<[number, number][]>([]);
  const dotykem = useRef(false);
  const [pod, setPod] = useState<number | null>(null);

  useEffect(() => {
    if (zakladRef.current) body.current = bodyLinie(zakladRef.current);
  }, []);

  function najdi(clientX: number, clientY: number): number | null {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm || !body.current.length) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const q = pt.matrixTransform(ctm.inverse());
    let bi = -1;
    let bd = Infinity;
    for (let i = 0; i < PROFILY.length; i++) {
      const sx = listy[i].x, sy = listy[i].y;
      for (let j = 0; j < body.current.length; j += 2) {
        const [bx, by] = body.current[j];
        const d = Math.hypot(sx + bx * SC - q.x, sy + by * SC - q.y);
        if (d < bd) {
          bd = d;
          bi = i;
        }
      }
    }
    const naPx = W / svg.getBoundingClientRect().width;
    return bd < 12 * naPx ? bi : null;
  }

  const kdo = pod !== null ? PROFILY[pod] : null;
  const linka = (i: number, barva: string, sirka: number, ref?: React.Ref<SVGPathElement>, opacity = 1) => (
    <path
      key={i}
      ref={ref}
      d={D}
      transform={`translate(${listy[i].x} ${listy[i].y}) scale(${SC})`}
      fill="none"
      stroke={barva}
      strokeWidth={sirka / SC}
      strokeLinecap="round"
      opacity={opacity}
      style={{ pointerEvents: 'none' }}
    />
  );

  const archiv = (
    <div className="ph-archiv">
          <svg
            ref={svgRef}
            className="ph-listy"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={kdo ? `${kdo.jmeno}, ${kdo.zeme}: ${kdo.funkce.join(', ')}` : 'Archiv profilů: každý list je jedna osobnost. Najeďte na list a ukáže se jméno.'}
            style={{ cursor: kdo?.href ? 'pointer' : 'default', touchAction: 'manipulation' }}
            onPointerMove={(e) => e.pointerType !== 'touch' && setPod(najdi(e.clientX, e.clientY))}
            onPointerLeave={(e) => e.pointerType !== 'touch' && setPod(null)}
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse') return;
              const i = najdi(e.clientX, e.clientY);
              dotykem.current = i !== null && i !== pod;
              setPod(i);
            }}
            onClick={() => {
              if (dotykem.current) {
                dotykem.current = false;
                return;
              }
              if (kdo?.href) window.location.href = kdo.href;
            }}
          >
            {listy
              .slice()
              .reverse()
              .map((l) => linka(l.i, l.barva, 1.6, l.i === 0 ? zakladRef : undefined, l.pruhlednost))}
            {ja >= 0 && linka(ja, barvy.listJa, 2.6)}
            {pod !== null && pod !== ja && linka(pod, barvy.hover, 2.4)}
          </svg>
          {kdo && pod !== null && (
            <div
              className="ph-zalozka"
              style={{
                fontFamily: ibmPlexSans.style.fontFamily,
                left: `clamp(90px, ${((listy[pod].x + 155 * SC) / W) * 100}%, calc(100% - 90px))`,
                bottom: `calc(${(H / W) * 100}cqw + 4px)`,
              }}
              aria-hidden
            >
              {kdo.jmeno}, {kdo.zeme}
              <small>{kdo.funkce.join(', ')}</small>
            </div>
          )}
      </div>
  );

  // Sada F2.2 (Kateřina 13. 12. 2026): pořadí štítek „Profil“ (→ stránka všech profilů) – jméno a příjmení na jednom řádku –
  // portrét se sítotiskem a logem DataTimes.cz vlevo dole – titulek. Na počítači titulek vpravo vedle obrázku, na mobilu pod ním.
  // Obrázek zvětšený o 20 % od strany kresby (Kateřina 13. 12. 2026: „škoda nevyužít prostor“), štítek a jméno v řádku nad ním vlevo (přes obrázek by šly přes vlasy).
  if (f22) {
    return (
      <section className="ph22" data-dohleda={f22.text === 'vlevo' ? 'vlevo' : f22.zrcadlo ? 'zrcadlo' : 'vpravo'} aria-label={`Profil: ${jmeno}`} style={{ ['--ph-akcent' as string]: bg, ['--ph-puvod' as string]: f22.text === 'vpravo' && !f22.zrcadlo ? 'left bottom' : 'right bottom' }}>
        <style dangerouslySetInnerHTML={{ __html: `
          .ph22{position:relative;display:grid;grid-template-columns:minmax(0,62%) minmax(0,1fr);grid-template-areas:'hlava hlava' 'obraz titulek';column-gap:36px;align-items:center;background:${PAPIR};color:${NAVY};border-radius:6px;overflow:hidden;padding:0 40px 0 0}
          .ph22-hlava{grid-area:hlava;padding:26px 0 4px 32px}
          /* kresba se dívá doleva (Kneissl…): obrázek vpravo, štítek, jméno a titulek vlevo – dívá se na text (Kateřina 13. 12. 2026) */
          .ph22[data-dohleda=vlevo]{grid-template-columns:minmax(0,1fr) minmax(0,62%);grid-template-areas:'hlava obraz' 'titulek obraz';padding:0 0 0 40px;row-gap:14px}
          .ph22[data-dohleda=vlevo] .ph22-hlava{padding:0;align-self:end}
          .ph22[data-dohleda=vlevo] .ph22-titulek{align-self:start}
          /* zrcadlo (Dolly Parton – dívá se doprava, Kateřina 13. 12. 2026): obrázek vlevo, štítek, jméno, titulek i logo vpravo a zarovnané doprava */
          .ph22[data-dohleda=zrcadlo]{grid-template-areas:'obraz hlava' 'obraz titulek';padding:0 40px 0 0;row-gap:14px;text-align:right}
          .ph22[data-dohleda=zrcadlo] .ph22-hlava{padding:0;align-self:end}
          .ph22[data-dohleda=zrcadlo] .ph22-titulek{align-self:start}
          .ph22[data-dohleda=zrcadlo] .ph22-obraz .ph22-logo{display:none}
          /* zrcadlo: obrázek bez ořezu vpravo (…-cela.webp, 1296 × 960: sítotisk znovu vykreslený kódem exportu F2.2 na širší plátno,
             prvních 1200 px = původní obrázek, fialové tahy dál až k vlastním zaobleným koncům, nic dokreslené). Přesahuje pod titulek,
             text leží ve vrstvě nad ním (Kateřina 13. 12. 2026: „neodsekávat, linka 100% jako byla“).
             v2 (13. 12. 2026): Dolly ve vlastních barvách sítotisku – nahoře tyrkys #33b9d9, vpravo žlutá #ffcf02, vlevo gradient #ff1a4a → #8b0e2b, tahy #bb3a5d */
          .ph22[data-dohleda=zrcadlo] .ph22-obraz{overflow:visible;clip-path:inset(0 -3000px 0 0)}
          .ph22[data-dohleda=zrcadlo] .ph22-obraz>img{width:108%;max-width:none;transform-origin:92.593% 100%}
          .ph22[data-dohleda=zrcadlo] .ph22-hlava,.ph22[data-dohleda=zrcadlo] .ph22-titulek{position:relative;z-index:1}
          .ph22-logo2{display:none}
          .ph22[data-dohleda=zrcadlo] .ph22-logo2{display:flex;position:absolute;left:auto;right:40px;bottom:22px;z-index:1}
          .ph22[data-dohleda=vlevo] .ph22-obraz .ph22-logo{display:none}
          .ph22[data-dohleda=vlevo] .ph22-logo2{display:flex;position:absolute;left:40px;bottom:22px}
          .ph22-stitek{display:inline-block;font-weight:500;font-size:12px;line-height:1;letter-spacing:.06em;text-transform:uppercase;padding:5px 9px;border-radius:4px;background:${NAVY};color:#fff;text-decoration:none;margin-bottom:12px}
          .ph22-stitek:hover{background:var(--ph-akcent)}
          .ph22-stitek:focus-visible{outline:2px solid var(--ph-akcent);outline-offset:2px}
          .ph22-jmeno{font-weight:700;font-size:clamp(24px,2.4vw,32px);line-height:1.15;margin:0;color:var(--ph-akcent);white-space:nowrap}
          .ph22-obraz{grid-area:obraz;position:relative;line-height:0;overflow:hidden;aspect-ratio:5/4}
          .ph22-obraz>img{width:100%;height:auto;display:block;transform:scale(1.2);transform-origin:var(--ph-puvod,left bottom)}
          .ph22-logo{position:absolute;left:32px;bottom:18px;display:flex;align-items:center;gap:9px;font-weight:700;font-size:18px;line-height:1;color:${NAVY};text-shadow:0 0 6px ${PAPIR},0 0 3px ${PAPIR},0 0 1px ${PAPIR}}
          .ph22-logo img{width:28px;height:28px}
          .ph22-logo::before{content:'';position:absolute;inset:-16px -26px;z-index:-1;background:radial-gradient(ellipse at center,${PAPIR}f0 0%,${PAPIR}c0 50%,${PAPIR}00 74%)}
          .ph22-logo{isolation:isolate}
          .ph22-titulek{grid-area:titulek;font-weight:700;font-size:clamp(28px,3.1vw,42px);line-height:1.12;margin:0 0 28px;text-wrap:balance;color:${NAVY}}
          @media (max-width:768px){
            .ph22,.ph22[data-dohleda=vlevo],.ph22[data-dohleda=zrcadlo]{grid-template-columns:1fr;grid-template-areas:'hlava' 'obraz' 'titulek';padding:0 22px;row-gap:0;text-align:left}
            .ph22[data-dohleda=vlevo] .ph22-hlava,.ph22[data-dohleda=zrcadlo] .ph22-hlava{padding:18px 0 2px}
            .ph22[data-dohleda=vlevo] .ph22-obraz .ph22-logo,.ph22[data-dohleda=zrcadlo] .ph22-obraz .ph22-logo{display:flex}
            .ph22[data-dohleda=vlevo] .ph22-logo2,.ph22[data-dohleda=zrcadlo] .ph22-logo2{display:none}
            .ph22[data-dohleda=zrcadlo] .ph22-obraz{overflow:hidden;clip-path:none}
            .ph22[data-dohleda=zrcadlo] .ph22-obraz>img{width:100%;aspect-ratio:5/4;object-fit:cover;object-position:0 100%;transform-origin:right bottom}
            .ph22-obraz{margin:0 -22px}
            .ph22-hlava{padding:18px 0 2px}
            .ph22-logo{left:22px;bottom:12px;font-size:16px}
            .ph22-logo img{width:24px;height:24px}
            .ph22-titulek{font-size:clamp(24px,7vw,32px);margin:18px 0 26px}
          }
        ` }} />
        <div className="ph22-hlava" style={{ fontFamily: ibmPlexSans.style.fontFamily }}>
          <a className="ph22-stitek" href={PROFILY_HREF}>Profil</a>
          <p className="ph22-jmeno" style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>{jmeno}</p>
        </div>
        <div className="ph22-obraz">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f22.zrcadlo ? `${KRESBY_F22_BASE}${f22.slug}-cela-v2.webp` : obr.src} alt={`Kresba: ${jmeno}`} width={f22.zrcadlo ? 1296 : 1200} height={960} />
          <div className="ph22-logo" style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/datatimes-donut.svg" alt="" />
            DataTimes.cz
          </div>
        </div>
        <h1 className="ph22-titulek" style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>{fixCzechTypography(titulek)}</h1>
        {/* kresba vpravo: logo vlevo dole v textovém sloupci, u zrcadla vpravo dole (na mobilu zůstává v obrázku) */}
        <div className="ph22-logo ph22-logo2" aria-hidden style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/datatimes-donut.svg" alt="" />
          DataTimes.cz
        </div>
      </section>
    );
  }

  return (
    <section
      className="profil-hero"
      aria-label={`Profil: ${jmeno}`}
      style={{ background: barvy.pozadi, ['--ph-akcent' as string]: barvy.akcent, ['--ph-text' as string]: barvy.text, ['--ph-zal' as string]: barvy.zalTxt }}
      data-kresba={kresbaVlevo ? 'vlevo' : 'vpravo'}
      data-papir={papir ? '' : undefined}
      data-dlouhy={titulek.length > 95 ? '' : undefined}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .profil-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,50%);align-items:center;color:var(--ph-text);overflow:hidden;border-radius:6px;min-height:420px}
        .profil-hero[data-kresba=vlevo]{grid-template-columns:minmax(0,50%) minmax(0,1fr)}
        .profil-hero[data-kresba=vlevo] .ph-obraz{order:-1}
        .ph-text{position:relative;z-index:2;padding:40px 28px 84px 48px}
        .profil-hero[data-kresba=vlevo] .ph-text{padding:40px 48px 84px 28px;text-align:right}
        .profil-hero[data-kresba=vlevo] .ph-titulek{margin-left:auto}
        .ph-stitek{display:inline-block;font-weight:500;font-size:12px;line-height:1;letter-spacing:.06em;text-transform:uppercase;padding:5px 9px;border-radius:4px;background:var(--mantine-color-brandNavy-9,#101432);color:#fff;text-decoration:none;margin-bottom:16px}
        .ph-stitek:focus-visible{outline:2px solid var(--ph-akcent);outline-offset:2px}
        .ph-jmeno{font-weight:700;font-size:clamp(22px,2.2vw,28px);line-height:1.15;margin:0 0 10px;color:var(--ph-akcent)}
        .ph-titulek{font-weight:700;font-size:clamp(28px,3.3vw,42px);line-height:1.12;margin:0;max-width:20ch;color:var(--ph-text);text-wrap:balance}
        .ph-obraz{position:relative;align-self:stretch;min-height:460px;display:flex;flex-direction:column;container-type:inline-size}
        .ph-kresba{position:relative;flex:1;min-height:300px;background:radial-gradient(ellipse 55% 60% at 50% 55%,rgba(255,255,255,.13),transparent 70%)}
        .ph-kresba>img{position:absolute;left:50%;bottom:0;transform:translateX(-50%);height:100%;max-height:440px;width:auto;max-width:96%;aspect-ratio:1/1;object-fit:contain;object-position:bottom;pointer-events:none}
        .ph-busta{position:absolute;left:0;bottom:0;width:100%;height:100%;display:block;pointer-events:none;overflow:hidden}
        .profil-hero[data-papir] .ph-text{padding-bottom:96px}
        .profil-hero[data-dlouhy] .ph-titulek{font-size:clamp(24px,2.7vw,34px);max-width:24ch}
        .profil-hero[data-papir]{grid-template-columns:minmax(0,1fr) minmax(0,56%);min-height:500px}
        .profil-hero[data-papir][data-kresba=vlevo]{grid-template-columns:minmax(0,56%) minmax(0,1fr)}
        .profil-hero[data-papir] .ph-obraz{min-height:500px}
        .ph-listy{display:block;width:100%;height:auto;flex:none}
        .ph-archiv{position:relative;container-type:inline-size;flex:none}
        .ph-text .ph-archiv{margin-top:26px;max-width:520px}
        .profil-hero[data-kresba=vlevo] .ph-text .ph-archiv{margin-left:auto}
        .profil-hero[data-papir] .ph-kresba{background:none}
        .profil-hero[data-papir] .ph-zalozka{background:var(--ph-akcent)}
        .ph-zalozka{position:absolute;z-index:3;transform:translateX(-50%);white-space:nowrap;padding:6px 12px;border-radius:4px;background:var(--ph-akcent);color:var(--ph-zal);font-weight:700;font-size:14px;line-height:1.35;pointer-events:none;max-width:70%}
        .ph-zalozka small{display:block;font-weight:500;font-size:12.5px}
        .ph-logo{position:absolute;z-index:3;bottom:26px;display:flex;align-items:center;gap:9px;font-weight:700;font-size:18px;color:var(--ph-text)}
        .ph-logo img{width:28px;height:28px}
        .ph-logo-m{display:none;position:absolute;z-index:3;right:18px;bottom:9%;align-items:center;gap:8px;font-weight:700;font-size:17px;color:var(--ph-text);pointer-events:none}
        .profil-hero[data-kresba=vlevo] .ph-logo-m{right:auto;left:18px}
        .ph-logo-m img{width:26px;height:26px}
        @media (max-width:768px){
          .profil-hero,.profil-hero[data-kresba=vlevo]{grid-template-columns:1fr;min-height:0}
          .profil-hero .ph-obraz,.profil-hero[data-kresba=vlevo] .ph-obraz{order:-1;min-height:0}
          .ph-kresba{min-height:0;height:min(80vw,340px);flex:none}
          .profil-hero[data-papir],.profil-hero[data-papir][data-kresba=vlevo]{grid-template-columns:1fr;min-height:0}
          .profil-hero[data-papir] .ph-obraz{min-height:0}
          .profil-hero[data-papir] .ph-kresba{height:min(92vw,460px)}
          .profil-hero[data-papir] .ph-logo-m{display:none!important}
          .profil-hero[data-papir]>.ph-logo{display:flex;position:static;padding:0 22px 24px}
          .profil-hero[data-papir] .ph-text{padding-bottom:22px}
          .ph-text,.profil-hero[data-kresba=vlevo] .ph-text{padding:4px 22px 30px;text-align:left}
          .ph-titulek,.profil-hero[data-kresba=vlevo] .ph-titulek{margin-left:0;max-width:none}
          .profil-hero>.ph-logo{display:none}
          .ph-logo-m{display:flex!important}
          .ph-logo{left:22px!important;right:auto!important;bottom:22px}
        }
      ` }} />

      <div className="ph-text" style={{ fontFamily: ibmPlexSans.style.fontFamily }}>
        <a className="ph-stitek" href={PROFILY_HREF}>
          {/* štítek jako u ostatních článků (Kateřina 12. 12. 2026): jen „Profily“ → landing page, země ne */}
          Profily
        </a>
        {!jmenoVTitulku && (
          <p className="ph-jmeno" style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>
            {jmeno}
          </p>
        )}
        <h1 className="ph-titulek" style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>
          {fixCzechTypography(titulek)}
        </h1>
      </div>

      <div className="ph-obraz">
        <div className="ph-kresba">
          {papir ? (
            <svg className="ph-busta" viewBox={`0 0 1000 ${vyskaR}`} preserveAspectRatio="xMidYMax meet" role="img" aria-label={`Kresba: ${jmeno}`}>
              {/* motiv sítotisku: část pod kresbou (vykoukne kolem siluety), část přes vlasy a sako, obličej volný */}
              {skvrny.filter((g) => g.za).map((g, j) => (
                <g key={`za${j}`} fill={g.barva}>
                  {g.tecky.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
                </g>
              ))}
              <image href={obr.src} x={0} y={NAD} width={1000} height={1000 * obr.pomer} preserveAspectRatio="none" />
              {skvrny.filter((g) => !g.za).map((g, j) => (
                <g key={j} fill={g.barva}>
                  {g.tecky.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
                </g>
              ))}
            </svg>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${KRESBY_BASE}${kresba.kresba}.webp`} alt={`Kresba: ${jmeno}`} />
          )}
          {/* na mobilu logo v obraze v úrovni ramen kresby, na straně za hlavou (Kateřina 1. 12.) – nejde snadno odříznout */}
          <div className="ph-logo-m" style={{ fontFamily: ibmPlexSerif.style.fontFamily }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/datatimes-donut.svg" alt="" />
            DataTimes.cz
          </div>
        </div>
        {!papir && archiv}
      </div>

      {/* logo u ramene kresby (Kateřina 12. 12. 2026): na vnitřní straně textového sloupce, blíž ke středu */}
      <div className="ph-logo" style={{ fontFamily: ibmPlexSerif.style.fontFamily, ...(kresbaVlevo ? { left: 'calc(56% + 28px)' } : { right: 'calc(56% + 28px)' }) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/datatimes-donut.svg" alt="" />
        DataTimes.cz
      </div>
    </section>
  );
}
