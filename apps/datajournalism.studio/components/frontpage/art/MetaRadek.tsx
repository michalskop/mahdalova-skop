import Link from 'next/link';
import type { Article } from '@/components/common/getArticles';
import { normalizeAuthor, splitAuthors } from '@/utils/authorUtils';
import styles from './art.module.css';

// Jednotný řádek údajů pod titulkem na všech kartách homepage (Kateřina 10. 12. 2026,
// vzor: karty Voleb): autor/ka/autoři (odkazy na jejich stránku) | datum | ⏱ N min.
// Datum se ukáže jen tam, kde je na kartě dost místa (container query „karta“ v art.module.css):
// hlavní a velké karty ano, malé karty vedle hlavní nebo ve čtveřici ne.

const formatDatum = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export function Clock() {
  return (
    <svg className={styles.clock} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 4.5V8l2.3 1.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function MetaRadek({ a, className }: { a: Pick<Article, 'author' | 'date' | 'readingTime'>; className?: string }) {
  const jmena = splitAuthors(a.author);
  return (
    <span className={`${styles.metaLine} ${className ?? ''}`}>
      {jmena.length ? (
        <span>
          {jmena.map((j, i) => (
            <span key={j}>
              <Link href={`/author/${normalizeAuthor(j)}`} className={styles.autor}>{j}</Link>
              {i < jmena.length - 1 ? ' & ' : ''}
            </span>
          ))}
        </span>
      ) : null}
      {a.date ? <span className={styles.datum}>{formatDatum(a.date)}</span> : null}
      {a.readingTime ? <span className={styles.time} data-cas=""><Clock />{a.readingTime}&nbsp;min</span> : null}
    </span>
  );
}
