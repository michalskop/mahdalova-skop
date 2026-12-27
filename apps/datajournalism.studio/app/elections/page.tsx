// app/elections/page.tsx – election predictions and analyses (frontmatter filter "work")
import { getArticles } from '@/components/common/getArticles';
import RubrikaArt from '@/components/frontpage/art/RubrikaArt';
import { Container } from '@mantine/core';
// import SubscribeNewsletter from '@/components/common/SubscribeNewsletter';

export const metadata = { title: "Elections" };

export default async function ArticlesPage() {
  const articles = await getArticles(100, "work");
  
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
      <>
        <RubrikaArt title="Elections" articles={articles} color="brand.6" skipTag="election" />
        
        {/* <SubscribeNewsletter actionUrl='https://mahdalovaskop.ecomailapp.cz/public/subscribe/1/43c2cd496486bcc27217c3e790fb4088'/> */}
      </>
    </Container>
  );
}