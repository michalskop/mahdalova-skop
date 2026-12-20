// app/article/[slug]/page.tsx
import { Metadata } from 'next'
import { getArticleBySlug } from '@/lib/articles';
import fs from 'fs';
import path from 'path';
import { ArticleRenderer } from '@/components/article/ArticleRenderer';
import ArticleHero from '@/components/article/ArticleHero';
import { readingMinutes } from '@/lib/readingTime';
import { TagList } from '@/components/common/TagList';
import { notFound } from 'next/navigation';
import { Box } from '@mantine/core';
import { ArticleJsonLd } from '@/components/seo/ArticleJsonLd';
import { resolveArticleOgImage } from '@/lib/coverMetadata';
import { getAuthorKeys } from '@/lib/schema';


interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const article = await getArticleBySlug(params.slug)
    
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.datatimes.org'
    const articleUrl = `${baseUrl}/article/${params.slug}`

    const image = resolveArticleOgImage(article.ogImage || article.coverImage, params.slug, baseUrl);

    return {
      title: article.title,
      description: article.excerpt,
      authors: [{ name: article.author }],
      alternates: { canonical: articleUrl },
      openGraph: {
        title: article.title,
        description: article.excerpt,
        type: 'article',
        url: articleUrl,
        publishedTime: new Date(article.date).toISOString(),
        authors: [article.author],
        images: [
          {
            ...image,
            alt: article.title,
          },
        ],
        tags: article.tags,
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description: article.excerpt,
        images: [{ ...image, alt: article.title }],
      },
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
    }
  }
}



// Slugs excluded from the /article/ route (none on datatimes.org).
const EXCLUDED_SLUGS: string[] = [];

export async function generateStaticParams() {
  const articlesDirectory = path.join(process.cwd(), 'app/article/_articles');
  try {
    const articles = fs.readdirSync(articlesDirectory, { withFileTypes: true });
    const slugs = articles
      .filter(dirent => dirent.isDirectory() && !EXCLUDED_SLUGS.includes(dirent.name))
      .map(dirent => ({ slug: dirent.name }));
    return slugs;
  } catch (error) {
    console.error(`Failed to generate static params from ${articlesDirectory}:`, error);
    return [];
  }
}

export default async function ArticlePage({ params }: PageProps) {
  try {
    const article = await getArticleBySlug(params.slug);
    
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.datatimes.org';
    const articleUrl = `${baseUrl}/article/${params.slug}`;
    
    const imageUrl = resolveArticleOgImage(article.ogImage || article.coverImage, params.slug, baseUrl).url;

    return (
      <div>
        <ArticleJsonLd
          title={article.title}
          description={article.excerpt}
          author={article.author}
          datePublished={article.date}
          dateModified={article.date}
          imageUrl={imageUrl}
          articleUrl={articleUrl}
          tags={article.tags}
          authorKeys={getAuthorKeys(article.author)}
        />
        <div data-pagefind-body>
          <ArticleHero title={article.title} filter={article.filter ?? undefined} tags={article.tags} />
          <ArticleRenderer {...article} slug={params.slug} shareUrl={articleUrl}
            hideTitle readingMinutes={readingMinutes(article.content)} leadBig />
        </div>
        <Box my="lg">
          <TagList tags={article.tags} />
        </Box>
      </div>
    );
  } catch (error) {
    console.error('Error in ArticlePage:', error);
    if (process.env.NODE_ENV === 'development') {
      throw error;
    }
    notFound();
  }
}
