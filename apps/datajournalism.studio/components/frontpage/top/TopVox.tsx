import Link from 'next/link';
import { normalizeTag } from '@repo/ui/lib/tagNormalizer';
import type { Article } from '@/components/common/getArticles';
import LicovaniSloupcu from './LicovaniSloupcu';
import SkryteTitulky from './SkryteTitulky';
import CoverNahled from './CoverNahled';
import { cardTopic } from '@/components/frontpage/art/CardArt';
import MetaRadek from '@/components/frontpage/art/MetaRadek';
import s from './vox.module.css';

// Top block of the homepage, English twin of apps/web/components/frontpage/voxpot/TopVox.tsx:
// the lead, two cards beside it, a row of three and a column of further headlines.
// No newsletter box or support card here (both exist in Czech only).

const href = (a: Article) => a.href || `/a/${a.slug}`;

/** Štítek tématu v zaobleném rámečku. */
function Tema({ a }: { a: Article }) {
  const t = cardTopic(a);
  return t ? <Link href={`/tag/${normalizeTag(t)}`} className={s.chip}>{t}</Link> : null;
}

/**
 * Cover s vlastním odkazem na článek, položený NAD odkazem celé karty: pravým
 * tlačítkem jde obrázek uložit nebo zkopírovat (sdílení), klik vede na článek.
 */
function Img({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className={s.imgOdkaz} tabIndex={-1} aria-hidden="true">
      <CoverNahled src={a.coverImage ?? undefined} coverFit={a.coverFit ?? undefined} coverBg={a.coverBg ?? undefined} />
    </Link>
  );
}

/** Cards per picture group: the lead, two beside it, the row of three. */
const GROUPS = [1, 2, 3];
/** Number of picture cards in the block; the homepage hides these articles from the rubric sections below. */
export const TOP_CARDS = GROUPS.reduce((sum, n) => sum + n, 0);

/**
 * Spreads out motifs: two articles with the same main topic (and so usually a
 * similar cover) do not stand side by side in one group. The second one swaps
 * with the nearest later article on another topic, but only within the picture
 * cards: an older article never pushes a newer one out into the headline list.
 */
function rozlozit<T extends Article>(list: T[], skupiny: number[]): T[] {
  const out = [...list];
  const cards = skupiny.reduce((sum, n) => sum + n, 0);
  let start = 0;
  for (const delka of skupiny) {
    for (let i = start + 1; i < Math.min(start + delka, out.length); i++) {
      const t = (x: T) => cardTopic(x)?.toLowerCase();
      if (!t(out[i]) || t(out[i]) !== t(out[i - 1])) continue;
      const j = out.findIndex((x, k) => k > i && k < cards && t(x) !== t(out[i - 1]));
      if (j > 0) [out[i], out[j]] = [out[j], out[i]];
    }
    start += delka;
  }
  return out;
}

const Title = ({ a }: { a: Article }) => (
  <h3 className={s.title}><Link href={href(a)}>{a.title}</Link></h3>
);

function Karta({ a, className, hlavni }: { a: Article & { leadText?: string }; className: string; hlavni?: boolean }) {
  // hlavní karta: za perex navazující text z těla, LicovaniSloupcu ho zkrátí na výšku sloupce vedle
  // každý odstavec (i první) odsazený, odstavce z těla na novém řádku (jeden blok kvůli zkrácení na celé řádky)
  const odstavce = [a.excerpt ?? '', ...(hlavni && a.leadText ? a.leadText.split(/\n\n+/) : [])].filter(Boolean);
  return (
    <article className={className}>
      <Img a={a} />
      {hlavni
        ? <h2 className={s.title}><Link href={href(a)}>{a.title}</Link></h2>
        : <Title a={a} />}
      <div className={s.metaPod}>
        <Tema a={a} />
        <MetaRadek a={a} />
      </div>
      {odstavce.length ? (
        <p className={s.excerpt} data-lead-excerpt={hlavni ? '' : undefined}>
          {odstavce.map((o, i) => (
            <span key={i}>{i ? <><br /><span className={s.odsazeni} /></> : null}{o}</span>
          ))}
        </p>
      ) : null}
    </article>
  );
}

export default function TopVox({ articles }: { articles: (Article & { leadText?: string })[] }) {
  if (!articles.length) return null;
  const [lead, ...rest0] = articles;
  // skupiny: dva vedle hlavního, řada tří; hlavní článek se nikdy nepřesouvá
  const rest = rozlozit([lead, ...rest0], GROUPS).slice(1);
  const mid = rest.slice(0, 2);
  const row = rest.slice(2, 5);
  const side = rest.slice(5); // a supply of headlines; CSS shows only those that fit (.sideList)

  return (
    <section className={s.block} aria-label="Latest articles">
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
              {/* the heading links to search, the only page with every article */}
              <div className={s.sideHead}>
                <Link href="/search" className={s.sideLabel}><span className={s.sideMark} aria-hidden="true" />More articles</Link>
              </div>
              <div className={s.sideList}>
              {side.map((a) => (
                <div key={a.slug} className={`${s.sideItem} ${s.item}`} data-polozka="">
                  {/* nejdřív titulek, pod ním štítek, autoři a datum (Kateřina 11. 12. 2026);
                      délka čtení jen v širokém boxu (tablet) */}
                  <Title a={a} />
                  <div className={s.sideRadek}>
                    <Tema a={a} />
                    <MetaRadek a={a} className={s.sideMeta} />
                  </div>
                </div>
              ))}
              <SkryteTitulky />
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
