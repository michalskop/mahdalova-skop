import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import styles from './ArticleHeroArt.module.css';

// English twin of apps/web/components/clanek/ArticleHeroArt.tsx – keep both in step.
// Article header over a wider column: large centred headline, chips below
// (section filled, topics outlined). Authors, date, reading time and sharing
// stay in ArticleByline below the header.

/** Frontmatter `filter` → section of the site the article is listed in. */
const SECTIONS: Record<string, { label: string; href: string }> = {
  work: { label: 'Elections', href: '/elections' },
  blog: { label: 'Context', href: '/context' },
};

// Tags are written in lower case in the frontmatter; CSS capitalises them,
// abbreviations need upper case.
const ABBREVIATIONS = new Set(['afd', 'ano', 'cdu', 'eu', 'nato', 'spd', 'un', 'usa']);
const tagLabel = (tag: string) => (ABBREVIATIONS.has(tag.toLowerCase()) ? tag.toUpperCase() : tag);

interface Props {
  title: string;
  filter?: string | string[];
  tags?: string[];
  maxTags?: number;
}

export default function ArticleHeroArt({ title, filter, tags = [], maxTags = 6 }: Props) {
  const filters = (Array.isArray(filter) ? filter : filter ? [filter] : []).map((f) => f.trim().toLowerCase());
  const section = filters.map((f) => SECTIONS[f]).find(Boolean);
  // The section name is not repeated as a topic ("Elections" + "elections").
  const topics = tags.filter((t) => t.toLowerCase() !== section?.label.toLowerCase()).slice(0, maxTags);

  return (
    <header className={styles.hero}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.chips}>
        {section ? (
          <Link href={section.href} className={`${styles.chip} ${styles.rubrika}`}>{section.label}</Link>
        ) : null}
        {topics.map((tag) => (
          <Link key={tag} href={`/tag/${normalizeTag(tag)}`} className={styles.chip}>
            {tagLabel(tag)}
          </Link>
        ))}
      </div>
    </header>
  );
}
