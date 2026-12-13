import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import styles from './ArticleHeroK.module.css';

// NÁHLED faceliftu „Kleanity“ (12/2026): úvod článku přes celou šíři jako vrstva
// přes obraz. Pozadí = cover článku silně rozostřený a ztlumený do tmava (jeho
// zapečený titulek tak nejde číst a neopakuje se), přes něj velký bílý titulek,
// pod ním řádek údajů a štítky témat.

interface Props {
  title: string;
  coverImage?: string | null;
  author?: string;
  date?: string;
  readingMinutes?: number;
  tags?: string[];
  maxTags?: number;
}

export default function ArticleHeroK({ title, coverImage, author, date, readingMinutes, tags = [], maxTags = 5 }: Props) {
  return (
    <header className={styles.hero}>
      {coverImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.bg} src={coverImage} alt="" aria-hidden="true" />
      ) : null}
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.inner}>
        <h1 className={styles.title}>{fixCzechTypography(title)}</h1>
        <div className={styles.meta}>
          {author ? <span>{author}</span> : null}
          {date ? <span>{new Date(date).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' })}</span> : null}
          {readingMinutes ? <span>{readingMinutes}&nbsp;min čtení</span> : null}
        </div>
        {tags.length ? (
          <div className={styles.tags}>
            {tags.slice(0, maxTags).map((t) => (
              <Link key={t} href={`/tag/${normalizeTag(t)}`} className={styles.tag}>{t}</Link>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
