'use client';

import { useEffect, useMemo, useRef, useState, type Ref } from 'react';
import { usePathname } from 'next/navigation';
import classes from './SupportPopup.module.css';

/**
 * Podpůrné okno „Slunečnice“. Motiv je naše tečková slunečnice z coverů
 * (Vogelova spirála, zlatý úhel, poloměr ∝ √i, viz tools/COVER-VIZUALNI-IDENTITA.md 4.2):
 * po otevření se od středu k okraji rozvine, poslední tečka zůstane prázdná
 * a pulzuje – „zde bude další díl“. Tlačítko vede na stejný Stripe odkaz jako SupportBanner.
 *
 * Kdy se ukáže – jedno jednoduché pravidlo, žádné časovače, scroll ani odchod myší:
 *  - na první stránce návštěvy 1,5 s po načtení (stránka se nejdřív ukáže, pak naběhne okno);
 *  - během návštěvy (stejná karta prohlížeče) už ne, ani při otevření dalšího článku;
 *  - po reloadu stránky nebo při nové návštěvě (nová karta, znovu otevřený prohlížeč) znovu;
 *  - nikdy na stránce Podpořte nás; po kliknutí na Podpořím 180 dní klid;
 *  - `?podpora=demo` ji ukáže vždy (`&tema=tma` = tmavá varianta).
 */

export const STRIPE_URL = 'https://buy.stripe.com/cNicN6damdlO7rY1x93ks0a';

/*
 * NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): po zavření okna nebo po
 * kliknutí na Podpořím výzva „zakotví“ natrvalo na homepage pod newsletterem
 * (KampanPodpora) a na homepage se okno už samo neotevře – dokud nezměníme KAMPAN_PODPORY.
 * Nová kampaň = nové ID = okno se zase ukáže a zakotvená karta zmizí.
 */
export const KAMPAN_PODPORY = 'slunecnice-2026-12';
const ZAKOTVENO_KEY = 'dt-podpora-zakotveno';
export const ZAKOTVENO_EVENT = 'dt-podpora-zakotvit';

export function jeZakotveno(): boolean {
  try {
    return window.localStorage.getItem(ZAKOTVENO_KEY) === KAMPAN_PODPORY;
  } catch {
    return false;
  }
}

function zakotvit() {
  try {
    window.localStorage.setItem(ZAKOTVENO_KEY, KAMPAN_PODPORY);
  } catch {
    // bez úložiště zakotví jen do konce návštěvy
  }
  window.dispatchEvent(new Event(ZAKOTVENO_EVENT));
}
const STORAGE_KEY = 'dt-support-popup';
const HIDE_AFTER_CLICK_DAYS = 180;
const SESSION_KEY = 'dt-support-popup-shown';
const DELAY_MS = 1500;
const SKIP_PATHS = ['/podporte-nas'];

/* ---- slunečnice ---------------------------------------------------------- */

const DOTS = 420;
const GOLDEN = 137.50776405003785; // ve stupních
const HALF = 108; // polovina viewBoxu; vnější (prázdná) tečka leží na r = 100
// Kam po otočení kreslíme prázdnou tečku: na desktopu nahoře těsně vlevo od svislice (popisek nad ní), na úzkém displeji
// (slunečnice vykukuje zprava, střed na horní hraně karty) vlevo, aby zůstala vidět.
const EMPTY_AT_DEG = -85;
const EMPTY_AT_DEG_COMPACT = 168;
const COMPACT_QUERY = '(max-width: 768px)';

// Barvy podle vzdálenosti od středu – jen tokeny z naší palety.
export function dotColor(f: number, dark: boolean): string {
  if (dark) {
    if (f < 0.12) return '#ffcf02'; // brandYellow.6
    if (f < 0.38) return '#ffdc33'; // brandYellow.4
    if (f < 0.68) return '#f76800'; // brandOrange.6
    return '#de1743'; // brand.6
  }
  if (f < 0.12) return '#101432'; // brandNavy.9 (ink)
  if (f < 0.38) return '#9f319e'; // brandAmethyst.6
  if (f < 0.68) return '#de1743'; // brand.6
  return '#f76800'; // brandOrange.6
}

export function buildFlower(compact: boolean, emptyAtDeg?: number) {
  const rot = (emptyAtDeg ?? (compact ? EMPTY_AT_DEG_COMPACT : EMPTY_AT_DEG)) - ((DOTS * GOLDEN) % 360);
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

/* ---- ukládání ------------------------------------------------------------ */

function hiddenUntil(): number {
  try {
    return Number(window.localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}

function hideFor(days: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now() + days * 864e5));
  } catch {
    // bez úložiště se okno ukáže zas při další návštěvě
  }
}

function track(action: string) {
  try {
    (window as unknown as { _paq?: unknown[][] })._paq?.push(['trackEvent', 'Podpora', 'Popup', action]);
  } catch {
    // statistika nikdy nesmí shodit stránku
  }
}

/* ---- komponenta ---------------------------------------------------------- */

export default function SupportPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const shownRef = useRef(false);
  const dialogRef = useRef<HTMLElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY);
    const on = () => setCompact(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const flower = useMemo(() => buildFlower(compact), [compact]);

  const skipped = !pathname || SKIP_PATHS.some(p => pathname.startsWith(p));

  useEffect(() => {
    if (skipped) return;
    const params = new URLSearchParams(window.location.search);
    const demo = params.get('podpora') === 'demo';
    if (params.get('tema') === 'tma') setDark(true);
    if (!demo && hiddenUntil() > Date.now()) return;
    // na homepage je zakotvená karta pod newsletterem – okno tam už znovu nevyskakuje;
    // na ostatních stránkách se chová jako dřív (jednou za návštěvu)
    if (!demo && jeZakotveno() && pathname === '/') return;

    // Návštěva = sessionStorage karty. Reload ji záměrně začne znovu.
    const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
    const reload = nav?.type === 'reload';
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      // bez úložiště se okno ukáže na každé stránce s plným načtením
    }
    if (!demo && seen && !reload) return;

    const t = window.setTimeout(
      () => {
        if (shownRef.current) return;
        shownRef.current = true;
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // viz výše
        }
        lastFocus.current = document.activeElement as HTMLElement | null;
        setOpen(true);
        track('zobrazeno');
      },
      demo ? 400 : DELAY_MS,
    );
    return () => window.clearTimeout(t);
  }, [skipped]);

  const close = () => {
    setOpen(false);
    track('zavreno');
    zakotvit();
    lastFocus.current?.focus?.();
  };

  useEffect(() => {
    if (!open) return;
    // fokus na celé okno, ne na tlačítko – jinak kolem něj prohlížeč hned kreslí červený rámeček
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (skipped || !open) return null;

  return (
    <div
      className={classes.backdrop}
      onClick={e => {
        // Zavře klik nebo tap kamkoliv (křížek, karta i okolí); jen tlačítko Podpořím jde dál na platbu.
        if ((e.target as HTMLElement).closest('a')) return;
        close();
      }}
    >
      <SlunecniceKarta
        flower={flower}
        dark={dark}
        cardRef={dialogRef}
        onCta={() => {
          hideFor(HIDE_AFTER_CLICK_DAYS);
          track('kliknuto');
          setOpen(false);
          zakotvit();
        }}
      />
    </div>
  );
}

/* ---- karta: jedna pro vyskakovací okno i pro zakotvenou verzi pod newsletterem ---- */

type Flower = ReturnType<typeof buildFlower>;

export function SlunecniceKarta({
  flower,
  dark = false,
  kotva = false,
  cardRef,
  onCta,
}: {
  flower: Flower;
  dark?: boolean;
  /** zakotvená karta pod newsletterem: stejný obsah i rozložení, jen roztažené do čtverce (bez křížku, není to dialog) */
  kotva?: boolean;
  cardRef?: Ref<HTMLElement>;
  onCta?: () => void;
}) {
  const emptyLeft = ((flower.empty.x + HALF) / (2 * HALF)) * 100;
  const emptyTop = ((flower.empty.y + HALF) / (2 * HALF)) * 100;
  const titleId = kotva ? 'dt-support-title-kotva' : 'dt-support-title';
  const Tag = kotva ? 'aside' : 'section';
  const TitleTag = kotva ? 'p' : 'h2';

  return (
      <Tag
        className={`${classes.card} ${dark ? classes.dark : ''} ${kotva ? classes.kotva : ''}`}
        ref={cardRef as Ref<HTMLElement & HTMLDivElement>}
        {...(kotva
          ? { 'aria-label': 'Podpořte DataTimes' }
          : { role: 'dialog', tabIndex: -1, 'aria-modal': true, 'aria-labelledby': titleId })}
      >
        {kotva ? null : (
          <button type="button" className={classes.close} aria-label="Zavřít">
            <svg viewBox="0 0 14 14" width="14" height="14" className={classes.closeIcon} aria-hidden="true">
              <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
        )}

        <div className={classes.copy}>
          <p className={classes.kicker} aria-label="DataTimes.cz">
            <span className={classes.kickerCap}>D</span>ata<span className={classes.kickerCap}>T</span>imes.cz
          </p>
          <TitleTag id={titleId} className={classes.title}>
            <span className={classes.titleLine}>Za každým číslem je příběh</span>
            <span className={`${classes.titleLine} ${classes.titleAccent}`}>Pomozte nám ho vyprávět</span>
          </TitleTag>
          <p className={`${classes.text} ${classes.textPrvni}`}>
            {/* řádkování v okně podle Kateřiny (10. 12. 2026); v zakotvené kartě se zlomy schovají (.zlom).
                Za jednopísmennými předložkami a spojkami pevná mezera (U+00A0), ať nezůstanou na konci řádku. */}
            V DataTimes propojujeme data a souvislosti,{' '}
            <br className={classes.zlom} />
            aby bylo jasnější a srozumitelnější,{' '}
            <br className={classes.zlom} />
            co se kolem nás děje a co to znamená{' '}
            <br className={classes.zlom} />
            pro životy nás všech.
          </p>
          <p className={classes.text}>
            Vaše podpora nám dává čas ověřovat, hledat souvislosti a zpracovávat témata do hloubky.
          </p>
          <div className={classes.actions}>
            <a className={classes.cta} href={STRIPE_URL} target="_blank" rel="noopener noreferrer" onClick={onCta}>
              Podpořím DataTimes
            </a>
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
                  fill={dotColor(d.f, dark)}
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
              {/* Desktop: šipka klesá shora zleva k tečce, špička 34 px od jejího středu, aby ji nezasáhlo pulzování; posledních ~10 px čáry vede rovně na střed tečky a hrot je souměrný podle té rovné osy (±32°). */}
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
              {/* Úzký displej: popisek leží vlevo dole, šipka z něj stoupá k tečce. Konec čáry je rovný úsek mířící na střed tečky, hrot souměrný podle něj (±32°). */}
              <svg viewBox="-70 10 48 46" className={`${classes.arrow} ${classes.arrowNarrow}`}>
                <path
                  className={classes.arrowLine}
                  pathLength={1}
                  d="M-56 50 C -64 36, -44 30.5, -34.2 23.7 L -26 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  className={classes.arrowHead}
                  d="M-35.99 18.47 L-26 18 L-29.95 27.19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Zakotvená karta: popisek vlevo od tečky, šipka z něj dlouhým plochým obloukem nahoru a shora dopadá na tečku
                  (hrot souměrný, ±32°). Delší a méně ohnutá než dřív – místa je dost, nemá se „krčit“ (Kateřina 11. 12. 2026). */}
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
                Zde bude
                <br />
                další díl
              </span>
            </span>
          </div>
        </div>
      </Tag>
  );
}
