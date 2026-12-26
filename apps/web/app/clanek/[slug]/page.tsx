// app/clanek/[slug]/page.tsx
import { Metadata } from 'next'
import { getArticleBySlug } from '@/lib/articles';
import fs from 'fs';
import path from 'path';
import { ArticleRenderer } from '@/components/clanek/ArticleRenderer';
import { TagList } from '@/components/common/TagList';
import { FollowBar } from '@/components/common/FollowBar';
import { notFound } from 'next/navigation';
import { Box, Container } from '@mantine/core';
import SubscribeNewsletter from '@/components/common/SubscribeNewsletter';
import NewsletterSlideIn from '@/components/common/NewsletterSlideIn';
import ArticleRating from '@/components/common/ArticleRating';
import { ArticleJsonLd } from '@/components/seo/ArticleJsonLd';
import { resolveArticleOgImage } from '@/lib/coverMetadata';
import { getAuthorKeys } from '@/lib/schema';
import ProfilHero from '@/components/specialy/profily/ProfilHero';
import ProfilyProchazet from '@/components/specialy/profily/ProfilyProchazet';
import { polozkyProchazeni } from '@/components/specialy/profily/prochazeni';
import { kresbaProSlug } from '@/components/specialy/profily/kresby';
import { JACI_JSME_ZDROJE } from '@/lib/jaciJsme';
import ArticleHeroArt from '@/components/clanek/ArticleHeroArt';
import ArticleHeroK from '@/components/clanek/ArticleHeroK';
import ArticleHeroNY from '@/components/clanek/ArticleHeroNY';
import { FACELIFT, CLANEK_CT } from '@/lib/facelift';
import { readingMinutes } from '@/lib/readingTime';



interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const article = await getArticleBySlug(params.slug)
    
    // Construct the full URL for the article (replace with your actual domain)
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.mahdalova-skop.cz'
    const articleUrl = `${baseUrl}/clanek/${params.slug}`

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



// Slugs moved to /specialy – excluded from /clanek/ route
const EXCLUDED_SLUGS = [
  'data-pro-budouci-premierku-02-demografie',
  'data-pro-budouci-premierku-02-demografie-plodnost',
  // kapitoly speciálu „Jací jsme byli, jací jsme“ – kanonicky pod /specialy/jaci-jsme-byli-jaci-jsme-1989-2026/
  ...JACI_JSME_ZDROJE,
];

export async function generateStaticParams() {
  const articlesDirectory = path.join(process.cwd(), 'app/clanek/_articles');
  try {
    const articles = fs.readdirSync(articlesDirectory, { withFileTypes: true });
    const slugs = articles
      .filter(dirent => dirent.isDirectory() && !EXCLUDED_SLUGS.includes(dirent.name)
        && fs.existsSync(path.join(articlesDirectory, dirent.name, 'index.md')))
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
    
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.mahdalova-skop.cz';
    const articleUrl = `${baseUrl}/clanek/${params.slug}`;
    
    // řada Profily: kreslená karta osobnosti jako hero hlavička (jen když má článek kresbu a kreslený cover: coverTitulek = jméno, coverPodtitulek = příběh)
    const kresba = kresbaProSlug(params.slug);
    // titulek článku je pak H1 v hero hlavičce a pod ní se neopakuje; krátký příběh (coverPodtitulek) jen na coverech
    const profilHero = Boolean(kresba && article.coverTitulek && article.coverPodtitulek);
    // lišta „Procházet profily“ ve spodní části hero hlavičky (Kateřina 23. 12. 2026)
    const prochazet = profilHero ? await polozkyProchazeni() : [];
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
        {profilHero ? (
          <Container size="lg" maw="1200px" w="100%" px={0} pt="md" m="0 auto">
            <div style={{ borderRadius: 6, overflow: 'hidden' }}>
              <ProfilHero kresba={kresba!} jmeno={article.coverTitulek!} titulek={article.title} />
              <ProfilyProchazet polozky={prochazet} aktivni={params.slug} odkaz="/specialy/profily" />
            </div>
          </Container>
        ) : null}
        <div data-pagefind-body>
          {/* NÁHLED faceliftu, přepínač v lib/facelift.ts */}
          {!profilHero && FACELIFT === 'newyorker' ? (
            <ArticleHeroNY title={article.title} excerpt={article.excerpt} author={article.author}
              date={article.date} readingMinutes={readingMinutes(article.content)} tags={article.tags} />
          ) : null}
          {!profilHero && FACELIFT === 'kleanity' ? (
            <ArticleHeroK title={article.title} coverImage={article.coverImage} author={article.author}
              date={article.date} readingMinutes={readingMinutes(article.content)} tags={article.tags} />
          ) : null}
          {!profilHero && CLANEK_CT ? (
            <ArticleHeroArt title={article.title} filter={article.filter ?? undefined} tags={article.tags} />
          ) : null}
          <div className={FACELIFT === 'kleanity' ? 'facelift-k' : FACELIFT === 'newyorker' ? 'facelift-ny' : undefined}>
            <ArticleRenderer {...article} slug={params.slug} shareUrl={articleUrl}
              hideTitle={FACELIFT !== 'off' || Boolean(profilHero)}
              readingMinutes={CLANEK_CT ? readingMinutes(article.content) : undefined}
              leadBig={CLANEK_CT} />
          </div>
        </div>
        <Box my="lg">
          <TagList tags={article.tags} />
        </Box>
        <Container
          size="md"
          maw="800px"
          w="100%"
          px={0}
          my="lg"
        >
          <FollowBar />
        </Container>
        <Container 
              size="md" 
              // py="xl"
              bg="background.2"
              maw="800px"
              w="100%"
              p={0}
              m="0 auto"
            >
          <ArticleRating />
        </Container>
        <Container 
              size="md" 
              // py="xl"
              bg="background.2"
              maw="800px"
              w="100%"
              p={0}
              m="0 auto"
            >
          <SubscribeNewsletter actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088' position='center' />
        </Container>
        <NewsletterSlideIn actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088' />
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
