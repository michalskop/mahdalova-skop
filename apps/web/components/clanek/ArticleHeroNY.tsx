import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import styles from './ArticleHeroNY.module.css';

// NÁHLED faceliftu „New Yorker“ (12/2026): záhlaví článku na bílém papíře –
// nadtitulek (téma) malými verzálkami v karmínové, velký patkový titulek,
// perex kurzívou, autoři malými verzálkami a datum, pod tím tenká linka.

interface Props {
  title: string;
  excerpt?: string;
  author?: string;
  date?: string;
  readingMinutes?: number;
  tags?: string[];
}

export default function ArticleHeroNY({ title, excerpt, author, date, readingMinutes, tags = [] }: Props) {
  const tema = tags[0];
  return (
    <header className={styles.hero}>
      {tema ? <Link href={`/tag/${normalizeTag(tema)}`} className={styles.kicker}>{tema}</Link> : null}
      <h1 className={styles.title}>{fixCzechTypography(title)}</h1>
      {excerpt ? <p className={styles.dek}>{fixCzechTypography(excerpt)}</p> : null}
      <div className={styles.by}>
        {author ? <span>{author}</span> : null}
        {date ? <span className={styles.muted}>{new Date(date).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' })}</span> : null}
        {readingMinutes ? <span className={styles.muted}>{readingMinutes}&nbsp;min čtení</span> : null}
      </div>
      <div className={styles.rule} aria-hidden="true" />
    </header>
  );
}
