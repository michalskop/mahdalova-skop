'use client';

import { useState } from 'react';
import { VIDEA, videoObject } from '@/lib/videa';
import { serializeJsonLd } from '@/lib/schema';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import VideoNahled from './VideoNahled';
import styles from './video.module.css';

/** Video ve článku: <Video id="gaza-pred-a-po" />. Na výšku obtéká text vpravo (na mobilu samostatně), na šířku přes sloupec. */
export default function VideoClanek({ id }: { id: string }) {
  const [hraje, setHraje] = useState(false);
  const v = VIDEA.find((x) => x.id === id);
  if (!v) throw new Error(`<Video id="${id}" />: video není v lib/videa.ts`);
  return (
    <figure className={v.format === 'vyska' ? styles.vedle : styles.pres}>
      {hraje
        ? <video className={`${styles.vClanku} ${styles[v.format]}`} src={v.src} poster={v.poster} controls autoPlay muted playsInline />
        : <VideoNahled video={v} onClick={() => setHraje(true)} />}
      <figcaption className={styles.popisek}>
        {fixCzechTypography(v.title)}{v.source ? <span>{fixCzechTypography(v.source)}</span> : null}
      </figcaption>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(videoObject(v)) }} />
    </figure>
  );
}
