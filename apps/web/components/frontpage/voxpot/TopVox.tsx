import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import s from './vox.module.css';

// NÁHLED faceliftu „Voxpot inspirace“ (Kateřina 10. 12. 2026): horní blok titulky
// bez nadpisu. Řádek nejčastějších témat, hlavní článek (titulek a perex nad
// obrázkem), dva menší vedle, béžový sloupec s dalšími texty a řada tří karet.
// Na coverech žádné štítky; téma je obrysový štítek nad titulkem, vpravo datum.

const datum = (d: string) => new Date(d).toLocaleDateString('cs-CZ');
const href = (a: Article) => a.href || `/clanek/${a.slug}`;

function Meta({ a }: { a: Article }) {
  const t = a.tags?.[0];
  return (
    <div className={s.meta}>
      {t ? <Link href={`/tag/${normalizeTag(t)}`} className={s.chip}>{t}</Link> : <span />}
      <span className={s.date}>{datum(a.date)}</span>
    </div>
  );
}

function Img({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className={s.img} tabIndex={-1} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a.coverImage || '/placeholder-image.svg'} alt="" loading="lazy" />
    </Link>
  );
}

const Title = ({ a }: { a: Article }) => (
  <h3 className={s.title}><Link href={href(a)}>{fixCzechTypography(a.title)}</Link></h3>
);

export default function TopVox({ articles, topics }: { articles: Article[]; topics: string[] }) {
  if (!articles.length) return null;
  const [lead, ...rest] = articles;
  const mid = rest.slice(0, 2);
  const row = rest.slice(2, 5);
  const side = rest.slice(5, 11);

  return (
    <section className={s.block} aria-label="Nejnovější články">
      {topics.length ? (
        <nav className={s.topics} aria-label="Témata">
          {topics.map((t) => <Link key={t} href={`/tag/${normalizeTag(t)}`} className={s.topic}>{t}</Link>)}
        </nav>
      ) : null}

      <div className={s.grid}>
        <article className={s.lead}>
          <Meta a={lead} />
          <h2 className={s.title}><Link href={href(lead)}>{fixCzechTypography(lead.title)}</Link></h2>
          {lead.excerpt ? <p className={s.excerpt}>{fixCzechTypography(lead.excerpt)}</p> : null}
          <div className={s.by}>{lead.author}{lead.readingTime ? ` · ${lead.readingTime} min čtení` : ''}</div>
          <Img a={lead} />
        </article>

        <div className={s.mid}>
          {mid.map((a) => (
            <article key={a.slug} className={s.item}>
              <Meta a={a} />
              <Title a={a} />
              <Img a={a} />
            </article>
          ))}
        </div>

        {row.length ? (
          <div className={s.row}>
            {row.map((a) => (
              <article key={a.slug} className={s.item}>
                <Img a={a} />
                <Meta a={a} />
                <Title a={a} />
              </article>
            ))}
          </div>
        ) : null}

        {side.length ? (
          <aside className={s.side}>
            <div className={s.sideBox}>
              <div className={s.sideLabel}>Další články</div>
              {side.map((a) => (
                <div key={a.slug} className={`${s.sideItem} ${s.item}`}>
                  {a.tags?.[0] ? <div className={s.sideTopic}>{a.tags[0]}</div> : null}
                  <Title a={a} />
                </div>
              ))}
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
