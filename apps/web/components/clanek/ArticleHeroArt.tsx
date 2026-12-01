import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import styles from './ArticleHeroArt.module.css';

// NÁHLED (facelift podle ČT Art, 12/2026): hlavička článku přes širší sloupec –
// velký vycentrovaný titulek, pod ním řádek štítků (rubrika plná, témata obrysem).
// Autoři, datum, doba čtení a sdílení zůstávají v ArticleByline pod hlavičkou.

const RUBRIKY: Record<string, { label: string; href?: string }> = {
  'analýza': { label: 'Analýza', href: '/analyzy' },
  kontext: { label: 'Kontext', href: '/kontext' },
  'výběr': { label: 'Výběr', href: '/vyber' },
  volby: { label: 'Volby' },
  'komentář': { label: 'Komentář' },
  explainer: { label: 'Explainer' },
  podcast: { label: 'Podcast', href: '/podcasty' },
};

interface Props {
  title: string;
  filter?: string | string[];
  tags?: string[];
  maxTags?: number;
}

export default function ArticleHeroArt({ title, filter, tags = [], maxTags = 6 }: Props) {
  const filters = (Array.isArray(filter) ? filter : filter ? [filter] : []).map((f) => f.toLowerCase());
  const rubrika = filters.map((f) => RUBRIKY[f]).find(Boolean);

  return (
    <header className={styles.hero}>
      <h1 className={styles.title}>{fixCzechTypography(title)}</h1>
      <div className={styles.chips}>
        {rubrika ? (
          rubrika.href ? (
            <Link href={rubrika.href} className={`${styles.chip} ${styles.rubrika}`}>{rubrika.label}</Link>
          ) : (
            <span className={`${styles.chip} ${styles.rubrika}`}>{rubrika.label}</span>
          )
        ) : null}
        {tags.slice(0, maxTags).map((tag) => (
          <Link key={tag} href={`/tag/${normalizeTag(tag)}`} className={styles.chip}>
            {tag}
          </Link>
        ))}
      </div>
    </header>
  );
}
