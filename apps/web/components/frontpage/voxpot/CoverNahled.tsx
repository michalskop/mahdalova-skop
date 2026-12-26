'use client';

import { useEffect, useRef, useState } from 'react';
import s from './vox.module.css';

// Náhled coveru 5:4 podle společného pravidla coverFit (jako ArticleCard):
// 'cover'/'contain' určí autor ve frontmatteru, jinak 'auto' – když by ořez
// do 5:4 ukrojil víc než 20 %, ukáže se obrázek celý a okolo pruh barvy
// coverBg, aby se neuřízl text ani motiv coveru.

// stejné pravidlo jako packages/ui/src/lib/coverFit.ts (balík ho neexportuje)
function fitFor(w: number, h: number): 'cover' | 'contain' {
  if (!w || !h) return 'cover';
  const r = w / h;
  const crop = r > 5 / 4 ? 1 - (5 / 4) / r : 1 - r / (5 / 4);
  return crop > 0.2 ? 'contain' : 'cover';
}

const cssColor = (spec?: string) => {
  if (!spec) return undefined;
  const m = /^([A-Za-z]+)\.(\d)$/.exec(spec.trim());
  return m ? `var(--mantine-color-${m[1]}-${m[2]})` : spec;
};

export default function CoverNahled({ src, coverFit, coverBg, className = s.img }: { src?: string; coverFit?: string; coverBg?: string; className?: string }) {
  const [auto, setAuto] = useState<'cover' | 'contain'>('cover');
  const ref = useRef<HTMLImageElement>(null);
  const fit = coverFit === 'cover' || coverFit === 'contain' ? coverFit : auto;
  useEffect(() => {
    const el = ref.current;
    if (el?.naturalWidth) setAuto(fitFor(el.naturalWidth, el.naturalHeight));
  }, [src]);
  return (
    <span className={className} style={fit === 'contain' ? { background: cssColor(coverBg) ?? 'var(--mantine-color-brandNavy-9)' } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} src={src || '/placeholder-image.svg'} alt="" loading="lazy" style={{ objectFit: fit }}
        onLoad={(e) => setAuto(fitFor(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight))} />
    </span>
  );
}
