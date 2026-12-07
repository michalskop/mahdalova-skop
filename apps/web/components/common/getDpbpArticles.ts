// components/common/getDpbpArticles.ts
// Reads articles from the dpbp (Data pro budoucí premiérku) content system
// (_content/{chapter}/articles/*.mdx) so they can be merged into the
// site-wide homepage article feed alongside the older _articles/ system.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Article } from '@repo/ui/lib/getArticles';

const CONTENT_ROOT = path.join(
  process.cwd(),
  'app/specialy/data-pro-budouci-premierku/_content'
);

const SPECIAL_NAME = 'Data pro budoucí premiérku';

// Short, human-readable chapter label for the first tag/badge – hand-curated
// because deriving it from the slug (e.g. "08-nedostupnost-bydleni" → first
// word "nedostupnost") produces awkward results.
const CHAPTER_LABELS: Record<string, string> = {
  '01-demografie': 'Demografie',
  '02-zdravotnictvi-a-pece': 'Zdravotnictví',
  '03-nedostupnost-bydleni': 'Bydlení',
  '04-regionalni-propasti': 'Regiony',
  '05-uroven-vzdelavani': 'Vzdělávání',
  '06-ekonomicka-nerovnost': 'Nerovnost',
  '07-ai-a-trh-prace': 'AI a práce',
  '08-digitalizace-a-inovace': 'Digitalizace',
  '09-energie-a-energeticka-bezpecnost': 'Energetika',
  '10-klimaticka-zmena': 'Klima',
  '11-bezpecnost-a-konflikty': 'Bezpečnost',
  '12-informacni-manipulace': 'Média',
  '13-oligarchizace-a-korupce': 'Korupce',
  '14-verejne-finance-a-dane': 'Daně',
  '15-efektivni-vladnuti': 'Vládnutí',
};

interface ChapterMetaLite {
  title?: string;
}

function chapterLabel(chapterSlug: string, meta: ChapterMetaLite | null): string {
  return CHAPTER_LABELS[chapterSlug] ?? meta?.title ?? chapterSlug;
}

const PUBLIC_DIR = path.join(process.cwd(), 'public');
// Obrázek speciálu (stejný jako jeho karta v pásu Speciály) pro díly bez vlastního coveru.
const SPECIAL_CARD_IMAGE = '/images/specials/data-pro-budouci-premierku.svg';

/**
 * Obrázek karty dílu ve výpisech (Výběr, štítky, související): frontmatter
 * `homepageImage` → hotový cover z generátoru `/specialy/dpbp/og/<kapitola>/<díl>/
 * cover-homepage.png` → obrázek speciálu. Nikdy šedý zástupný obrázek
 * (7. 12. 2026: všech 149 dílů ho mělo, protože `homepageImage` nikdo nevyplnil).
 */
function cardImage(chapter: string, slug: string, homepageImage: unknown): string {
  if (typeof homepageImage === 'string' && homepageImage) return homepageImage;
  const generated = `/specialy/dpbp/og/${chapter}/${slug}/cover-homepage.png`;
  if (fs.existsSync(path.join(PUBLIC_DIR, generated))) return generated;
  return SPECIAL_CARD_IMAGE;
}

export function getDpbpArticles(): Article[] {
  if (!fs.existsSync(CONTENT_ROOT)) return [];

  const result: Article[] = [];

  for (const chapter of fs.readdirSync(CONTENT_ROOT)) {
    const chapterDir = path.join(CONTENT_ROOT, chapter);
    if (!fs.statSync(chapterDir).isDirectory()) continue;

    let meta: ChapterMetaLite | null = null;
    const metaPath = path.join(chapterDir, '_meta.json');
    if (fs.existsSync(metaPath)) {
      try {
        meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      } catch {
        meta = null;
      }
    }
    const label = chapterLabel(chapter, meta);

    const articlesDir = path.join(chapterDir, 'articles');
    if (!fs.existsSync(articlesDir)) continue;

    for (const file of fs.readdirSync(articlesDir)) {
      if (!file.endsWith('.mdx')) continue;
      const slug = file.replace(/\.mdx$/, '');
      if (slug === 'one-pager') continue; // summary tile, not a standalone homepage card

      const raw = fs.readFileSync(path.join(articlesDir, file), 'utf8');
      const { data } = matter(raw);

      result.push({
        title: data.title || 'Untitled',
        excerpt: data.excerpt || '',
        date: data.date || '',
        author: data.author || 'Kateřina Mahdalová & Michal Škop',
        slug: `${chapter}-${slug}`,
        // Card picture for listings (see cardImage); the speciál itself keeps
        // its `coverImage` banner.
        coverImage: cardImage(chapter, slug, data.homepageImage),
        coverFit: 'cover',
        instagramImage: typeof data.instagramImage === 'string' ? data.instagramImage : null,
        filter: [],
        // Articles migrated from the older _articles/ system carry their own
        // `tags`/`promoted` in frontmatter – preserve those instead of the
        // synthesized defaults so homepage ranking doesn't regress.
        tags: Array.isArray(data.tags) && data.tags.length > 0 ? data.tags : [label, SPECIAL_NAME],
        promoted: typeof data.promoted === 'number' ? data.promoted : 0,
        href: `/specialy/data-pro-budouci-premierku/${chapter}/${slug}`,
      });
    }
  }

  return result;
}
