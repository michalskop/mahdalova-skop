'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SlunecniceKarta, buildFlower } from '@/components/common/SupportPopup';
import s from './vox.module.css';

// NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): zakotvená „Slunečnice“.
// Od 11. 12. 2026 natrvalo pod newsletterem (dřív až po zavření podpůrného okna):
// usadí sem pod newsletter a na homepage už samo nevyskakuje – dokud nezměníme KAMPAN_PODPORY.
// Je to TÁŽ karta jako vyskakovací okno (SlunecniceKarta): stejný text, slunečnice, šipka
// i animace, jen popotažená do formátu 4 : 5 (styly .kotva v SupportPopup.module.css).
// Animace se spustí, až karta vjede do obrazu. `?kampan=demo` ukáže kartu hned (pro náhled).

export default function KampanPodpora() {
  const [vObraze, setVObraze] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const kvet = useMemo(() => buildFlower(false, -125), []);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVObraze(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // the holder is in the static HTML too, so the headlines above it do not jump after load
  return (
    <div ref={ref} className={s.kp}>
      {vObraze ? <SlunecniceKarta flower={kvet} kotva /> : null}
    </div>
  );
}
