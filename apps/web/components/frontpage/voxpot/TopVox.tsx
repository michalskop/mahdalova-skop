import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import { normalizeAuthor, splitAuthors } from '@/utils/authorUtils';
import NewsletterBox from './NewsletterBox';
import LicovaniSloupcu from './LicovaniSloupcu';
import KampanPodpora from './KampanPodpora';
import s from './vox.module.css';

// NÁHLED faceliftu „Voxpot inspirace“ (Kateřina 10. 12. 2026): horní blok titulky
// bez nadpisu. Hlavní článek, dva menší vedle, béžový sloupec s dalšími texty
// a řada tří karet. Každá karta: obrázek → titulek → téma, autor/ka, doba čtení → perex.
// Na coverech žádné štítky.

const href = (a: Article) => a.href || `/clanek/${a.slug}`;

/** Štítek tématu v zaobleném rámečku. */
function Tema({ a }: { a: Article }) {
  const t = a.tags?.[0];
  return t ? <Link href={`/tag/${normalizeTag(t)}`} className={s.chip}>{t}</Link> : null;
}

/** Autoři jako odkazy na jejich stránku se všemi články. */
function Autori({ author }: { author?: string }) {
  const jmena = splitAuthors(author);
  return (
    <>
      {jmena.map((j, i) => (
        <span key={j}>
          <Link href={`/autor/${normalizeAuthor(j)}`} className={s.autor}>{j}</Link>
          {i < jmena.length - 1 ? ' & ' : ''}
        </span>
      ))}
    </>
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

function Karta({ a, className, hlavni }: { a: Article & { leadText?: string }; className: string; hlavni?: boolean }) {
  // hlavní karta: za perex navazující text z těla, LicovaniSloupcu ho zkrátí na výšku sloupce vedle
  // každý odstavec z těla na novém řádku s odsazením (jeden blok kvůli zkrácení na celé řádky)
  const odstavce = [a.excerpt ?? '', ...(hlavni && a.leadText ? a.leadText.split(/\n\n+/) : [])].filter(Boolean);
  return (
    <article className={className}>
      <Img a={a} />
      {hlavni
        ? <h2 className={s.title}><Link href={href(a)}>{fixCzechTypography(a.title)}</Link></h2>
        : <Title a={a} />}
      <div className={s.metaPod}>
        <Tema a={a} />
        <span className={s.by}><Autori author={a.author} />{a.readingTime ? ` · ${a.readingTime} min čtení` : ''}</span>
      </div>
      {odstavce.length ? (
        <p className={s.excerpt} data-lead-excerpt={hlavni ? '' : undefined}>
          {odstavce.map((o, i) => (
            <span key={i}>{i ? <><br /><span className={s.odsazeni} /></> : null}{fixCzechTypography(o)}</span>
          ))}
        </p>
      ) : null}
    </article>
  );
}

export default function TopVox({ articles, topics, newsletterUrl }: { articles: (Article & { leadText?: string })[]; topics: string[]; newsletterUrl?: string }) {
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
        {/* všechny karty stejně (Kateřina 10. 12. 2026): obrázek → titulek → štítek tématu,
            autor/ka (odkaz) a doba čtení → perex; perex různě dlouhý podle velikosti karty,
            aby sloupce dole lícovaly (hlavní nejdelší, menší kratší) */}
        <Karta a={lead} className={s.lead} hlavni />

        <LicovaniSloupcu />
        <div className={s.mid} data-mid-col="">
          {mid.map((a) => <Karta key={a.slug} a={a} className={s.item} />)}
        </div>

        {row.length ? (
          <div className={s.row}>
            {row.map((a) => <Karta key={a.slug} a={a} className={s.item} />)}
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
            {newsletterUrl ? (
              // newsletter a pod ním zakotvená výzva k podpoře (na tabletu vedle Dalších článků)
              <div className={s.sidePravy}>
                <NewsletterBox actionUrl={newsletterUrl} />
                <KampanPodpora />
              </div>
            ) : null}
          </aside>
        ) : null}
      </div>
    </section>
  );
}
