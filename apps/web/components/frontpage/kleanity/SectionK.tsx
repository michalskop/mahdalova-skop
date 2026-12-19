import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import s from './k.module.css';

// NÁHLED faceliftu „Kleanity“: blok rubriky. Nadpis vlevo s krátkou čárkou v barvě
// rubriky, vpravo jedna věta; pod tím mřížka karet (na šedém bloku bílé karty
// v rámečku se stínem, na bílém tenká linka), dole tlačítko-pilulka.

export function cssColor(spec: string): string {
  const m = /^([A-Za-z]+)\.(\d)$/.exec(spec.trim());
  return m ? `var(--mantine-color-${m[1]}-${m[2]})` : spec;
}

const datum = (d: string) => new Date(d).toLocaleDateString('cs-CZ');

export function CardK({ a, skipTag, podcast }: { a: Article; skipTag?: string; podcast?: boolean }) {
  const href = a.href || `/clanek/${a.slug}`;
  const tema = a.tags?.find((t) => !skipTag || !t.toLowerCase().startsWith(skipTag.toLowerCase()));
  const contain = a.coverFit === 'contain';
  return (
    <article className={s.card}>
      <Link href={href} className={s.cardImg} tabIndex={-1} aria-hidden="true"
        style={contain && a.coverBg ? { background: cssColor(a.coverBg) } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.coverImage || '/placeholder-image.svg'} alt="" loading="lazy"
          style={contain ? { objectFit: 'contain' } : undefined} />
      </Link>
      <div className={s.cardBody}>
        {tema ? <Link href={`/tag/${normalizeTag(tema)}`} className={s.chip}>{tema}</Link> : null}
        <h3 className={s.cardTitle}><Link href={href}>{fixCzechTypography(a.title)}</Link></h3>
        {a.excerpt ? <p className={s.cardExcerpt}>{fixCzechTypography(a.excerpt)}</p> : null}
        <div className={s.cardMeta}>
          <span>{datum(a.date)}</span>
          {a.author ? <span>{a.author}</span> : null}
          {!podcast && a.readingTime ? <span>{a.readingTime}&nbsp;min čtení</span> : null}
        </div>
      </div>
    </article>
  );
}

interface Props {
  title: string;
  desc?: string;
  href: string;
  color: string;
  bg: 'white' | 'gray';
  articles: Article[];
  count?: number;
  moreLabel?: string;
  skipTag?: string;
  podcast?: boolean;
}

export default function SectionK({ title, desc, href, color, bg, articles, count = 6, moreLabel = 'Další články', skipTag, podcast }: Props) {
  if (!articles.length) return null;
  return (
    <section className={`${s.block} ${s[bg]}`} style={{ ['--rubrika' as string]: cssColor(color) }}>
      <header className={s.head}>
        <div>
          <h2 className={s.title}><Link href={href}>{title}</Link></h2>
          <span className={s.dash} aria-hidden="true" />
        </div>
        {desc ? <p className={s.desc}>{fixCzechTypography(desc)}</p> : null}
      </header>
      <div className={s.grid}>
        {articles.slice(0, count).map((a) => <CardK key={a.slug} a={a} skipTag={skipTag} podcast={podcast} />)}
      </div>
      <div className={s.btnRow}>
        <Link href={href} className={s.pill}>{moreLabel}</Link>
      </div>
    </section>
  );
}
