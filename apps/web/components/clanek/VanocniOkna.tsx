'use client';

// One-off: kontext-2026-12-24-jak-se-slavi-vanoce – „adventní kalendář“ místo tabulky zemí.
// Každá země je okénko; když doskroluje do obrazu, dvířka se otevřou a za nimi je dětská
// ilustrace dárkonoše, kdy nadílí a co se jí. Kliknutím jde okénko zavřít a znovu otevřít.
// Obsah je v DOM pořád (čtečky, vyhledávače), dvířka jsou jen dekorace (aria-hidden).
// Barvy z palety DataTimes, dvířka jako mapy v článku (27. 12. 2026): Ježíšek zlatá #a47d03, Vánoční muži vínová #a81134, Mikuláš #efb704, Tři králové #cc5f00,
// Nový rok #6267a3, skřítci noční modř #4c4f8e; pozadí #101432, krém #fff0b3.

import React, { useEffect, useId, useRef, useState } from 'react';

type Postava = 'andel' | 'muz' | 'biskup' | 'skritek' | 'kralove' | 'dedmoroz' | 'svatyVasil';

type Okno = { den: [string, string]; vlajka: string; zeme: string; kdo: string; jmeno?: string; postavy: Postava[]; kdy: string; jidlo: string };

// Chronologicky podle dne nadílky (den = datum na dvířkách, „5.“ a „12.“).
const OKNA: Okno[] = [
  { den: ['5.', '12.'], vlajka: 'nl', zeme: 'Nizozemsko', kdo: 'Sinterklaas', postavy: ['biskup'], kdy: '5. 12. večer', jidlo: 'na Mikuláše sladkosti, o Vánocích gourmetten: každý si na stole opéká kousky masa a zeleniny na malé pánvičce, podobně jako u raclette' },
  { den: ['24.', '12.'], vlajka: 'cz', zeme: 'Česko', kdo: 'Ježíšek', postavy: ['andel'], kdy: '24. 12. večer', jidlo: 'kapr, bramborový salát, rybí polévka' },
  { den: ['24.', '12.'], vlajka: 'sk', zeme: 'Slovensko', kdo: 'Ježiško', postavy: ['andel'], kdy: '24. 12. večer', jidlo: 'kapustnica, kapr, oplatky s medem' },
  { den: ['24.', '12.'], vlajka: 'at', zeme: 'Rakousko', kdo: 'Christkind', postavy: ['andel'], kdy: '24. 12. večer', jidlo: 'sladké jídlo, kapr nebo párky' },
  { den: ['24.', '12.'], vlajka: 'de', zeme: 'Německo', kdo: 'Christkind na jihu a západě, Weihnachtsmann na severu a východě', jmeno: 'Christkind a Weihnachtsmann', postavy: ['andel', 'muz'], kdy: '24. 12. večer', jidlo: 'bramborový salát s párky, 25. 12. husa' },
  { den: ['24.', '12.'], vlajka: 'pl', zeme: 'Polsko', kdo: 'Święty Mikołaj, regionálně Gwiazdor, Dzieciątko, Aniołek', jmeno: 'Święty Mikołaj', postavy: ['biskup'], kdy: '24. 12. večer', jidlo: 'dvanáct postních jídel, červený boršč s houbovými taštičkami, kapr' },
  { den: ['24.', '12.'], vlajka: 'hu', zeme: 'Maďarsko', kdo: 'Jézuska', postavy: ['andel'], kdy: '24. 12. večer', jidlo: 'rybí polévka halászlé, makový nebo ořechový závin bejgli' },
  { den: ['24.', '12.'], vlajka: 'fr', zeme: 'Francie', kdo: 'Père Noël', postavy: ['muz'], kdy: '24. 12. večer, nebo 25. 12. ráno', jidlo: 'ústřice, foie gras, krocan nebo kapoun, poleno bûche de Noël' },
  { den: ['24.', '12.'], vlajka: 'no', zeme: 'Norsko', kdo: 'Julenissen', postavy: ['skritek'], kdy: '24. 12. večer', jidlo: 'pečený vepřový bok ribbe, nebo sušená jehněčí žebírka pinnekjøtt' },
  { den: ['24.', '12.'], vlajka: 'is', zeme: 'Island', kdo: 'třináct jólasveinar', jmeno: '13 jólasveinar', postavy: ['skritek'], kdy: '24. 12. večer', jidlo: '23. 12. fermentovaný rejnok, 24. 12. uzená vepřová pečeně' },
  { den: ['24.', '12.'], vlajka: 'fi', zeme: 'Finsko', kdo: 'Joulupukki', postavy: ['muz'], kdy: '24. 12. večer', jidlo: 'pečená šunka, zeleninové nákypy' },
  { den: ['24.', '12.'], vlajka: 'bg', zeme: 'Bulharsko', kdo: 'Dyado Koleda, Děda Koleda', jmeno: 'Dyado Koleda', postavy: ['muz'], kdy: 'o Vánocích', jidlo: 'na Štědrý večer lichý počet postních jídel: fazole, závitky sarmi, vařená pšenice' },
  { den: ['25.', '12.'], vlajka: 'gb', zeme: 'Spojené království', kdo: 'Father Christmas', postavy: ['muz'], kdy: '25. 12. ráno', jidlo: 'krocan a vánoční pudink: s pudinkem nemá nic společného, je to hutný moučník ze sušeného ovoce vařený v páře' },
  { den: ['25.', '12.'], vlajka: 'it', zeme: 'Itálie', kdo: 'Babbo Natale, 6. 1. Befana', jmeno: 'Babbo Natale', postavy: ['muz'], kdy: 'o půlnoci, nebo 25. 12. ráno', jidlo: 'ryby na Štědrý večer, vánočka panettone' },
  { den: ['25.', '12.'], vlajka: 'pt', zeme: 'Portugalsko', kdo: 'Pai Natal', postavy: ['muz'], kdy: 'o půlnoci na 25. 12., děti ráno', jidlo: 'sušená solená treska bacalhau s brambory a zelím' },
  { den: ['1.', '1.'], vlajka: 'ru', zeme: 'Rusko', kdo: 'Ded Moroz', postavy: ['dedmoroz'], kdy: '1. 1.', jidlo: 'na Silvestra bramborový salát Olivier, podobný našemu vánočnímu, a „sleď v kožichu“: sleď pod vrstvami brambor, mrkve a červené řepy s majonézou' },
  { den: ['1.', '1.'], vlajka: 'gr', zeme: 'Řecko', kdo: 'Agios Vasilis', postavy: ['svatyVasil'], kdy: '1. 1.', jidlo: 'novoroční koláč vasilopita, do kterého se zapéká mince pro štěstí' },
  { den: ['6.', '1.'], vlajka: 'es', zeme: 'Španělsko', kdo: 'Tři králové', postavy: ['kralove'], kdy: '6. 1.', jidlo: 'mořské plody, jehněčí, mandlový nugát turrón' },
];

// Barva dvířek podle postavy (stejné barvy jako na mapách).
const BARVA_DVIRKA: Record<Postava, string> = {
  andel: '#a47d03', muz: '#a81134', biskup: '#efb704', skritek: '#4c4f8e',
  kralove: '#cc5f00', dedmoroz: '#6267a3', svatyVasil: '#6267a3',
};

const INK = '#101432';
const KUZE = '#ffd9b8';
const s = { stroke: INK, strokeWidth: 3.2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

// Obličej: kulatý, růžové tváře, tečky očí, úsměv.
const Oblicej = ({ x = 100, y = 84, r = 24, kuze = KUZE, vousy }: { x?: number; y?: number; r?: number; kuze?: string; vousy?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={kuze} {...s} />
    <circle cx={x - r * 0.48} cy={y + r * 0.28} r={r * 0.2} fill="#f59ab0" opacity={0.8} />
    <circle cx={x + r * 0.48} cy={y + r * 0.28} r={r * 0.2} fill="#f59ab0" opacity={0.8} />
    <circle cx={x - r * 0.32} cy={y - r * 0.08} r={2.8} fill={INK} />
    <circle cx={x + r * 0.32} cy={y - r * 0.08} r={2.8} fill={INK} />
    {vousy ? (
      <g>
        <path d={`M${x - 6} ${y + r * 0.62} q6 6 12 0`} fill="none" {...s} strokeWidth={2.4} />
        <ellipse cx={x - 7} cy={y + r * 0.4} rx={8.5} ry={4.6} fill="#ffffff" {...s} strokeWidth={2.4} transform={`rotate(12 ${x - 7} ${y + r * 0.4})`} />
        <ellipse cx={x + 7} cy={y + r * 0.4} rx={8.5} ry={4.6} fill="#ffffff" {...s} strokeWidth={2.4} transform={`rotate(-12 ${x + 7} ${y + r * 0.4})`} />
      </g>
    ) : (
      <path d={`M${x - 8} ${y + r * 0.35} q8 8 16 0`} fill="none" {...s} strokeWidth={2.6} />
    )}
  </g>
);

const Hvezda = ({ x, y, r, fill = '#ffcf02' }: { x: number; y: number; r: number; fill?: string }) => {
  const b = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return <polygon points={b} fill={fill} {...s} strokeWidth={2.4} />;
};

function Andel() {
  return (
    <g>
      <path d="M78 118 C40 92 30 140 52 160 C62 168 74 150 84 138 Z" fill="#ffffff" {...s} />
      <path d="M122 118 C160 92 170 140 148 160 C138 168 126 150 116 138 Z" fill="#ffffff" {...s} />
      <path d="M100 104 C84 106 70 160 62 194 L138 194 C130 160 116 106 100 104 Z" fill="#fff8e1" {...s} />
      <path d="M86 150 q14 8 28 0" fill="none" {...s} stroke="#efb704" />
      <ellipse cx="100" cy="50" rx="25" ry="7" fill="none" stroke="#efb704" strokeWidth={5} />
      {[[78, 74], [80, 62], [90, 56], [102, 54], [114, 57], [122, 66], [123, 78]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={10} fill="#ffcf02" {...s} />
      ))}
      <Oblicej y={84} r={22} />
      <path d="M128 150 L160 112" {...s} strokeWidth={3.6} />
      <Hvezda x={163} y={106} r={13} />
    </g>
  );
}

function Muz() {
  return (
    <g>
      <path d="M150 196 C128 196 124 160 140 146 C150 136 170 136 178 150 C190 172 178 196 150 196 Z" fill="#c9a25f" {...s} />
      <rect x="146" y="130" width="22" height="18" rx="3" fill="#12b886" {...s} transform="rotate(-12 157 139)" />
      <path d="M80 112 L120 112 C134 140 140 170 138 196 L62 196 C60 170 66 140 80 112 Z" fill="#de1743" {...s} />
      <path d="M66 168 L134 168" stroke={INK} strokeWidth={10} />
      <rect x="92" y="161" width="16" height="14" rx="2" fill="#ffcf02" {...s} strokeWidth={2.4} />
      <path d="M100 112 L100 196" stroke="#ffffff" strokeWidth={7} />
      <path d="M72 96 C70 130 88 140 100 140 C112 140 130 130 128 96 Z" fill="#ffffff" {...s} />
      <Oblicej y={82} r={22} vousy="1" />
      <path d="M74 66 C80 34 120 22 142 46 L128 66 Z" fill="#de1743" {...s} />
      <rect x="70" y="60" width="60" height="13" rx="6.5" fill="#ffffff" {...s} />
      <circle cx="144" cy="46" r="8" fill="#ffffff" {...s} />
    </g>
  );
}

function Biskup({ roucho = '#a81134', vousy = '#ffffff', mitra = '#a81134' }: { roucho?: string; vousy?: string; mitra?: string }) {
  return (
    <g>
      <path d="M150 196 L150 60" stroke="#bd9103" strokeWidth={6} strokeLinecap="round" />
      <path d="M150 62 C150 38 176 38 174 56 C173 66 162 66 162 58" fill="none" stroke="#bd9103" strokeWidth={6} strokeLinecap="round" />
      <path d="M78 112 L122 112 C132 144 136 172 136 196 L64 196 C64 172 68 144 78 112 Z" fill={roucho} {...s} />
      <path d="M92 112 L88 196 M108 112 L112 196" stroke="#ffcf02" strokeWidth={6} />
      <path d="M74 94 C72 136 90 150 100 150 C110 150 128 136 126 94 Z" fill={vousy} {...s} />
      <Oblicej y={82} r={21} vousy="1" />
      <path d="M78 64 L80 36 L100 18 L120 36 L122 64 Z" fill={mitra} {...s} />
      <path d="M100 32 L100 54 M90 42 L110 42" stroke="#ffcf02" strokeWidth={4} strokeLinecap="round" />
      <rect x="76" y="60" width="48" height="9" rx="3" fill="#ffcf02" {...s} strokeWidth={2.4} />
    </g>
  );
}

function Skritek() {
  return (
    <g>
      <ellipse cx="100" cy="170" rx="34" ry="28" fill="#4c4f8e" {...s} />
      <ellipse cx="84" cy="196" rx="12" ry="6" fill={INK} />
      <ellipse cx="116" cy="196" rx="12" ry="6" fill={INK} />
      <path d="M76 128 C74 162 94 172 100 172 C106 172 126 162 124 128 Z" fill="#e0e3ee" {...s} />
      <circle cx="100" cy="120" r="21" fill={KUZE} {...s} />
      <circle cx="100" cy="128" r="8" fill="#f59ab0" {...s} strokeWidth={2.4} />
      <circle cx="91" cy="116" r="2.8" fill={INK} />
      <circle cx="109" cy="116" r="2.8" fill={INK} />
      <path d="M72 108 C70 70 96 40 112 34 C134 30 150 58 140 74 C136 64 126 60 122 66 C128 82 128 98 128 108 Z" fill="#de1743" {...s} />
      <circle cx="140" cy="76" r="7" fill="#ffffff" {...s} />
      <rect x="68" y="102" width="64" height="11" rx="5.5" fill="#ffffff" {...s} />
      <path d="M128 172 q16 2 26 -6 l-4 14 q-12 6 -24 2 Z" fill="#fff0b3" {...s} strokeWidth={2.6} />
    </g>
  );
}

function Kralove() {
  const kral = (x: number, kuze: string, roucho: string, k: number) => (
    <g key={k}>
      <path d={`M${x - 18} 128 L${x + 18} 128 C${x + 26} 160 ${x + 28} 180 ${x + 28} 196 L${x - 28} 196 C${x - 28} 180 ${x - 26} 160 ${x - 18} 128 Z`} fill={roucho} {...s} />
      <Oblicej x={x} y={108} r={18} kuze={kuze} />
      <path d={`M${x - 16} 92 L${x - 16} 74 L${x - 8} 84 L${x} 70 L${x + 8} 84 L${x + 16} 74 L${x + 16} 92 Z`} fill="#ffcf02" {...s} strokeWidth={2.6} />
    </g>
  );
  return (
    <g>
      <Hvezda x={100} y={30} r={16} />
      <path d="M88 40 L60 62 M100 48 L100 64 M112 40 L140 62" stroke="#ffcf02" strokeWidth={2.4} strokeDasharray="3 5" />
      {kral(52, '#ffd9b8', '#9f319e', 0)}
      {kral(148, '#8d5a3b', '#0e926a', 2)}
      {kral(100, '#d8a47f', '#a47d03', 1)}
    </g>
  );
}

function DedMoroz() {
  return (
    <g>
      <path d="M150 196 L150 66" stroke="#bcc4df" strokeWidth={6} strokeLinecap="round" />
      <g stroke="#5fcce6" strokeWidth={3.4} strokeLinecap="round">
        <path d="M150 46 L150 74 M138 53 L162 67 M138 67 L162 53" />
      </g>
      <path d="M78 108 L122 108 C134 144 138 172 138 196 L62 196 C62 172 66 144 78 108 Z" fill="#4c4f8e" {...s} />
      <path d="M62 190 L138 190" stroke="#ffffff" strokeWidth={9} />
      <path d="M100 108 L100 196" stroke="#ffffff" strokeWidth={7} />
      <path d="M72 94 C70 146 90 162 100 162 C110 162 130 146 128 94 Z" fill="#ffffff" {...s} />
      <Oblicej y={82} r={21} vousy="1" />
      <path d="M76 66 C76 34 124 34 124 66 Z" fill="#4c4f8e" {...s} />
      <rect x="72" y="60" width="56" height="13" rx="6.5" fill="#ffffff" {...s} />
      <circle cx="90" cy="48" r="2.5" fill="#ffffff" />
      <circle cx="108" cy="44" r="2.5" fill="#ffffff" />
    </g>
  );
}

// Svatý Vasil (Basil) v pravoslavné ikonografii: biskup s tmavými vousy a knihou.
function SvatyVasil() {
  return (
    <g>
      <Biskup roucho="#6267a3" vousy="#53361e" mitra="#ffffff" />
      <rect x="40" y="132" width="30" height="36" rx="3" fill="#a81134" {...s} transform="rotate(-10 55 150)" />
      <path d="M50 142 L60 142 M55 136 L55 156" stroke="#ffcf02" strokeWidth={3} transform="rotate(-10 55 150)" />
    </g>
  );
}

const KRESBY: Record<Postava, () => React.ReactElement> = {
  andel: Andel, muz: Muz, biskup: () => <Biskup />, skritek: Skritek, kralove: Kralove, dedmoroz: DedMoroz, svatyVasil: SvatyVasil,
};

function Ilustrace({ postavy, seed }: { postavy: Postava[]; seed: number }) {
  const id = useId().replace(/:/g, '');
  const dve = postavy.length > 1;
  return (
    <svg viewBox="0 0 200 210" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
      <defs>
        {/* „Pastelkový“ okraj: lehké rozvlnění čar jako na dětské kresbě */}
        <filter id={`k${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale={3.2} />
        </filter>
      </defs>
      {[[24, 30], [176, 24], [40, 70], [168, 88], [18, 120], [186, 140]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 2.6 : 3.4} fill="#ffffff" opacity={0.9} />
      ))}
      <g filter={`url(#k${id})`}>
        {postavy.map((p, i) => {
          const K = KRESBY[p];
          return (
            <g key={p} transform={dve ? `translate(${i === 0 ? -8 : 92} 52) scale(0.58)` : undefined}>
              <K />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function Okenko({ okno, cislo }: { okno: Okno; cislo: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [otevreno, setOtevreno] = useState(false);
  const barva = BARVA_DVIRKA[okno.postavy[0]];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      setOtevreno(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(() => setOtevreno(true), 250 + (cislo % 4) * 180);
        io.disconnect();
      }
    }, { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, [cislo]);

  const kridlo = (strana: 'l' | 'r') => (
    <div
      className={`vo-kridlo vo-${strana}`}
      style={{ background: barva, transform: otevreno ? `rotateY(${strana === 'l' ? -112 : 112}deg)` : 'rotateY(0deg)' }}
    >
      <div className="vo-ram" />
      <span className="vo-cislo">{strana === 'l' ? okno.den[0] : okno.den[1]}</span>
      {strana === 'l' && <span className="vo-stitek"><img src={`/flags/rectangle/${okno.vlajka}.svg`} alt="" width={18} height={13} />{okno.zeme}</span>}
      <span className={`vo-klika vo-klika-${strana}`} />
    </div>
  );

  return (
    <div ref={ref} className="vo-okno" onClick={() => setOtevreno((o) => !o)} role="group" aria-label={`${okno.zeme}: ${okno.kdo}`}>
      <div className="vo-ramecek">
        <div className="vo-uvnitr">
          <div className="vo-figura"><Ilustrace postavy={okno.postavy} seed={cislo + 3} /></div>
          <div className="vo-jmeno">{okno.jmeno ?? okno.kdo}</div>
        </div>
        <div className="vo-dvirka" aria-hidden="true">
          {kridlo('l')}
          {kridlo('r')}
        </div>
      </div>
      <div className="vo-text">
        <div className="vo-zeme"><img src={`/flags/rectangle/${okno.vlajka}.svg`} alt="" width={20} height={15} />{okno.zeme}</div>
        {okno.jmeno && <div className="vo-pozn">{okno.kdo}</div>}
        <div className="vo-kdy"><span className="vo-st">Nadílka</span> {okno.kdy}</div>
        <div className="vo-jidlo"><span className="vo-st">Na stole</span> {okno.jidlo}</div>
      </div>
    </div>
  );
}

export default function VanocniOkna() {
  return (
    <div className="vo-kalendar">
      <style>{`
        .vo-kalendar { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 18px; margin: 2rem 0 2.5rem; padding: 22px; border-radius: 14px;
          background: radial-gradient(circle at 20% 10%, #2f325c 0, #101432 70%); }
        .vo-okno { cursor: pointer; display: flex; flex-direction: column; background: #fdfbf7; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 2px #a47d03, 0 6px 18px rgba(0,0,0,.35); }
        .vo-hlava { display: flex; align-items: center; gap: 8px; padding: 8px 10px 6px; font-family: var(--font-ibm-plex-sans), Arial, sans-serif; font-weight: 700; font-size: 15px; color: #101432; line-height: 1.15; }
        .vo-zeme { display: flex; align-items: center; gap: 7px; font-size: 11px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: #4c4f8e; margin-bottom: 4px; }
        .vo-zeme img { flex: none; border-radius: 2px; box-shadow: 0 0 0 1px rgba(16,20,50,.15); }
        .vo-ramecek { position: relative; margin: 10px 10px 0; aspect-ratio: 3 / 4; border-radius: 6px; overflow: hidden; perspective: 900px;
          background: radial-gradient(circle at 50% 42%, #fff0b3 0, #ffdc33 38%, #efb704 75%); box-shadow: inset 0 0 0 3px #101432; }
        .vo-uvnitr { position: absolute; inset: 6px; display: flex; flex-direction: column; }
        .vo-figura { flex: 1; min-height: 0; }
        .vo-jmeno { margin: 0 4px 6px; padding: 5px 6px; text-align: center; background: #fdfbf7; border-radius: 6px; box-shadow: 0 0 0 2px #101432; font-family: var(--font-ibm-plex-sans), Arial, sans-serif; font-weight: 700; font-size: 14px; line-height: 1.2; color: #101432; }
        .vo-dvirka { position: absolute; inset: 0; display: flex; pointer-events: none; transform-style: preserve-3d; }
        .vo-kridlo { position: relative; width: 50%; height: 100%; transition: transform 1.1s cubic-bezier(.2,.75,.25,1); box-shadow: inset 0 0 0 3px #101432; backface-visibility: hidden; }
        .vo-l { transform-origin: left center; z-index: 2; } .vo-r { transform-origin: right center; }
        .vo-ram { position: absolute; inset: 9px; border: 2px solid #ffcf02; border-radius: 4px; opacity: .8; }
        .vo-cislo { position: absolute; left: 0; right: 0; top: 32%; transform: translateY(-50%); text-align: center; font-family: var(--font-ibm-plex-serif), Georgia, serif; font-weight: 700; font-size: 46px; color: #fff0b3; text-shadow: 0 2px 0 rgba(16,20,50,.4); z-index: 2; }
        .vo-stitek { position: absolute; left: 12%; right: -88%; bottom: 12%; padding: 5px 6px; display: flex; align-items: center; justify-content: center; gap: 6px; text-align: center; background: #fff0b3; color: #101432; border-radius: 4px; box-shadow: 0 0 0 2px #101432; font-family: var(--font-ibm-plex-sans), Arial, sans-serif; font-weight: 700; font-size: 13px; line-height: 1.15; z-index: 3; }
        .vo-klika { position: absolute; top: 50%; width: 8px; height: 8px; margin-top: 18px; border-radius: 50%; background: #ffcf02; box-shadow: 0 0 0 2px #101432; }
        .vo-klika-l { right: 8px; } .vo-klika-r { left: 8px; }
        .vo-text { padding: 9px 10px 11px; font-family: var(--font-ibm-plex-sans), Arial, sans-serif; color: #101432; }
        .vo-kdo { font-weight: 700; font-size: 15px; line-height: 1.25; margin-bottom: 5px; }
        .vo-kdy { font-size: 13.5px; font-weight: 600; color: #8b0e2b; margin-bottom: 3px; }
                .vo-st { display: block; font-size: 10.5px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: #a47d03; }
        .vo-pozn { font-size: 13.5px; font-weight: 600; line-height: 1.3; margin-bottom: 4px; color: #101432; }
        .vo-jidlo { font-size: 13.5px; line-height: 1.35; color: #2f325c; }
        @media (max-width: 520px) { .vo-kalendar { grid-template-columns: 1fr 1fr; gap: 12px; padding: 12px; } .vo-cislo { font-size: 34px; } .vo-hlava, .vo-kdo { font-size: 14px; } }
        @media (prefers-reduced-motion: reduce) { .vo-kridlo { transition: none; } }
      `}</style>
      {OKNA.map((o, i) => <Okenko key={o.zeme} okno={o} cislo={i + 1} />)}
    </div>
  );
}
