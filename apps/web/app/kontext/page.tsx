// app/clanek/page.tsx
import { getArticles, isProfile } from '@/components/common/getArticles';
import { ArticlesSection } from '@/components/common/ArticlesSection';
import { Container } from '@mantine/core';
import SubscribeNewsletter from '@/components/common/SubscribeNewsletter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontext',
  description: 'Kontext k aktuálním událostem – vysvětlení a souvislosti od Mahdalová & Škop.',
  alternates: {
    canonical: '/kontext',
  },
  openGraph: {
    title: 'Kontext',
    description: 'Kontext k aktuálním událostem – vysvětlení a souvislosti od Mahdalová & Škop.',
    url: '/kontext',
    type: 'website',
  },
};

export default async function ArticlesPage() {
  // Profiles carry `filter: kontext` but belong only to the special /specialy/profily.
  // Filter first, limit after, so that they do not use up the places of Kontext articles.
  const articles = (await getArticles(1000, "kontext")).filter((a) => !isProfile(a)).slice(0, 100);
  
  return (
    <Container 
      size="lg" 
      // py="xl"
      bg="background.2"
      maw="1200px"
      w="100%"
      p={0}
      m="0 auto"
    >
      <ArticlesSection 
        sectionTitle="Kontext"
        articles={articles}
        themeColor="brandOrange.4"
      />
      
      <SubscribeNewsletter actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088'/>
    </Container>
  );
}