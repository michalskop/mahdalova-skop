import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import s from './ny.module.css';

// NÁHLED faceliftu „New Yorker“ (12/2026): stavební prvky titulky.
// Teaser = nadtitulek (téma, malé verzálky, karmínová) → patkový titulek →
// perex kurzívou → autoři malými verzálkami + datum. Mezi sloupci jemné linky.

const datum = (d: string) => new Date(d).toLocaleDateString('cs-CZ');
const href = (a: Article) => a.href || `/clanek/${a.slug}`;
const tema = (a: Article, skip?: string) =>
  a.tags?.find((t) => !skip || !t.toLowerCase().startsWith(skip.toLowerCase()));

export function Teaser({ a, img = false, dek = false, skip }: { a: Article; img?: boolean; dek?: boolean; skip?: string }) {
  const t = tema(a, skip);
  return (
    <>
      {img ? (
        <Link href={href(a)} className={s.img} tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.coverImage || '/placeholder-image.svg'} alt="" loading="lazy" />
        </Link>
      ) : null}
      {t ? <Link href={`/tag/${normalizeTag(t)}`} className={s.kicker}>{t}</Link> : null}
      <h3 className={s.hl}><Link href={href(a)}>{fixCzechTypography(a.title)}</Link></h3>
      {dek && a.excerpt ? <p className={s.dek}>{fixCzechTypography(a.excerpt)}</p> : null}
      <div className={s.by}>
        {a.author}
        <time dateTime={a.date}>{datum(a.date)}</time>
      </div>
    </>
  );
}

export function Mast() {
  return (
    <header className={s.mast}>
      <p className={s.mastName}>Mahdalová <span>&amp;</span> Škop</p>
      <div className={s.mastRule} aria-hidden="true" />
      <div className={s.mastLine}>Nezávislá datová a kontextová žurnalistika</div>
    </header>
  );
}

/** Úvodní mřížka: vlevo seznam nejnovějších, uprostřed hlavní článek, vpravo Volby. */
export function TopNY({ lead, latest, side, sideTitle, sideHref, sideSkip }: {
  lead: Article; latest: Article[]; side: Article[]; sideTitle: string; sideHref: string; sideSkip?: string;
}) {
  return (
    <section className={s.top}>
      <div>
        <div className={s.colLabel}><Link href="/vyber" style={{ color: 'inherit', textDecoration: 'none' }}>Nejnovější</Link></div>
        {latest.map((a) => (
          <div key={a.slug} className={s.listItem}><Teaser a={a} /></div>
        ))}
      </div>
      <div className={s.lead}>
        <Teaser a={lead} img dek />
      </div>
      <div className={s.side}>
        <div className={s.colLabel}><Link href={sideHref} style={{ color: 'inherit', textDecoration: 'none' }}>{sideTitle}</Link></div>
        {side.map((a, i) => (
          <div key={a.slug} className={s.item}><Teaser a={a} img={i === 0} skip={sideSkip} /></div>
        ))}
      </div>
    </section>
  );
}

export function SectionHead({ title, href: h }: { title: string; href: string }) {
  return (
    <div className={s.sectionHead}>
      <h2 className={s.sectionTitle}><Link href={h}>{title}</Link></h2>
    </div>
  );
}

/** Sekce: čtyři sloupce s obrázkem a jemnými linkami mezi nimi. */
export function Row4NY({ title, href: h, articles, more, skip }: { title: string; href: string; articles: Article[]; more: string; skip?: string }) {
  if (!articles.length) return null;
  return (
    <section className={s.section}>
      <SectionHead title={title} href={h} />
      <div className={s.row4}>
        {articles.slice(0, 4).map((a) => <div key={a.slug}><Teaser a={a} img dek skip={skip} /></div>)}
      </div>
      <div className={s.more}><Link href={h}>{more}</Link></div>
    </section>
  );
}

/** Sekce: velký článek vlevo, seznam vpravo. */
export function SplitNY({ title, href: h, articles, more, skip }: { title: string; href: string; articles: Article[]; more: string; skip?: string }) {
  if (!articles.length) return null;
  const [big, ...rest] = articles;
  return (
    <section className={s.section}>
      <SectionHead title={title} href={h} />
      <div className={s.split}>
        <div className={s.big}><Teaser a={big} img dek skip={skip} /></div>
        <div>
          {rest.slice(0, 4).map((a) => <div key={a.slug} className={s.listItem}><Teaser a={a} dek skip={skip} /></div>)}
        </div>
      </div>
      <div className={s.more}><Link href={h}>{more}</Link></div>
    </section>
  );
}
