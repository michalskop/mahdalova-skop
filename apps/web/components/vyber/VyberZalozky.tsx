'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import type { Article } from '@repo/ui/lib/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import CardArt from '@/components/frontpage/art/CardArt';
import art from '@/components/frontpage/art/art.module.css';
import styles from '@/components/frontpage/art/rubrika.module.css';
import { ZALOZKY, type ZalozkaKey } from './zalozky';

export type VyberArticle = Article & { zalozky: ZalozkaKey[] };

const KARET = 12;
const RADKU = 24;

const datum = (d: string) => (d ? new Date(d).toLocaleDateString('cs-CZ') : '');
/** Štítky kapitol jsou v článcích psané různě („bydlení“, „Daně“). */
const velke = (t = '') => t.charAt(0).toUpperCase() + t.slice(1);

/** Stránka „Další články“: záložky podle rubrik a speciálů. Po načtení je vždy otevřená první. */
export default function VyberZalozky({ articles }: { articles: VyberArticle[] }) {
  const [key, setKey] = useState<ZalozkaKey>(ZALOZKY[0].key);
  const [davek, setDavek] = useState(1);
  const tabsRef = useRef<HTMLDivElement>(null);

  const z = ZALOZKY.find((x) => x.key === key) ?? ZALOZKY[0];
  const all = articles.filter((a) => a.zalozky.includes(z.key));
  const shown = all.slice(0, davek * (z.seznam ? RADKU : KARET));

  const otevrit = (k: ZalozkaKey) => {
    setKey(k);
    setDavek(1);
    const box = tabsRef.current;
    const tab = box?.querySelector<HTMLElement>(`[data-key="${k}"]`);
    // na mobilu dojede vybraná záložka doprostřed řady (stránka se svisle neposune)
    if (box && tab) box.scrollTo({ left: tab.offsetLeft - box.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  };

  const onKey = (e: KeyboardEvent) => {
    const i = ZALOZKY.findIndex((x) => x.key === z.key);
    const n = ZALOZKY.length;
    const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    otevrit(ZALOZKY[to].key);
    tabsRef.current?.querySelector<HTMLElement>(`[data-key="${ZALOZKY[to].key}"]`)?.focus({ preventScroll: true });
  };

  return (
    <section className={art.section} style={{ ['--rubrika' as string]: z.barva }}>
      <div ref={tabsRef} className={styles.tabs} role="tablist" aria-label="Rubriky a speciály" onKeyDown={onKey}>
        {ZALOZKY.map((x) => (
          <button key={x.key} type="button" role="tab" id={`zalozka-${x.key}`} data-key={x.key} className={styles.tab}
            aria-selected={x.key === z.key} aria-controls="vypis" tabIndex={x.key === z.key ? 0 : -1}
            onClick={() => otevrit(x.key)}>
            {x.nazev}
          </button>
        ))}
      </div>

      <div id="vypis" role="tabpanel" aria-labelledby={`zalozka-${z.key}`}>
        {z.special ? (
          <div className={styles.special}>
            <p>{fixCzechTypography(z.special.text)}</p>
            <Link href={z.special.href} className={styles.specialLink}>{z.special.tlacitko ?? 'Otevřít celý speciál'}</Link>
          </div>
        ) : null}

        {z.seznam ? (
          <ul className={styles.list}>
            {shown.map((a) => (
              <li key={a.slug} className={styles.row}>
                <span className={styles.rowDate}>{datum(a.date)}</span>
                <span className={styles.rowChapter}>{velke(a.tags[0])}</span>
                <Link href={a.href || `/clanek/${a.slug}`}>{fixCzechTypography(a.title)}</Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.grid}>
            {shown.map((a) => <CardArt key={a.slug} article={a} size="mid" skipTag={z.skipTag} titleAs="h2" />)}
          </div>
        )}

        {shown.length < all.length ? (
          <div className={styles.moreRow}>
            <button type="button" className={styles.more} onClick={() => setDavek((d) => d + 1)}>Načíst další</button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
