import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import styles from './art.module.css';
import MetaRadek from './MetaRadek';
import CoverNahled from '@/components/frontpage/voxpot/CoverNahled';

// NÁHLED facelift podle ČT Art (12/2026): karta bez rámečku a podkladu.
// Obrázek 5:4 (cover se neořízne), pod ním řádek údajů ve stylu ČT Art:
// [téma] autor | datum | ⏱ N min (MetaRadek, jednotný na celé homepage; rubrika se nepíše: je v nadpisu bloku i na coveru),
// pak titulek (a u velké karty perex).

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

/** Token palety "scale.index" → CSS proměnná Mantine; hex nechá být. */
function cssColor(spec?: string): string | undefined {
  if (!spec) return undefined;
  const m = /^([A-Za-z]+)\.(\d)$/.exec(spec.trim());
  return m ? `var(--mantine-color-${m[1]}-${m[2]})` : spec;
}

interface Props {
  article: Article;
  /** 'mid' = výpisy rubrik: jako velká, menší titulek; starší covery mimo 5:4 se ukážou celé. */
  size?: 'big' | 'mid' | 'small';
  /** Téma, které je už v nadpisu bloku (např. „volby“) – na kartě se přeskočí. */
  skipTag?: string;
  /** Úroveň nadpisu karty podle osnovy stránky. */
  titleAs?: 'h2' | 'h3';
}

export default function CardArt({ article: a, size = 'small', skipTag, titleAs: Title = 'h3' }: Props) {
  const href = a.href || `/clanek/${a.slug}`;
  const tema = a.tags?.find((t) => !skipTag || !t.toLowerCase().startsWith(skipTag.toLowerCase()));
  const rubrika = rubrikaOf(a);
  const contain = a.coverFit === 'contain';
  // u podcastu doba čtení nedává smysl (text je jen anotace dílu)
  if (rubrika === 'Podcast') a = { ...a, readingTime: undefined };

  return (
    <article className={`${styles.card} ${styles[size]}`}>
      {size === 'mid' ? (
        <Link href={href} className={styles.imgLink} tabIndex={-1} aria-hidden="true">
          <CoverNahled className={styles.img} src={a.coverImage ?? undefined} coverFit={a.coverFit} coverBg={a.coverBg} />
        </Link>
      ) : (
      <Link href={href} className={styles.img} tabIndex={-1} aria-hidden="true"
        style={contain ? { background: cssColor(a.coverBg) ?? '#fff' } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.coverImage || '/placeholder-image.svg'} alt="" loading="lazy"
          style={{ objectFit: contain ? 'contain' : 'cover' }} />
      </Link>
      )}

      <div className={styles.meta}>
        {tema ? (
          <Link href={`/tag/${normalizeTag(tema)}`} className={styles.chip}>{tema}</Link>
        ) : null}
        {size !== 'small' ? <MetaRadek a={a} /> : null}
      </div>

      <Title className={styles.title}>
        <Link href={href}>{fixCzechTypography(a.title)}</Link>
      </Title>

      {size !== 'small' && a.excerpt ? <p className={styles.excerpt}>{fixCzechTypography(a.excerpt)}</p> : null}

      {/* malé karty (čtveřice pod velkými): jen štítek a titulek, bez autora, data a doby čtení (Kateřina 10. 12. 2026) */}
    </article>
  );
}
