'use client';

import { useEffect, useRef, useState } from 'react';
import type { EmblaCarouselType } from 'embla-carousel';
import { Carousel } from '@mantine/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { testimonials } from '@/data/testimonials';
import art from './art.module.css';
import styles from './testimonials.module.css';

import '@mantine/carousel/styles.css';

// English twin of apps/web/components/frontpage/art/TestimonialsArt.tsx.
// Místo jedné obří karty přes celou šířku (mobil) vždy aspoň dvě karty vedle
// sebe: mobil 2, tablet 3, desktop 4. Výška karet podle textu (citace mají
// max. ~200 znaků), ne pevných 300 px; jméno a funkce v patičce téže karty.

export default function TestimonialsArt() {
  const autoplay = useRef(Autoplay({ delay: 8000, stopOnInteraction: true }));
  // own arrows and dots instead of the Mantine controls
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [aktivni, setAktivni] = useState(0);
  useEffect(() => {
    if (!embla) return;
    const on = () => setAktivni(embla.selectedScrollSnap());
    on();
    embla.on('select', on);
    embla.on('reInit', on);
    return () => { embla.off('select', on); embla.off('reInit', on); };
  }, [embla]);

  return (
    <section className={art.section} style={{ ['--rubrika' as string]: 'var(--mantine-color-brandDeepRed-5)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
        <header className={`${art.head} ${art.headStred}`} style={{ flex: 1, margin: 0 }}>
          <h2 className={`${art.heading} ${art.verzalky}`}>
            <a href="/about"><span className={art.mark} aria-hidden="true" />Testimonials</a>
          </h2>
        </header>
        <div className={art.arrows} style={{ paddingTop: 0 }}>
          <button type="button" className={styles.quoteBtn} aria-label="Previous testimonial" onClick={() => embla?.scrollPrev()}>
            <IconChevronLeft size={16} />
          </button>
          <button type="button" className={styles.quoteBtn} aria-label="Next testimonial" onClick={() => embla?.scrollNext()}>
            <IconChevronRight size={16} />
          </button>
        </div>
      </div>

      <Carousel
        loop
        align="start"
        slideSize={{ base: '50%', sm: '33.3333%', md: '25%' }}
        slideGap={{ base: 'sm', sm: 'md' }}
        plugins={[autoplay.current]}
        withControls={false}
        getEmblaApi={setEmbla}
        classNames={{ root: styles.root, container: styles.container }}
      >
        {testimonials.map((t) => (
          <Carousel.Slide key={t.id}>
            <figure className={styles.card}>
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              <blockquote className={styles.text}>{t.text}</blockquote>
              <figcaption className={styles.who}>
                <span className={styles.name}>{t.author}</span>
                {t.position ? <span className={styles.pos}>{t.position}</span> : null}
                {t.date ? <span className={styles.date}>{t.date}</span> : null}
              </figcaption>
            </figure>
          </Carousel.Slide>
        ))}
      </Carousel>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 16 }}>
        {testimonials.map((t, i) => (
          <button key={t.id} type="button" aria-label={`Testimonial ${i + 1}`} onClick={() => embla?.scrollTo(i)}
            style={{ width: 8, height: 8, padding: 0, border: 0, borderRadius: '50%', cursor: 'pointer',
              background: 'var(--mantine-color-brandNavy-9)', opacity: i === aktivni ? 1 : 0.3, transition: 'opacity 0.35s ease' }} />
        ))}
      </div>
    </section>
  );
}
