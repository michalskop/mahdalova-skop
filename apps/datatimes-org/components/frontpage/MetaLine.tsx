import Link from 'next/link';
import type { Article } from '@/components/common/getArticles';
import { normalizeAuthor, splitAuthors } from '@/utils/authorUtils';
import styles from './section/section.module.css';

// One line of details on every homepage card: authors (links) | date | reading time.
// The date shows only where the card is wide enough (container query in section.module.css).

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function MetaLine({ a, className }: { a: Pick<Article, 'author' | 'date' | 'readingTime'>; className?: string }) {
  const names = splitAuthors(a.author);
  return (
    <span className={`${styles.metaLine} ${className ?? ''}`}>
      {names.length ? (
        <span>
          {names.map((n, i) => (
            <span key={n}>
              <Link href={`/author/${normalizeAuthor(n)}`} className={styles.autor}>{n}</Link>
              {i < names.length - 1 ? ' & ' : ''}
            </span>
          ))}
        </span>
      ) : null}
      {a.date ? <span className={styles.datum}>{formatDate(a.date)}</span> : null}
      {a.readingTime ? (
        <span className={styles.time} data-cas="">
          <svg className={styles.clock} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 4.5V8l2.3 1.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          {a.readingTime}&nbsp;min
        </span>
      ) : null}
    </span>
  );
}
