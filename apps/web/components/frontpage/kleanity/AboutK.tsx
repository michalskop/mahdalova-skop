import Link from 'next/link';
import s from './k.module.css';

// NÁHLED faceliftu „Kleanity“: blok O nás – portréty vedle textu (černobílé,
// pod myší se vybarví). Texty převzaté ze stránky /o-nas (AboutScrolly), nic nového.

export default function AboutK() {
  return (
    <section className={`${s.block} ${s.gray} ${s.about}`} style={{ ['--rubrika' as string]: 'var(--mantine-color-brand-6)' }}>
      <div className={s.aboutPhotos}>
        <Link href="/autor/katerina-mahdalova">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/authors/katerina-mahdalova-portret-v4.webp" alt="Portrét Kateřiny Mahdalové" loading="lazy" />
          <span className={s.photoName}>Kateřina Mahdalová</span>
        </Link>
        <Link href="/autor/michal-skop">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/authors/michal-skop-portret.webp" alt="Portrét Michala Škopa" loading="lazy" />
          <span className={s.photoName}>Michal Škop</span>
        </Link>
      </div>
      <div className={s.aboutText}>
        <div className={s.eyebrow}>O nás</div>
        <h2 className={s.title}>Kdo za webem stojí</h2>
        <span className={s.dash} aria-hidden="true" />
        <p>
          Vyprávíme příběhy, které tvoříme z&nbsp;dat, a&nbsp;hledáme kontext. Hodně nám záleží na tom, aby naše
          práce odrážela realitu co nejvěrněji.
        </p>
        <p>
          Hledáme a&nbsp;poctivě zachycujeme. Nepřibarvujeme. Nepracujeme pro zájmové skupiny. A&nbsp;rozhodně se
          nebojíme.
        </p>
        <div className={s.leadBtns}>
          <Link href="/o-nas" className={s.pill}>Více o nás</Link>
        </div>
      </div>
    </section>
  );
}
