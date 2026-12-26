import { getArticles, withReadingTime } from '@/components/common/getArticles';
import { JACI_JSME_ZDROJE } from '@/lib/jaciJsme';
import type { ZalozkaKey } from './zalozky';
import type { VyberArticle } from './VyberZalozky';

/** Do kterých záložek článek patří. Prázdné pole = na stránce není (podcasty mají vlastní rubriku). */
function zarad(a: { href?: string; tags?: string[]; filter?: string | string[] }): ZalozkaKey[] {
  const tags = (a.tags ?? []).map((t) => t.toLowerCase());
  const filter = ([] as string[]).concat(a.filter ?? []).map((f) => f.toLowerCase());
  if (filter.includes('podcast')) return [];

  const out: ZalozkaKey[] = [];
  const volby = tags.includes('volby');
  if (volby) out.push('volby');
  if (a.href?.startsWith('/specialy/data-pro-budouci-premierku')) out.push('dpbp');
  else if (a.href?.startsWith('/specialy/jaci-jsme')) out.push('jaci');
  else if (tags.includes('profily')) out.push('profily');
  else if (!volby) out.push('ak');

  if (filter.includes('svobodná-média')) out.push('media');
  if (filter.includes('investigace')) out.push('investigace');
  if (filter.includes('klima')) out.push('klima');
  return out;
}

// Speciály o jedné stránce, které nemají vlastní články.
const JEDNOSTRANKOVE: VyberArticle[] = [
  {
    slug: 'special-kviff', href: '/specialy/kviff', zalozky: ['kviff'],
    title: 'Festival Karlovy Vary v datech',
    excerpt: 'Jak se z poválečné filmové přehlídky stal největší festival v Česku a komu dnes dává prostor, ceny a prestiž.',
    coverImage: '/images/specials/karlovy-vary.svg', coverFit: 'cover', date: '', author: '', tags: [],
  },
  {
    slug: 'special-gis-day', href: '/specialy/cvut-gis-day-2026/', zalozky: ['gis'],
    title: 'Volební noc (v Česku volební odpoledne)',
    excerpt: 'Velikost okrsků, pořadí sčítání a princip volební predikce',
    coverImage: 'https://media.datatimes.org/datatimes-cz/articles/2026/11/cvut-gis-day-2026/karta-v5.png',
    coverFit: 'cover', date: '2026-11-18', author: '', tags: [],
  },
];

/** Články pro /vyber: jen pole, která karty potřebují (jdou do HTML stránky). */
export async function getVyber(): Promise<VyberArticle[]> {
  const out: VyberArticle[] = [];
  for (const raw of await getArticles(1000)) {
    const zalozky = zarad(raw);
    if (!zalozky.length) continue;
    const jenSeznam = zalozky.every((z) => z === 'dpbp');
    const a = jenSeznam ? raw : withReadingTime(raw);
    out.push({
      slug: a.slug, title: a.title, date: a.date, tags: (a.tags ?? []).slice(0, 2), href: a.href, zalozky,
      excerpt: jenSeznam ? '' : a.excerpt,
      author: jenSeznam ? '' : a.author,
      coverImage: jenSeznam ? null : a.coverImage,
      coverBg: a.coverBg, coverFit: a.coverFit, readingTime: a.readingTime,
    });
  }
  // kapitoly „Jací jsme byli“ v pořadí speciálu, ne podle data (vyšly společně)
  const kapitoly = out
    .filter((a) => a.zalozky.includes('jaci'))
    .sort((a, b) => JACI_JSME_ZDROJE.indexOf(a.slug) - JACI_JSME_ZDROJE.indexOf(b.slug));
  return [...out.filter((a) => !a.zalozky.includes('jaci')), ...kapitoly, ...JEDNOSTRANKOVE];
}
