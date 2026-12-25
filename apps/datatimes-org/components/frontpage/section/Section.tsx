import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import MetaLine from '../MetaLine';
import CoverThumb from '../top/CoverThumb';
import styles from './section.module.css';

// Homepage section, the look of datatimes.cz (SectionArt): heading set into a line in the
// section colour, two large cards and a row of small ones below.

interface Props {
  title: string;
  href: string;
  articles: Article[];
  /** Mantine palette token ("brand.6"). */
  color: string;
  /** Topic already named in the heading; not repeated on the cards. */
  skipTag?: string;
}

function Card({ a, big, skipTag }: { a: Article; big?: boolean; skipTag?: string }) {
  const href = a.href ?? `/article/${a.slug}`;
  const topic = a.tags?.find((t) => !skipTag || !t.toLowerCase().includes(skipTag));
  return (
    <article className={`${styles.card} ${big ? styles.big : styles.small}`}>
      <Link href={href} className={styles.img} tabIndex={-1} aria-hidden="true">
        <CoverThumb src={a.coverImage ?? undefined} coverFit={a.coverFit ?? undefined} coverBg={a.coverBg ?? undefined} />
      </Link>
      <div className={styles.meta}>
        {topic ? <Link href={`/tag/${normalizeTag(topic)}`} className={styles.chip}>{topic}</Link> : null}
        {big ? <MetaLine a={a} /> : null}
      </div>
      <h3 className={styles.title}><Link href={href}>{a.title}</Link></h3>
      {big && a.excerpt ? <p className={styles.excerpt}>{a.excerpt}</p> : null}
    </article>
  );
}

export default function Section({ title, href, articles, color, skipTag }: Props) {
  if (!articles.length) return null;
  // Few articles never leave holes in the grid: the small row has as many columns as cards
  // (3 or 4); with fewer than three left over it is not shown.
  const rest = articles.slice(2, 6);
  const small = rest.length >= 3 ? rest : [];
  const [scale, shade] = color.split('.');
  return (
    <section className={styles.section} style={{ ['--rubrika' as string]: `var(--mantine-color-${scale}-${shade})` }}>
      <header className={`${styles.head} ${styles.headStred}`}>
        <h2 className={`${styles.heading} ${styles.verzalky}`}><Link href={href}>{title}</Link></h2>
      </header>
      <div className={styles.rowBig}>
        {articles.slice(0, 2).map((a) => <Card key={a.slug} a={a} big skipTag={skipTag} />)}
      </div>
      {small.length ? (
        <div className={`${styles.rowSmall} ${small.length === 3 ? styles.rowThree : ''}`}>
          {small.map((a) => <Card key={a.slug} a={a} skipTag={skipTag} />)}
        </div>
      ) : null}
    </section>
  );
}
