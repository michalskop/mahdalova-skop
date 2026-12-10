'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  STRIPE_URL, ZAKOTVENO_EVENT, buildFlower, dotColor, jeZakotveno,
} from '@/components/common/SupportPopup';
import pc from '@/components/common/SupportPopup.module.css';
import s from './vox.module.css';

// NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): zakotvená „Slunečnice“.
// Podpůrné okno (SupportPopup) se po zavření nebo po kliknutí na Podpořím
// usadí sem pod newsletter jako žlutá karta a na homepage už samo nevyskakuje –
// dokud nezměníme KAMPAN_PODPORY v SupportPopup.tsx.
// Karta je zmenšená sestra okna: stejná slunečnice, stejné rozvinutí teček od středu,
// pulzující prázdná tečka a šipka „Zde bude další díl“. Animace se spustí, až karta
// vjede do obrazu. `?kampan=demo` ukáže kartu hned (pro náhled).

const HALF = 108; // jako v SupportPopup: viewBox ±108, vnější tečka na r = 100
const PRAZDNA_DEG = -125; // prázdná tečka vlevo nahoře na květu, popisek vlevo od ní

export default function KampanPodpora() {
  const [videt, setVidet] = useState(false);
  const [vObraze, setVObraze] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const kvet = useMemo(() => buildFlower(false, PRAZDNA_DEG), []);
  const pLeft = ((kvet.empty.x + HALF) / (2 * HALF)) * 100;
  const pTop = ((kvet.empty.y + HALF) / (2 * HALF)) * 100;

  useEffect(() => {
    const demo = new URLSearchParams(window.location.search).get('kampan') === 'demo';
    if (demo || jeZakotveno()) setVidet(true);
    const on = () => setVidet(true);
    window.addEventListener(ZAKOTVENO_EVENT, on);
    return () => window.removeEventListener(ZAKOTVENO_EVENT, on);
  }, []);

  useEffect(() => {
    if (!videt || !ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVObraze(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [videt]);

  if (!videt) return null;
  return (
    <aside ref={ref} className={`${s.kp} ${vObraze ? s.kpVObraze : ''}`} aria-label="Podpořte DataTimes">
      {vObraze ? (
        <div className={s.kpKvet} aria-hidden="true">
          <svg viewBox={`${-HALF} ${-HALF} ${2 * HALF} ${2 * HALF}`} className={s.kpSvg}>
            {kvet.dots.map((d) => (
              <circle key={d.i} className={pc.dot} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.size.toFixed(1)}
                fill={dotColor(d.f, false)} style={{ ['--i' as string]: d.i }} />
            ))}
            <circle className={`${pc.emptyRing} ${s.kpPrazdna}`} cx={kvet.empty.x.toFixed(1)} cy={kvet.empty.y.toFixed(1)}
              r={3.3} fill="none" strokeWidth="1.7" />
          </svg>
          {/* počátek = střed prázdné tečky; popisek vlevo, šipka z něj obloučkem nahoru a shora dopadá na tečku (hrot souměrný, ±32°) */}
          <span className={s.kpCallout} style={{ left: `${pLeft}%`, top: `${pTop}%` }}>
            <svg viewBox="-66 -34 58 48" className={s.kpSipka}>
              <path className={pc.arrowLine} pathLength={1} d="M-62 8 C -60 -22, -28 -28, -17 -17 L -11.3 -11.3"
                fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path className={pc.arrowHead} d="M-13.1 -19.1 L-11.3 -11.3 L-19.1 -13.1"
                fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={s.kpPopisek}>Zde bude<br />další díl</span>
          </span>
        </div>
      ) : null}
      <p className={s.kpZnacka}><span>D</span>ata<span>T</span>imes.cz</p>
      <p className={s.kpTitulek}>
        Za každým číslem je příběh <span className={s.kpAkcent}>Pomozte nám ho vyprávět</span>
      </p>
      <a href={STRIPE_URL} target="_blank" rel="noopener noreferrer" className={s.kpCta}>Podpořím DataTimes</a>
    </aside>
  );
}
