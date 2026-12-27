import Link from 'next/link';
import type { Article } from '@/components/common/getArticles';
import CardArt from './CardArt';
import styles from './art.module.css';

// English twin of apps/web/components/frontpage/art/SectionArt.tsx – keep both in step.
// Nadpis rubriky NAHOŘE vlevo (s barevnou značkou rubriky – barva zůstává jako
// akcent, ne jako plný pás). Pod ním dvě velké karty a řada čtyř malých, dole
// uprostřed tlačítko do rubriky (jako „Další články“ na ČT Art, ale s názvem
// podle rubriky). Bloky odděluje jen tenká linka.

interface Props {
  title: string;
  href: string;
  articles: Article[];
  /** Barva značky rubriky (token palety "scale.index" nebo hex). */
  color: string;
  /** Kolik velkých karet nahoře (0–2). */
  big?: number;
  /** Kolik malých karet pod nimi. */
  small?: number;
  /** Jedna věta pod nadpisem: co v bloku čtenář najde. */
  subtitle?: string;
  /** Text tlačítka pod blokem (např. „Všechny analýzy“). */
  moreLabel?: string;
  /** Téma bloku – na kartách se jako štítek neopakuje. */
  skipTag?: string;
  /** Nadpis uprostřed, vsazený do linky (jako Speciály) – DataTimes 12/2026. */
  stred?: boolean;
}

function cssColor(spec: string): string {
  const m = /^([A-Za-z]+)\.(\d)$/.exec(spec.trim());
  return m ? `var(--mantine-color-${m[1]}-${m[2]})` : spec;
}

export default function SectionArt({ title, href, articles, color, big = 2, small = 4, skipTag, moreLabel = 'More articles', subtitle, stred }: Props) {
  if (!articles.length) return null;
  const bigOnes = articles.slice(0, big);
  const smallOnes = articles.slice(big, big + small);

  return (
    <section className={styles.section} style={{ ['--rubrika' as string]: cssColor(color) }}>
      <header className={stred ? `${styles.head} ${styles.headStred}` : styles.head}>
        <h2 className={stred ? `${styles.heading} ${styles.verzalky}` : styles.heading}>
          <Link href={href}>
            <span className={styles.mark} aria-hidden="true" />
            {title}
          </Link>
        </h2>
        {/* stred (facelift 'datatimes', Kateřina 10. 12. 2026): bez podnadpisu a bez tlačítka – do rubriky vede nadpis */}
        {subtitle && !stred ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </header>

      {bigOnes.length ? (
        <div className={styles.rowBig}>
          {bigOnes.map((a) => <CardArt key={a.slug} article={a} size="big" skipTag={skipTag} />)}
        </div>
      ) : null}

      {smallOnes.length ? (
        <div className={styles.rowSmall}>
          {smallOnes.map((a) => <CardArt key={a.slug} article={a} size="small" skipTag={skipTag} />)}
        </div>
      ) : null}

      {stred ? null : (
        <div className={styles.moreRow}>
          <Link href={href} className={styles.moreBtn}>{moreLabel}</Link>
        </div>
      )}
    </section>
  );
}
