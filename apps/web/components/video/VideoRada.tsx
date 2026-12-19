'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { VideoPolozka } from '@/lib/videa';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import VideoNahled from './VideoNahled';
import styles from './video.module.css';

/** Karty videí (posuvná řada na homepage, mřížka na /videa) a přehrávač přes celou stránku. */
export default function VideoRada({ videa, mrizka = false }: { videa: VideoPolozka[]; mrizka?: boolean }) {
  const [v, setV] = useState<VideoPolozka | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!v) return;
    dialog.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, [v]);

  const zavri = () => dialog.current?.close();

  return (
    <>
      <div className={mrizka ? styles.mrizka : styles.rada}>
        {videa.map((x) => (
          <div key={x.id} className={`${styles.karta} ${x.format === 'sirka' ? styles.kartaSirka : ''}`}>
            <VideoNahled video={x} onClick={() => setV(x)} />
            <h3 className={styles.titulek}>{fixCzechTypography(x.title)}</h3>
          </div>
        ))}
      </div>

      <dialog ref={dialog} className={styles.dialog} aria-label={v?.title ?? 'Video'} onClose={() => setV(null)}
        onClick={(e) => { if (e.target === e.currentTarget) zavri(); }}>
        {v ? (
          <div className={`${styles.prehravac} ${v.format === 'sirka' ? styles.prehravacSirka : ''}`}>
            <video key={v.id} src={v.src} poster={v.poster} controls autoPlay muted playsInline />
            <div className={styles.popis}>
              <p className={styles.popisTitulek}>{fixCzechTypography(v.title)}</p>
              <p className={styles.popisText}>{fixCzechTypography(v.description)}</p>
              {v.source ? <p className={styles.zdroj}>{fixCzechTypography(v.source)}</p> : null}
              <Link href={v.href} className={styles.odkaz}>{v.linkLabel}</Link>
            </div>
            <button type="button" className={styles.zavrit} onClick={zavri}>Zavřít</button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
