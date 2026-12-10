'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  STRIPE_URL, ZAKOTVENO_EVENT, buildFlower, dotColor, jeZakotveno,
} from '@/components/common/SupportPopup';
import s from './vox.module.css';

// NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): zakotvená „Slunečnice“.
// Podpůrné okno (SupportPopup) se po zavření nebo po kliknutí na Podpořím
// usadí sem pod newsletter jako malá žlutá karta a už samo nevyskakuje –
// dokud nezměníme KAMPAN_PODPORY v SupportPopup.tsx.
// `?kampan=demo` ukáže kartu hned (pro náhled).

export default function KampanPodpora() {
  const [videt, setVidet] = useState(false);
  const kvet = useMemo(() => buildFlower(false), []);

  useEffect(() => {
    const demo = new URLSearchParams(window.location.search).get('kampan') === 'demo';
    if (demo || jeZakotveno()) setVidet(true);
    const on = () => setVidet(true);
    window.addEventListener(ZAKOTVENO_EVENT, on);
    return () => window.removeEventListener(ZAKOTVENO_EVENT, on);
  }, []);

  if (!videt) return null;
  return (
    <aside className={s.kp} aria-label="Podpořte DataTimes">
      {/* slunečnice vykukuje z pravého horního rohu, poslední tečka prázdná */}
      <svg className={s.kpKvet} viewBox="-108 -108 216 216" aria-hidden="true">
        {kvet.dots.map((d) => (
          <circle key={d.i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.size.toFixed(1)} fill={dotColor(d.f, false)} />
        ))}
        <circle className={s.kpPrazdna} cx={kvet.empty.x.toFixed(1)} cy={kvet.empty.y.toFixed(1)} r={kvet.empty.size} fill="none" strokeWidth="2" />
      </svg>
      <p className={s.kpZnacka}><span>D</span>ata<span>T</span>imes.cz</p>
      <p className={s.kpTitulek}>
        Za každým číslem je příběh. <span className={s.kpAkcent}>Pomozte nám ho vyprávět</span>
      </p>
      <a href={STRIPE_URL} target="_blank" rel="noopener noreferrer" className={s.kpCta}>Podpořím DataTimes</a>
    </aside>
  );
}
