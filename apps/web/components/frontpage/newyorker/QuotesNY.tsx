'use client';

import { useEffect, useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { testimonials } from '@/data/testimonials';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import s from './ny.module.css';
import { SectionHead } from './HomeNY';

// NÁHLED faceliftu „New Yorker“: ohlasy jako jedna citace uprostřed (patkové
// písmo, kurzíva), jméno malými verzálkami, šipky pod ní; samo se posouvá po 9 s.

export default function QuotesNY() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const n = testimonials.length;
  useEffect(() => {
    if (!auto || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 9000);
    return () => clearInterval(t);
  }, [auto, n]);
  const go = (d: number) => { setAuto(false); setI((x) => (x + d + n) % n); };
  const t = testimonials[i];
  return (
    <section className={s.section}>
      <SectionHead title="Co o nás říkají" href="/o-nas" />
      <figure className={s.quote} aria-live="polite" style={{ margin: '0 auto' }}>
        <blockquote className={s.quoteText}>„{fixCzechTypography(t.text)}“</blockquote>
        <figcaption className={s.by} style={{ marginTop: 16 }}>
          {t.author}
          <time>{t.position}</time>
        </figcaption>
      </figure>
      <div className={s.quoteNav}>
        <button type="button" className={s.quoteBtn} aria-label="Předchozí ohlas" onClick={() => go(-1)}><IconChevronLeft size={16} /></button>
        <button type="button" className={s.quoteBtn} aria-label="Další ohlas" onClick={() => go(1)}><IconChevronRight size={16} /></button>
      </div>
    </section>
  );
}
