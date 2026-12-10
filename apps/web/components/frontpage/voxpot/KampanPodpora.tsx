'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SlunecniceKarta, ZAKOTVENO_EVENT, buildFlower, jeZakotveno } from '@/components/common/SupportPopup';
import s from './vox.module.css';

// NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): zakotvená „Slunečnice“.
// Podpůrné okno (SupportPopup) se po zavření nebo po kliknutí na Podpořím
// usadí sem pod newsletter a na homepage už samo nevyskakuje – dokud nezměníme KAMPAN_PODPORY.
// Je to TÁŽ karta jako vyskakovací okno (SlunecniceKarta): stejný text, slunečnice, šipka
// i animace, jen popotažená do formátu 4 : 5 (styly .kotva v SupportPopup.module.css).
// Animace se spustí, až karta vjede do obrazu. `?kampan=demo` ukáže kartu hned (pro náhled).

export default function KampanPodpora() {
  const [videt, setVidet] = useState(false);
  const [vObraze, setVObraze] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const kvet = useMemo(() => buildFlower(false, -125), []);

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
    <div ref={ref} className={s.kp}>
      {vObraze ? <SlunecniceKarta flower={kvet} kotva /> : null}
    </div>
  );
}
