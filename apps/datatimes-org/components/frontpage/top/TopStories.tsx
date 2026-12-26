import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import MetaLine from '../MetaLine';
import AlignLead from './AlignLead';
import CoverThumb from './CoverThumb';
import InertClipped from './InertClipped';
import SunflowerCard from './SunflowerCard';
import s from './TopStories.module.css';

// Top of the homepage, the look of datatimes.cz (TopVox): lead story, two cards beside it,
// a row of three, and a beige column with more headlines and the support card.

type Lead = Article & { leadText?: string };
const href = (a: Article) => a.href ?? `/article/${a.slug}`;

function Topic({ a }: { a: Article }) {
  const t = a.tags?.[0];
  return t ? <Link href={`/tag/${normalizeTag(t)}`} className={s.chip}>{t}</Link> : null;
}

function Card({ a, className, lead }: { a: Lead; className: string; lead?: boolean }) {
  const H = lead ? 'h2' : 'h3';
  const paragraphs = [a.excerpt ?? '', ...(lead && a.leadText ? a.leadText.split(/\n\n+/) : [])].filter(Boolean);
  return (
    <article className={className}>
      <Link href={href(a)} className={s.imgOdkaz} tabIndex={-1} aria-hidden="true">
        <CoverThumb src={a.coverImage ?? undefined} coverFit={a.coverFit ?? undefined} coverBg={a.coverBg ?? undefined} />
      </Link>
      <H className={s.title}><Link href={href(a)}>{a.title}</Link></H>
      <div className={s.metaPod}><Topic a={a} /><MetaLine a={a} /></div>
      {paragraphs.length ? (
        <p className={s.excerpt} data-lead-excerpt={lead ? '' : undefined}>
          {paragraphs.map((p, i) => (
            <span key={i}>{i ? <><br /><span className={s.odsazeni} /></> : null}{p}</span>
          ))}
        </p>
      ) : null}
    </article>
  );
}

interface Props {
  /** Lead, two beside it and, when there are at least six, the row of three. */
  articles: Lead[];
  /** More headlines for the beige column: CSS shows those that fit; without the row of three, three on desktop. */
  headlines: Article[];
}

export default function TopStories({ articles, headlines }: Props) {
  if (!articles.length) return null;
  const [lead, ...rest] = articles;
  const row = rest.slice(2, 5);
  return (
    <section className={s.block} aria-label="Latest stories">
      <div className={`${s.grid} ${row.length === 3 ? '' : s.noRow}`}>
        <Card a={lead} className={s.lead} lead />
        <AlignLead />
        <div className={s.mid} data-mid-col="">
          {rest.slice(0, 2).map((a) => <Card key={a.slug} a={a} className={s.item} />)}
        </div>
        {row.length === 3 ? (
          <div className={s.row}>{row.map((a) => <Card key={a.slug} a={a} className={s.item} />)}</div>
        ) : null}
        <aside className={s.side}>
          {headlines.length ? (
            <div className={s.sideBox}>
              <div className={s.sideHead}><Link href="/search" className={s.sideLabel}>More articles</Link></div>
              <div className={s.sideList}>
                {headlines.map((a) => (
                  <div key={a.slug} className={`${s.sideItem} ${s.item}`} data-headline="">
                    <h3 className={s.title}><Link href={href(a)}>{a.title}</Link></h3>
                    <div className={s.sideRadek}><Topic a={a} /><MetaLine a={a} className={s.sideMeta} /></div>
                  </div>
                ))}
                <InertClipped />
              </div>
            </div>
          ) : null}
          <div className={s.sidePravy}><SunflowerCard /></div>
        </aside>
      </div>
    </section>
  );
}
