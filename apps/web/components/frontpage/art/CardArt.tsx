import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import styles from './art.module.css';

// NÁHLED facelift podle ČT Art (12/2026): karta bez rámečku a podkladu.
// Obrázek 5:4 (cover se neořízne), pod ním řádek údajů ve stylu ČT Art:
// [téma] Rubrika | autor | datum | ⏱ N min, pak titulek (a u velké karty perex).

const RUBRIKY: Record<string, string> = {
  'analýza': 'Analýza',
  kontext: 'Kontext',
  explainer: 'Explainer',
  podcast: 'Podcast',
  'komentář': 'Komentář',
};

export function rubrikaOf(a: Pick<Article, 'filter'>): string | undefined {
  const f = ([] as string[]).concat(a.filter ?? []).map((x) => x.toLowerCase());
  return f.map((x) => RUBRIKY[x]).find(Boolean);
}

const formatCardDate = (d: string) => new Date(d).toLocaleDateString('cs-CZ');

/** Token palety "scale.index" → CSS proměnná Mantine; hex nechá být. */
function cssColor(spec?: string): string | undefined {
  if (!spec) return undefined;
  const m = /^([A-Za-z]+)\.(\d)$/.exec(spec.trim());
  return m ? `var(--mantine-color-${m[1]}-${m[2]})` : spec;
}

function Clock() {
  return (
    <svg className={styles.clock} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 4.5V8l2.3 1.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

interface Props {
  article: Article;
  size?: 'big' | 'small';
  /** Téma, které je už v nadpisu bloku (např. „volby“) – na kartě se přeskočí. */
  skipTag?: string;
}

export default function CardArt({ article: a, size = 'small', skipTag }: Props) {
  const href = a.href || `/clanek/${a.slug}`;
  const tema = a.tags?.find((t) => !skipTag || !t.toLowerCase().startsWith(skipTag.toLowerCase()));
  const rubrika = rubrikaOf(a);
  const contain = a.coverFit === 'contain';
  // u podcastu doba čtení nedává smysl (text je jen anotace dílu)
  if (rubrika === 'Podcast') a = { ...a, readingTime: undefined };
  const autor = a.author?.replace(/\s*,\s*/g, ' & ');

  return (
    <article className={`${styles.card} ${size === 'big' ? styles.big : styles.small}`}>
      <Link href={href} className={styles.img} tabIndex={-1} aria-hidden="true"
        style={contain ? { background: cssColor(a.coverBg) ?? '#fff' } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.coverImage || '/placeholder-image.svg'} alt="" loading="lazy"
          style={{ objectFit: contain ? 'contain' : 'cover' }} />
      </Link>

      <div className={styles.meta}>
        {tema ? (
          <Link href={`/tag/${normalizeTag(tema)}`} className={styles.chip}>{tema}</Link>
        ) : null}
        {size === 'big' ? (
          <span className={styles.metaLine}>
            {rubrika ? <span className={styles.rub}>{rubrika}</span> : null}
            {autor ? <span>{autor}</span> : null}
            <span>{formatCardDate(a.date)}</span>
            {a.readingTime ? <span className={styles.time}><Clock />{a.readingTime}&nbsp;min</span> : null}
          </span>
        ) : null}
      </div>

      <h3 className={styles.title}>
        <Link href={href}>{fixCzechTypography(a.title)}</Link>
      </h3>

      {size === 'big' && a.excerpt ? <p className={styles.excerpt}>{fixCzechTypography(a.excerpt)}</p> : null}

      {size === 'small' ? (
        <div className={styles.metaSmall}>
          {rubrika ? <span className={styles.rub}>{rubrika}</span> : null}
          <span>{formatCardDate(a.date)}</span>
          {a.readingTime ? <span className={styles.time}><Clock />{a.readingTime}&nbsp;min</span> : null}
        </div>
      ) : null}
    </article>
  );
}
