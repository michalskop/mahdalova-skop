import Link from 'next/link';
import { VIDEA } from '@/lib/videa';
import art from '@/components/frontpage/art/art.module.css';
import VideoRada from './VideoRada';

/** Barva rubriky: ametystová (Kateřina 19. 12. 2026: ne červená, tu mají Volby). */
export const BARVA_VIDEI = 'var(--mantine-color-brandAmethyst-7)';

/** Homepage: blok „Data v pohybu“. Nadpis jako u ostatních rubrik, po najetí se převrátí. */
export default function SectionVideo() {
  return (
    <section className={art.section} style={{ ['--rubrika' as string]: BARVA_VIDEI }}>
      <header className={`${art.head} ${art.headStred}`}>
        <h2 className={`${art.heading} ${art.verzalky}`}><Link href="/videa">Data v pohybu</Link></h2>
      </header>
      <VideoRada videa={VIDEA.slice(0, 6)} />
    </section>
  );
}
