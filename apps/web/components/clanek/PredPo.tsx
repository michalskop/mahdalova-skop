'use client';

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import styles from './predPo.module.css';

interface PredPoProps {
  /** Starší snímek (vlevo od čáry) a novější (vpravo). Musí být zarovnané a stejně velké. */
  pred: string;
  po: string;
  predAlt: string;
  poAlt: string;
  /** Datum staršího snímku – štítek vlevo nahoře. Datum novějšího je vpravo nahoře: `poDatum`, nebo přímo ve fotce. */
  predDatum: string;
  poDatum?: string;
  /** Rozměry snímku, např. "757/1049" – stránka při načítání neposkočí. */
  pomer: string;
  kicker?: string;
  title?: string;
  /** Popisky: 1. odstavec před, 2. odstavec po (na počítači vedle sebe), další pod nimi vpravo. */
  children?: ReactNode;
  slug?: string;
}

const omez = (n: number) => Math.min(100, Math.max(0, n));

/** Dva zarovnané snímky přes sebe, svislou čarou se odkrývá jeden nebo druhý. Ve článku `<PredPo … />`. */
export default function PredPo({ pred, po, predAlt, poAlt, predDatum, poDatum, pomer, kicker, title, children, slug = '' }: PredPoProps) {
  const [x, setX] = useState(50);
  const ram = useRef<HTMLDivElement>(null);
  const tah = useRef<{ x: number; y: number; aktivni: boolean } | null>(null);

  const url = (s: string) => (s.startsWith('http') ? s : `/clanek/_articles/${slug}/images/${s.replace('images/', '')}`);
  const [w, h] = pomer.split('/').map(Number);

  const posun = (clientX: number) => {
    const r = ram.current!.getBoundingClientRect();
    setX(omez(((clientX - r.left) / r.width) * 100));
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const mys = e.pointerType === 'mouse';
    tah.current = { x: e.clientX, y: e.clientY, aktivni: mys };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (mys) posun(e.clientX);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const t = tah.current;
    if (!t) return;
    // prst: svislý pohyb patří scrollování stránky, čára reaguje až na vodorovný
    if (!t.aktivni) {
      const dx = Math.abs(e.clientX - t.x);
      if (dx < 4 || dx < Math.abs(e.clientY - t.y)) return;
      t.aktivni = true;
    }
    posun(e.clientX);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const t = tah.current;
    tah.current = null;
    // ťuknutí prstem přesune čáru na dané místo
    if (t && !t.aktivni && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 8) posun(e.clientX);
  };
  const key = (e: KeyboardEvent) => {
    const krok: Record<string, number> = { ArrowLeft: x - 5, ArrowDown: x - 5, ArrowRight: x + 5, ArrowUp: x + 5, Home: 0, End: 100 };
    if (!(e.key in krok)) return;
    e.preventDefault();
    setX(omez(krok[e.key]));
  };

  return (
    <section className={styles.misto}>
      {kicker ? <p className={styles.kicker}>{kicker}</p> : null}
      {title ? <h3 className={styles.title}>{fixCzechTypography(title)}</h3> : null}
      <div ref={ram} className={styles.ram} style={{ aspectRatio: `${w} / ${h}`, ['--pomer' as string]: w / h, ['--x' as string]: `${x}%` }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { tah.current = null; }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url(po)} alt={poAlt} width={w} height={h} loading="lazy" draggable={false} />
        {poDatum ? <span className={`${styles.datum} ${styles.vpravo}`}>{poDatum}</span> : null}
        <div className={styles.pred}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url(pred)} alt={predAlt} width={w} height={h} loading="lazy" draggable={false} />
          <span className={styles.datum}>{predDatum}</span>
        </div>
        <div className={styles.cara} role="slider" tabIndex={0} onKeyDown={key}
          aria-label={`Porovnat snímky před a po${title ? `: ${title}` : ''}`}
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x)}
          aria-valuetext={`${Math.round(x)} % snímku před`}>
          <svg viewBox="0 0 44 44" aria-hidden="true"><path d="M17 14l-8 8 8 8M27 14l8 8-8 8" /></svg>
        </div>
      </div>
      {children ? <div className={styles.popisky}>{children}</div> : null}
    </section>
  );
}
