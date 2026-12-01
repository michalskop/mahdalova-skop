'use client';

import { useEffect, useState } from 'react';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { testimonials } from '@/data/testimonials';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import s from './k.module.css';

// NÁHLED faceliftu „Kleanity“: ohlasy jako tmavý pás s jednou velkou citací
// (inspirace „What Client Say“), šipky vlevo pod nadpisem, samo se posouvá po 9 s
// a po kliknutí na šipku se zastaví.

export default function QuotesK() {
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
    <section className={`${s.block} ${s.dark}`} style={{ ['--rubrika' as string]: 'var(--mantine-color-brand-4)' }}>
      <div className={s.quoteWrap}>
        <div>
          <h2 className={s.title}>Co o nás říkají</h2>
          <span className={s.dash} aria-hidden="true" />
          <div className={s.quoteNav}>
            <button type="button" className={s.quoteBtn} aria-label="Předchozí ohlas" onClick={() => go(-1)}><IconChevronLeft size={18} /></button>
            <button type="button" className={s.quoteBtn} aria-label="Další ohlas" onClick={() => go(1)}><IconChevronRight size={18} /></button>
          </div>
        </div>
        <figure style={{ margin: 0 }} aria-live="polite">
          <blockquote className={s.quoteText}>„{fixCzechTypography(t.text)}“</blockquote>
          <figcaption className={s.quoteWho}>
            <strong>{t.author}</strong>
            {t.position}{t.date ? ` · ${t.date}` : ''}
          </figcaption>
          <div className={s.quoteCount}>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</div>
        </figure>
      </div>
    </section>
  );
}
