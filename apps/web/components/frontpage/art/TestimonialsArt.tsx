'use client';

import { useEffect, useRef, useState } from 'react';
import type { EmblaCarouselType } from 'embla-carousel';
import { Carousel } from '@mantine/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { testimonials } from '@/data/testimonials';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import art from './art.module.css';
import ny from '../newyorker/ny.module.css';
import styles from './testimonials.module.css';

import '@mantine/carousel/styles.css';

// NÁHLED faceliftu (12/2026): ohlasy ve stylu ostatních bloků homepage.
// Místo jedné obří karty přes celou šířku (mobil) vždy aspoň dvě karty vedle
// sebe: mobil 2, tablet 3, desktop 4. Výška karet podle textu (citace mají
// max. ~200 znaků), ne pevných 300 px; jméno a funkce v patičce téže karty.

export default function TestimonialsArt({ stred }: { stred?: boolean }) {
  const autoplay = useRef(Autoplay({ delay: 8000, stopOnInteraction: true }));
  // stred (facelift 'datatimes'): vlastní šipky a tečky jako u Speciálů místo ovládání Mantine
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
      {stred ? (
        // jako Speciály: nadpis verzálkami uprostřed linky (po najetí převrácený), šipky vpravo vedle linky
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
          <header className={`${art.head} ${art.headStred}`} style={{ flex: 1, margin: 0 }}>
            <h2 className={`${art.heading} ${art.verzalky}`}>
              <a href="/o-nas"><span className={art.mark} aria-hidden="true" />Co o nás říkají</a>
            </h2>
          </header>
          <div className={art.arrows} style={{ paddingTop: 0 }}>
            <button type="button" className={ny.quoteBtn} aria-label="Předchozí ohlas" onClick={() => embla?.scrollPrev()}>
              <IconChevronLeft size={16} />
            </button>
            <button type="button" className={ny.quoteBtn} aria-label="Další ohlas" onClick={() => embla?.scrollNext()}>
              <IconChevronRight size={16} />
            </button>
          </div>
        </div>
      ) : (
      <header className={art.head}>
        <h2 className={art.heading}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, color: 'var(--mantine-color-brandNavy-9)' }}>
            <span className={art.mark} aria-hidden="true" />
            Co o nás říkají
          </span>
        </h2>
      </header>
      )}

      <Carousel
        loop
        align="start"
        slideSize={{ base: '50%', sm: '33.3333%', md: '25%' }}
        slideGap={{ base: 'sm', sm: 'md' }}
        plugins={[autoplay.current]}
        withControls={!stred}
        getEmblaApi={setEmbla}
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
      {stred ? (
        // tečky jako u Speciálů: jedna na každý ohlas, aktivní sytá
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 16 }}>
          {testimonials.map((t, i) => (
            <button key={t.id} type="button" aria-label={`Ohlas ${i + 1}`} onClick={() => embla?.scrollTo(i)}
              style={{ width: 8, height: 8, padding: 0, border: 0, borderRadius: '50%', cursor: 'pointer',
                background: 'var(--mantine-color-brandNavy-9)', opacity: i === aktivni ? 1 : 0.3, transition: 'opacity 0.35s ease' }} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
