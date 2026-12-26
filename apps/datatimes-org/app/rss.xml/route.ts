// app/rss.xml/route.ts
import path from 'path';
import { getArticles } from '@/components/common/getArticles';
import { buildRssFeed } from '@repo/ui/lib/rss';
import { getRssContent } from '@/lib/rssContent';

const SITE_URL = 'https://www.datatimes.org';

export async function GET() {
  // No `useExplicitPromotion` – RSS readers expect strict reverse-chronological order.
  const articles = await getArticles(30);

  const feed = buildRssFeed({
    title: 'DataTimes',
    description: 'Independent data journalism from Central Europe: real-time election predictions, European comparisons and fact-checks.',
    siteUrl: SITE_URL,
    feedPath: '/rss.xml',
    language: 'en',
    articleBasePath: '/article',
    articles,
    copyright: `© ${new Date().getFullYear()} DataTimes`,
    publicDir: path.join(process.cwd(), 'public'),
    // Full texts for aggregators (MSN, Flipboard, Feedly) – the excerpt alone is not enough.
    getContent: (article, url) => getRssContent(article.slug, url, SITE_URL, article.coverImage),
  });

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
