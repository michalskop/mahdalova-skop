import { Title, Container, Paper } from '@mantine/core';
import RotatingWord from '@/components/frontpage/RotatingWord';
import WinterHero from '@/components/frontpage/zima/WinterHero';

const HeroTitle = () => {
  return (
    <Paper py={50} bg="brandRoyalBlue.9" radius={0} pos="relative" style={{ overflow: 'hidden' }}>
      {/* sezónní zimní vrstva (1. 12. – konec února), stejná jako na DataTimes */}
      <WinterHero />
      <Container pos="relative" style={{ zIndex: 1 }}>
        <Title 
          order={1}
          ta="right"
          size="calc(2rem + 1.5vw)"
          style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
          c="brand"
          fw="bold"
        >
          Data Journalism Studio
        </Title>
        
        <RotatingWord />
      </Container>
    </Paper>
  );
};

export default HeroTitle;