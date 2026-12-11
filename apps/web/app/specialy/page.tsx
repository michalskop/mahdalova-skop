// app/special/page.tsx – Landing page všech speciálů
import { Box, Group, Stack, Title, Paper, SimpleGrid, Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Arrow } from '@repo/ui/components/Arrow';
import SupportBanner from '@/components/common/SupportBanner';
import DlazdiceSpecialu from '@/components/specialy/jaciJsme/DlazdiceSpecialu';
import ProfilyKarta from '@/components/specialy/profily/ProfilyKarta';

export const metadata: Metadata = {
  title: 'Speciály',
  description: 'Speciální projekty a investigativní série Mahdalová & Skop.',
  alternates: { canonical: '/specialy' },
  openGraph: {
    title: 'Speciály',
    description: 'Speciální projekty a investigativní série Mahdalová & Skop.',
    url: '/specialy',
    type: 'website',
  },
};

const BG = '#044d5e';
const WHITE = '#ffffff';

const TILES: Array<{ href: string; title: string; description?: string; bg: string; external: boolean; logo: string; coverImage?: string; roky?: boolean; profily?: boolean }> = [
  {
    // Řada Profily: interaktivní karta „archiv profilů“ (components/specialy/profily), pod myší jména osobností.
    href: '/specialy/profily',
    title: 'Profily',
    description: 'Kritické profily mocných',
    bg: '#351040',
    external: false,
    logo: 'profily',
    profily: true,
  },
  {
    href: '/specialy/jaci-jsme-byli-jaci-jsme-1989-2026',
    title: 'Jací jsme byli, jací jsme',
    description: 'Česko 1989 × 2026 ve 13 kapitolách: od rodiny a zdraví po svobodu',
    bg: '#101432',
    external: false,
    logo: 'flag',
    // stejná dlaždice jako v karuselu na titulce (SpecialsHero): dlazdice-v4 + animované letopočty
    coverImage: 'https://media.datatimes.org/datatimes-cz/articles/2026/11/jaci-jsme-byli-jaci-jsme-1989-2026/dlazdice-v4.png',
    roky: true,
  },
  {
    // Statická scrolly prezentace (apps/web/public/specialy/cvut-gis-day-2026/index.html), přednáška GIS Day FSv ČVUT 18. 11. 2026.
    // Je i v karuselu na titulce (SpecialsHero), tam mezi Svobodnými médii a Komunálními volbami.
    href: '/specialy/cvut-gis-day-2026/',
    title: 'Volební noc (v Česku volební odpoledne)',
    description: 'Velikost okrsků, pořadí sčítání a princip volební predikce',
    bg: '#101432',
    external: false,
    logo: 'flag',
    coverImage: 'https://media.datatimes.org/datatimes-cz/articles/2026/11/cvut-gis-day-2026/karta-v5.png',
  },
  {
    href: '/specialy/komunalni-a-senatni-volby-2026',
    title: 'Komunální a senátní volby 2026',
    // description: popis pro OG / meta (stránka speciálu) – na kartě se nezobrazuje.
    description: 'Vše podstatné o letošních volbách, data & kontext, Volební kalkulačky, analýzy, predikce',
    bg: '#101432',
    external: false,
    logo: 'vk',
    coverImage: '/images/specials/volby-2026.svg?v=2026-10-14',
  },
  {
    href: '/specialy/data-pro-budouci-premierku',
    title: 'Data pro budoucí premiérku',
    bg: '#ff3f30',
    external: false,
    logo: 'dpbp',
    coverImage: '/images/specials/data-pro-budouci-premierku.svg',
  },
  {
    href: '/specialy/svobodna-media',
    title: 'Svobodná média',
    bg: '#812840',
    external: false,
    logo: 'tv',
    coverImage: '/images/specials/svobodna-media.svg',
  },
  {
    href: '/specialy/kviff',
    title: 'Festival Karlovy Vary v datech',
    bg: '#121212',
    external: false,
    logo: 'kviff',
    coverImage: '/images/specials/karlovy-vary.svg',
  },
  {
    href: '/specialy/investigace',
    title: 'M & Š investigace',
    bg: '#351040',
    external: false,
    logo: 'lupa',
    coverImage: '/images/specials/investigace.svg',
  },
  {
    href: 'https://snemovna.datatimes.cz',
    title: 'Sněmovna DataTimes.cz',
    bg: '#2f325c',
    external: true,
    logo: 'flag',
    coverImage: '/images/specials/snemovna.svg',
  },
  {
    href: 'https://mandaty.cz',
    title: 'Mandáty.cz',
    bg: 'linear-gradient(90deg, #f71b4b, #101432)',
    external: true,
    logo: 'mandaty',
    coverImage: '/images/specials/mandaty.svg',
  },
  {
    href: '/specialy/klima',
    title: 'Data o klimatu',
    bg: 'linear-gradient(135deg, #2a3f04, #639e0a)',
    external: false,
    logo: 'klima',
    coverImage: '/images/specials/klima.svg',
  },
];

function renderSpecialTitle(title: string) {
  // závorka na konci titulku jde vcelku na další řádek: „Volební noc“ / „(v Česku volební odpoledne)“
  const zavorka = /^(.+?) (\([^()]+\))$/.exec(title);
  if (zavorka) {
    return (
      <>
        {zavorka[1]}
        <br />
        {zavorka[2]}
      </>
    );
  }
  if (title !== 'Festival Karlovy Vary v datech') return title;

  return (
    <>
      Festival Karlovy Vary
      <br className="kviff-mobile-title-break" />
      <span className="kviff-desktop-title-space"> </span>
      v datech
    </>
  );
}

/* ── Tile ─────────────────────────────────────────────────────────── */
function SpecialPageTile({ href, title, bg, external, coverImage, roky, profily }: typeof TILES[number]) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="specials-tile"
      style={{
        textDecoration: 'none',
        display: 'block',
        borderRadius: 12,
        overflow: 'hidden',
        aspectRatio: '1 / 1',
        position: 'relative',
        background: bg,
        transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        cursor: 'pointer',
        containerType: 'inline-size',
      }}
    >
      {coverImage && (
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      )}
      {profily && <ProfilyKarta />}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)' }} />
      {/* Speciál 1989 × 2026: animované letopočty jako v karuselu na titulce */}
      {roky && <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}><DlazdiceSpecialu /></div>}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 20px 18px', minHeight: 72, display: 'flex', alignItems: 'flex-start', pointerEvents: 'none' }}>
        <Title order={3} style={{
          color: WHITE,
          fontFamily: "'Roboto Slab', Georgia, serif",
          fontWeight: 500,
          fontSize: 'var(--mantine-font-size-lg)',
          lineHeight: 1.35,
        }}>
          {renderSpecialTitle(title)}
        </Title>
      </div>
    </a>
  );
}

export default function SpecialsLandingPage() {
  return (
    <Container size="lg" bg="background.2" maw="1200px" w="100%" p={0} m="0 auto">
      <style>{`
        .specials-tile { position: relative; }
        .specials-tile:hover { transform: scale(1.025); }
        .specials-tile::after {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid var(--mantine-color-default-border);
          border-radius: inherit;
          pointer-events: none;
          z-index: 10;
        }
        .section-title-link { text-decoration: none; }
        .section-title-link:hover { text-decoration: underline; }
        .kviff-mobile-title-break { display: none; }
        .kviff-desktop-title-space { display: inline; }
        @media (max-width: 640px) {
          .kviff-mobile-title-break { display: block; }
          .kviff-desktop-title-space { display: none; }
        }
      `}</style>
      <Paper py={20} bg={BG} radius={0} style={{ minHeight: '60vh' }}>
        <Group gap={0} align="flex-start" wrap="wrap">
          {/* Levý sloupec – nadpis (stejná šířka jako u ArticlesSection) */}
          <Stack
            w={{ base: '100%', md: 200 }}
            mb={{ base: 'xs', md: 0 }}
            pt={15}
            pl={{ base: 'md', md: 'md' }}
          >
            <a
              href="#"
              className="section-title-link"
              style={{ display: 'inline-flex', maxWidth: '100%', color: WHITE }}
            >
              <Title
                order={2}
                ta="left"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '5px', color: WHITE, fontFamily: "'Roboto Slab', serif" }}
              >
                Speciály
                <Arrow size={80} color={WHITE} />
              </Title>
            </a>
          </Stack>

          {/* Pravý sloupec – dlaždice */}
          <Box flex={1}>
            <Container size="lg" px="md" py={16}>
              <SimpleGrid cols={{ base: 1, xs: 2, sm: 3 }} spacing="md">
                {TILES.map(tile => (
                  <SpecialPageTile key={tile.title} {...tile} />
                ))}
              </SimpleGrid>
            </Container>
          </Box>
        </Group>
      </Paper>
      <SupportBanner />
    </Container>
  );
}
