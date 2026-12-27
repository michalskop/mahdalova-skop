'use client';

// One-off: kontext-2026-12-24-jak-se-slavi-vanoce – „adventní kalendář“ místo tabulky zemí.
// Každá země je okno ve zdi domu s názvem na štítku nad římsou; okenice se pomalu otevřou, když na okénko čtenář najede myší,
// tapne na ně nebo na ně přejde klávesnicí (kresby ve vanocniOknaKresby.js). Otevřené zůstane,
// kliknutím či tapnutím jde zase zavřít. Text je v DOM pořád (čtečky, vyhledávače), ilustrace
// i okenice jsou jen dekorace (aria-hidden). Pohyb jen jemný a pomalý; při prefers-reduced-motion
// jsou okénka otevřená hned a nic se nehýbe.
// Barvy výhradně z palety DataTimes (ThemeProvider.tsx). Schváleno 26. 12. 2026 (náhled v4).

import React, { useEffect, useRef, useState } from 'react';
import { SCENY, okenice } from './vanocniOknaKresby';

type Okno = { s: string; den: [string, string]; zeme: string; kdo: string; kdy: string; jidlo: string; mik?: string };

// Chronologicky podle dne nadílky (den = datum na okenicích). Jména česky, původní v textu.
// {x:…} = dárkonoš obarvený podle legendy mapy „Kdo nosí dárky“ (tmavší odstín téže barvy, aby
// byl na světlém podkladu čitelný): j Ježíšek, d vánoční muži, s Mikuláš a Lucie, n skřítci a kozel,
// k Tři králové, r dárci na Nový rok.
const OKNA: Okno[] = [
  { s: 'nl', den: ['5.', '12.'], zeme: 'Nizozemsko',
    kdo: 'Odjakživa tu dárky nosí {s:svatý Mikuláš}, kterému Nizozemci říkají Sinterklaas. O Vánocích ale stále častěji přichází i {d:Otec Vánoc}, tedy Kerstman.',
    kdy: 'Večer 5. prosince. Dnes už ale dává dárky o Vánocích víc rodin než na Mikuláše.',
    jidlo: 'Na Mikuláše sladkosti, o Vánocích gourmetten: každý si u stolu opéká na malé pánvičce kousky masa a zeleniny, podobně jako u raclette.' },
  { s: 'cz', den: ['24.', '12.'], zeme: 'Česko',
    kdo: 'Zazvoní zvoneček a pod stromečkem jsou dárky. Přinesl je {j:Ježíšek}, kterého nikdy nikdo neviděl.',
    kdy: 'Na Štědrý večer, hned po večeři.',
    jidlo: 'Rybí polévka, smažený kapr a bramborový salát.',
    mik: 'Večer 5. prosince chodí {s:Mikuláš} s čertem a často i s andělem. Hodné děti dostanou ovoce, oříšky a sladkosti, zlobivé brambory nebo uhlí.' },
  { s: 'sk', den: ['24.', '12.'], zeme: 'Slovensko',
    kdo: 'Stejně jako u nás nosí dárky {j:Ježíšek}, slovensky Ježiško.',
    kdy: 'Na Štědrý večer po večeři.',
    jidlo: 'Zelná polévka kapustnica, kapr a oplatky s medem.',
    mik: 'Večer 5. prosince dají děti vyčištěné boty do okna a ráno v nich najdou, co jim {s:Mikuláš} nadělil.' },
  { s: 'at', den: ['24.', '12.'], zeme: 'Rakousko',
    kdo: 'Dárky přináší {j:Ježíšek}, kterému tu říkají Christkind.',
    kdy: 'Na Štědrý večer. Rodiny s malými dětmi často rozbalují už před večeří, třeba po odpolední bohoslužbě.',
    jidlo: 'Často něco sladkého, jinde kapr nebo párky.',
    mik: 'S {s:Mikulášem} chodí chlupatý krampus a zlobivé děti straší. Dárky ale nosí jen Mikuláš.' },
  { s: 'de', den: ['24.', '12.'], zeme: 'Německo',
    kdo: 'Na jihu a západě nosí dárky {j:Ježíšek} (Christkind), na severu a východě {d:Vánoční muž} (Weihnachtsmann).',
    kdy: 'Na Štědrý večer. Malé děti se dárků často dočkají už odpoledne.',
    jidlo: 'Bramborový salát s párky, na Boží hod husa.',
    mik: 'Večer 5. prosince nechávají děti boty přede dveřmi. {s:Mikuláše} doprovází Knecht Ruprecht s metlou, v Bavorsku krampus.' },
  { s: 'pl', den: ['24.', '12.'], zeme: 'Polsko',
    kdo: 'Dárky nosí {s:svatý Mikuláš}, Święty Mikołaj. V některých krajích ale přijde {d:Gwiazdor}, {j:Jezulátko} nebo {j:andílek}.',
    kdy: 'Na Štědrý večer po večeři. Ke stolu se sedá, až vyjde první hvězda.',
    jidlo: 'Dvanáct postních jídel, mezi nimi červený boršč s houbovými taštičkami a kapr.',
    mik: 'V noci na 6. prosince najdou děti drobnost pod polštářem, v ponožce nebo v botě. Zlobivé dřív dostávaly metlu.' },
  { s: 'hu', den: ['24.', '12.'], zeme: 'Maďarsko',
    kdo: 'Dárky pod stromeček nosí {j:Ježíšek}, maďarsky Jézuska.',
    kdy: 'Na Štědrý večer.',
    jidlo: 'Pálivá rybí polévka halászlé a makový nebo ořechový závin bejgli.',
    mik: 'Večer 5. prosince dají děti vyčištěné boty do okna. Ráno v nich mají od {s:Mikuláše} mandarinky a sladkosti, zlobivé metlu.' },
  { s: 'fr', den: ['24.', '12.'], zeme: 'Francie',
    kdo: 'Komínem sleze {d:Otec Vánoc}, Père Noël.',
    kdy: 'Na Štědrý večer, nebo až ráno 25. prosince.',
    jidlo: 'Ústřice, husí játra foie gras, krocan nebo kapoun a nakonec dort ve tvaru polena bûche de Noël.',
    mik: 'Na východě Francie chodí 6. prosince {s:svatý Mikuláš}. Hodným nese mandarinky, perník a čokoládu, zlobivým nechá uhlí jeho temný druh Père Fouettard.' },
  { s: 'no', den: ['24.', '12.'], zeme: 'Norsko',
    kdo: 'Dárky přinese {n:vánoční skřítek} julenisse. Děti mu za to nechávají misku rýžové kaše.',
    kdy: 'Na Štědrý večer po večeři.',
    jidlo: 'Pečený vepřový bok ribbe, nebo sušená jehněčí žebírka pinnekjøtt.' },
  { s: 'is', den: ['24.', '12.'], zeme: 'Island',
    kdo: 'Před Vánoci scházejí z hor {n:vánoční skřítci} jólasveinar. Je jich třináct, každý přijde jinou noc a každý je jiný rošťák.',
    kdy: 'Třináct nocí před Vánoci dávají děti do okna botu a ráno v ní najdou drobnost, zlobivé bramboru. Hlavní dárky od rodičů se rozbalují na Štědrý večer.',
    jidlo: '23. prosince fermentovaný rejnok, na Štědrý večer uzená vepřová pečeně.' },
  { s: 'fi', den: ['24.', '12.'], zeme: 'Finsko',
    kdo: '{n:Joulupukki}, doslova Vánoční kozel, zaklepe osobně na dveře a zeptá se, jestli jsou tu hodné děti.',
    kdy: 'Na Štědrý večer, často už v podvečer.',
    jidlo: 'Pečená šunka a zeleninové nákypy.' },
  { s: 'bg', den: ['24.', '12.'], zeme: 'Bulharsko',
    kdo: 'Dárky nosí {d:Děda Koleda}, bulharsky Djado Koleda.',
    kdy: 'Na Štědrý večer nebo ráno 25. prosince, v některých rodinách až na Silvestra.',
    jidlo: 'Na Štědrý večer lichý počet postních jídel: fazole, plněné závitky sarmi a vařená pšenice.' },
  { s: 'gb', den: ['25.', '12.'], zeme: 'Spojené království',
    kdo: 'V noci přijde {d:Otec Vánoc}, Father Christmas, a naplní dětem punčochy.',
    kdy: 'Ráno 25. prosince.',
    jidlo: 'Krocan a vánoční pudink, který s pudinkem nemá nic společného: je to hutný moučník ze sušeného ovoce vařený v páře.' },
  { s: 'it', den: ['25.', '12.'], zeme: 'Itálie',
    kdo: 'O Vánocích nosí dárky {d:Otec Vánoc}, Babbo Natale. Na Tři krále pak přiletí na koštěti hodná čarodějnice Befana.',
    kdy: 'O půlnoci nebo ráno 25. prosince. 6. ledna naplní Befana dětem punčochu sladkostmi.',
    jidlo: 'Na Štědrý večer ryby, k tomu vánočka panettone.' },
  { s: 'pt', den: ['25.', '12.'], zeme: 'Portugalsko',
    kdo: 'Dřív nosil dárky {j:Ježíšek}, Menino Jesus. Dnes je to většinou {d:Otec Vánoc}, Pai Natal.',
    kdy: 'O půlnoci na Boží hod, nebo ráno 25. prosince.',
    jidlo: 'Sušená solená treska bacalhau s brambory a zelím.' },
  { s: 'ru', den: ['1.', '1.'], zeme: 'Rusko',
    kdo: 'Pod novoroční stromek nadělí {r:Děda Mráz}, který chodí s vnučkou Sněhurkou.',
    kdy: 'O půlnoci na Nový rok, ne o pravoslavných Vánocích 7. ledna.',
    jidlo: 'Na Silvestra bramborový salát Olivier, podobný našemu vánočnímu, a „sleď v kožichu“: sleď pod vrstvami brambor, mrkve a červené řepy s majonézou.' },
  { s: 'gr', den: ['1.', '1.'], zeme: 'Řecko',
    kdo: 'Dárky přináší {r:svatý Basil}, řecky Agios Vasilis, na svůj svátek 1. ledna.',
    kdy: 'Na Nový rok. Dospělí si dárky dávají už na Silvestra.',
    jidlo: 'Novoroční koláč vasilopita se zapečenou mincí. Kdo ji najde, má celý rok štěstí.' },
  { s: 'es', den: ['6.', '1.'], zeme: 'Španělsko',
    kdo: 'Hlavní nadílku přinesou {k:Tři králové}. Stále víc rodin ale čeká dárky i od {d:Otce Vánoc}, Papá Noela.',
    kdy: 'Ráno 6. ledna. Zhruba polovina Španělů dává dárky i o Vánocích.',
    jidlo: 'Mořské plody, jehněčí a mandlový nugát turrón.' },
];

// Jednopísmenné předložky a spojky a čísla dní nesmějí zůstat na konci řádku.
const svaz = (t: string) => t.replace(/(^|[\s(„])([ksvzouaiKSVZOUAI]) /g, '$1$2\u00a0').replace(/(\d+\.) (?=\S)/g, '$1\u00a0');
// {x:…} → obarvené jméno dárkonoše.
const obarvi = (t: string) => svaz(t).split(/\{([jdsnkr]):([^}]+)\}/).reduce<React.ReactNode[]>((acc, c, i, a) => {
  if (i % 3 === 0) { if (c) acc.push(c); } else if (i % 3 === 1) acc.push(<span key={i} className={`vo-k-${c}`}>{a[i + 1]}</span>);
  return acc;
}, []);

function Okenko({ okno }: { okno: Okno }) {
  const [otevreno, setOtevreno] = useState(false);
  const nedavno = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setOtevreno(true);
  }, []);

  // Myš: najetí otevře. Klik okénko přepne, jen ne hned po otevření najetím (aby se rovnou nezavřelo).
  const otevri = () => { if (!otevreno) { nedavno.current = Date.now(); setOtevreno(true); } };
  const klik = () => { if (Date.now() - nedavno.current > 700) setOtevreno((o) => !o); };

  return (
    <div
      className={`vo-okno${otevreno ? ' vo-otevreno' : ''}`}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') otevri(); }}
      onFocus={otevri}
      onClick={klik}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOtevreno((o) => !o); } }}
      tabIndex={0}
      role="group"
      aria-label={okno.zeme}
    >
      <div className="vo-scena">
        <div className="vo-zed" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SCENY[okno.s] }} />
        <div className="vo-dvirka" aria-hidden="true">
          <div className="vo-kridlo vo-l" dangerouslySetInnerHTML={{ __html: okenice(okno.den[0], 'l') }} />
          <div className="vo-kridlo vo-r" dangerouslySetInnerHTML={{ __html: okenice(okno.den[1], 'r') }} />
        </div>
        <div className="vo-nazev"><span className="vo-stitek">{okno.zeme}<span className="vo-datum">{` · ${okno.den[0]}\u00a0${okno.den[1]}`}</span></span></div>
      </div>
      <div className="vo-text">
        <div>{obarvi(okno.kdo)}</div>
        <div><strong>Nadílka:</strong> {obarvi(okno.kdy)}</div>
        <div><strong>Obvykle se jí:</strong> {obarvi(okno.jidlo)}</div>
        {okno.mik && <div><strong>Na Mikuláše:</strong> {obarvi(okno.mik)}</div>}
      </div>
    </div>
  );
}

export default function VanocniOkna() {
  return (
    <div className="vo-kalendar">
      <style>{`
        .vo-kalendar { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); align-items: start; gap: 18px; margin: 2rem 0 2.5rem; padding: 22px; border-radius: 6px; background: #161730; }
        .vo-okno { cursor: pointer; background: #fdfbf7; border-radius: 5px; overflow: hidden; }
        .vo-scena { position: relative; aspect-ratio: 240 / 338; perspective: 1100px; }
        /* název země a den nadílky na zeleném štítku nad zasněženou římsou (okenice jsou bez data) */
        .vo-nazev { position: absolute; left: 0; right: 0; top: 0; height: 12.6%; display: flex; align-items: flex-end; justify-content: center; pointer-events: none; }
        .vo-nazev .vo-datum { font-weight: 400; }
        .vo-nazev .vo-stitek { font: 600 17px/1.15 var(--mantine-font-family), Georgia, serif; color: #fffdf0; background: #0b6b4e; padding: 3px 11px 4px; border-radius: 4px; box-shadow: 0 2px 0 #084533; white-space: nowrap; }
        .vo-zed, .vo-zed svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
        .vo-dvirka { position: absolute; left: 12.5%; top: 17.16%; width: 75%; height: 71.01%; display: flex; transform-style: preserve-3d; pointer-events: none; }
        .vo-kridlo { width: 50%; height: 100%; transition: transform 1.9s cubic-bezier(.3,.6,.25,1); backface-visibility: hidden; }
        .vo-kridlo svg { width: 100%; height: 100%; display: block; }
        .vo-l { transform-origin: left center; } .vo-r { transform-origin: right center; }
        .vo-otevreno .vo-l { transform: rotateY(-108deg); }
        .vo-otevreno .vo-r { transform: rotateY(108deg); }
        .vo-kalendar .vo-text { padding: 10px 12px 13px; font: 400 14px/1.45 var(--mantine-font-family-headings), Arial, sans-serif; color: #161730; }
        .vo-kalendar .vo-text div { margin: 0 0 4px; } .vo-kalendar .vo-text div:last-child { margin: 0; } .vo-kalendar .vo-text strong { font-weight: 600; }
        .vo-okno:focus-visible { outline: 2px solid #ffcf02; outline-offset: 2px; }
        .vo-k-j, .vo-k-d, .vo-k-s, .vo-k-n, .vo-k-k, .vo-k-r { font-weight: 600; }
        .vo-k-j { color: #a47d03; } .vo-k-d { color: #a81134; } .vo-k-s { color: #bd9103; } .vo-k-n { color: #4c4f8e; } .vo-k-k { color: #cc5f00; } .vo-k-r { color: #6267a3; }
        .vo-kalendar .star { animation: vo-dych 6s ease-in-out infinite; }
        @keyframes vo-dych { 0%, 100% { opacity: 1 } 50% { opacity: .62 } }
        .vo-kalendar .swing { transform-box: view-box; transform-origin: 152px 198px; animation: vo-kyv 5s ease-in-out infinite; }
        @keyframes vo-kyv { 0%, 100% { transform: rotate(-4deg) } 50% { transform: rotate(4deg) } }
        @media (max-width: 520px) { .vo-kalendar { grid-template-columns: 1fr; gap: 14px; padding: 14px; } }
        @media (prefers-reduced-motion: reduce) { .vo-kalendar .star, .vo-kalendar .swing { animation: none; } .vo-kridlo { transition: none; } }
      `}</style>
      {OKNA.map((o) => <Okenko key={o.s} okno={o} />)}
    </div>
  );
}
