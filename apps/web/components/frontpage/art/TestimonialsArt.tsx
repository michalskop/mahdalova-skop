'use client';

import { useRef } from 'react';
import { Carousel } from '@mantine/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { testimonials } from '@/data/testimonials';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import art from './art.module.css';
import styles from './testimonials.module.css';

import '@mantine/carousel/styles.css';

// NÁHLED faceliftu (12/2026): ohlasy ve stylu ostatních bloků homepage.
// Místo jedné obří karty přes celou šířku (mobil) vždy aspoň dvě karty vedle
// sebe: mobil 2, tablet 3, desktop 4. Výška karet podle textu (citace mají
// max. ~200 znaků), ne pevných 300 px; jméno a funkce v patičce téže karty.

export default function TestimonialsArt({ stred }: { stred?: boolean }) {
  const autoplay = useRef(Autoplay({ delay: 8000, stopOnInteraction: true }));

  return (
    <section className={art.section} style={{ ['--rubrika' as string]: 'var(--mantine-color-brandDeepRed-5)' }}>
      <header className={stred ? `${art.head} ${art.headStred}` : art.head}>
        <h2 className={stred ? `${art.heading} ${art.verzalky}` : art.heading}>
          <span style={stred ? undefined : { display: 'inline-flex', alignItems: 'center', gap: 12, color: 'var(--mantine-color-brandNavy-9)' }}>
            <span className={art.mark} aria-hidden="true" />
            Co o nás říkají
          </span>
        </h2>
      </header>

      <Carousel
        loop
        align="start"
        slideSize={{ base: '50%', sm: '33.3333%', md: '25%' }}
        slideGap={{ base: 'sm', sm: 'md' }}
        plugins={[autoplay.current]}
        classNames={{ root: styles.root, control: styles.control, controls: styles.controls, container: styles.container }}
        nextControlIcon={<IconChevronRight size={18} />}
        previousControlIcon={<IconChevronLeft size={18} />}
      >
        {testimonials.map((t) => (
          <Carousel.Slide key={t.id}>
            <figure className={styles.card}>
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              <blockquote className={styles.text}>{fixCzechTypography(t.text)}</blockquote>
              <figcaption className={styles.who}>
                <span className={styles.name}>{t.author}</span>
                {t.position ? <span className={styles.pos}>{fixCzechTypography(t.position)}</span> : null}
                {t.date ? <span className={styles.date}>{t.date}</span> : null}
              </figcaption>
            </figure>
          </Carousel.Slide>
        ))}
      </Carousel>
    </section>
  );
}
