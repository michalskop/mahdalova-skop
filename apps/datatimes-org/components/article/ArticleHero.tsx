import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import styles from './ArticleHero.module.css';

// Article header, the look of datatimes.cz (ArticleHeroArt): large centred title and a row of
// chips (section filled, topics outlined). Authors, date and sharing stay in ArticleByline.

const SECTIONS: Record<string, string> = { analysis: 'Analysis', context: 'Context', explainer: 'Explainer', commentary: 'Commentary' };

interface Props {
  title: string;
  filter?: string | string[];
  tags?: string[];
}

export default function ArticleHero({ title, filter, tags = [] }: Props) {
  const section = ([] as string[]).concat(filter ?? []).map((f) => SECTIONS[f.toLowerCase()]).find(Boolean);
  return (
    <header className={styles.hero}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.chips}>
        {section ? <span className={`${styles.chip} ${styles.rubrika}`}>{section}</span> : null}
        {tags.slice(0, 6).map((tag) => (
          <Link key={tag} href={`/tag/${normalizeTag(tag)}`} className={styles.chip}>{tag}</Link>
        ))}
      </div>
    </header>
  );
}
