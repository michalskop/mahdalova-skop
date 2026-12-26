'use client';

import { useEffect, useRef } from 'react';

// Headlines that do not fit the "More articles" column are clipped by CSS (.sideList in
// TopStories.module.css). This only makes the clipped ones inert, so keyboard and screen-reader
// users do not land on links nobody can see. It never changes the layout.
export default function InertClipped() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const list = ref.current?.parentElement;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('inert', !e.isIntersecting)),
      { root: list, threshold: 0.5 },
    );
    list.querySelectorAll('[data-headline]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
