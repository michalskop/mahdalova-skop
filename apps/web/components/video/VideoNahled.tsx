'use client';

import { useRef, type MouseEventHandler, type PointerEvent } from 'react';
import { delka, type VideoPolozka } from '@/lib/videa';
import styles from './video.module.css';

/** Obrázek videa s tlačítkem. Po najetí myší hraje tichá smyčka; samotné video se stáhne až po kliknutí. */
export default function VideoNahled({ video: v, onClick }: { video: VideoPolozka; onClick: MouseEventHandler<HTMLButtonElement> }) {
  const smycka = useRef<HTMLVideoElement>(null);

  const start = (e: PointerEvent) => {
    const el = smycka.current;
    if (!el || !v.preview || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!el.src) el.src = v.preview;
    el.muted = true; // React atribut muted do HTML nevypíše
    el.play().then(() => { el.dataset.hraje = ''; }).catch(() => {});
  };
  const stop = () => {
    const el = smycka.current;
    if (!el) return;
    el.pause();
    delete el.dataset.hraje;
  };

  return (
    <button type="button" className={`${styles.nahled} ${styles[v.format]}`} onClick={(e) => { stop(); onClick(e); }}
      onPointerEnter={start} onPointerLeave={stop} aria-label={`Přehrát video: ${v.title} (${delka(v.seconds)})`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={v.poster} alt="" loading="lazy" />
      <video ref={smycka} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      <span className={styles.play}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z" /></svg>
        {delka(v.seconds)}
      </span>
    </button>
  );
}
