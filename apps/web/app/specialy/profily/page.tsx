// app/specialy/profily/page.tsx – řada Profily: kritické nadčasové profily mocných.
// v3 (20. 12. 2026): žlutý úvod se slunečnicí z hlav a stěna portrétů na krémovém papíře (ProfilyStena). Díly se berou podle odkazů
// v components/specialy/profily/profily.ts, řadí se podle data vydání: nejnovější nahoře, nejstarší dole (Kateřina 20. 12. 2026).
import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { getArticles } from '@/components/common/getArticles';
import SupportBanner from '@/components/common/SupportBanner';
import ProfilyStena, { type Dlazdice, type Skupina } from '@/components/specialy/profily/ProfilyStena';
import { PROFILY, type Profil } from '@/components/specialy/profily/profily';
import { f22Kresba, kresbaProSlug } from '@/components/specialy/profily/kresby';
import { polozkyProchazeni } from '@/components/specialy/profily/prochazeni';

const POPIS = 'Lidé, kteří získali moc, peníze nebo slávu, a co s nimi potom udělali. Kritické profily z politiky, byznysu i showbyznysu.';

export const metadata: Metadata = {
  title: 'Profily',
  description: POPIS,
  alternates: { canonical: '/specialy/profily' },
  openGraph: { title: 'Profily', description: POPIS, url: '/specialy/profily', type: 'website' },
};

// Na dlaždicích stěny sedí kresba jinak než na coveru: u těchto se strana textu podle coveru dívala od textu
// (Kateřina 23. 12. 2026). Mění se jen stěna, cover a hlavička článku zůstávají.
const OBRACENE = new Set(['beyonce', 'princezna-diana', 'angela-merkel', 'petr-fiala', 'bohuslav-sobotka', 'iveta-radicova', 'vladimir-spidla', 'virginia-woolf', 'chloe-zhao', 'michal-kovac', 'stanislav-gross', 'andrej-babis', 'luiz-inacio-lula-da-silva', 'eduard-heger', 'jiri-paroubek', 'robert-fico', 'mirek-topolanek', 'dolly-parton', 'frida-kahlo', 'karel-iii', 'jozef-moravcik', 'barack-obama']);

// Na mobilu portrét bez prolínání, posunutý víc pod text (Kateřina 25. 12. 2026).
const ZA_TEXT = new Set(['michelle-obama']);

// Hlavy v obláčku, které mají být víc přiblížené (Kateřina 25. 12. 2026); obrázky na CDN se nemění.
const PRIBLIZENI: Record<string, number> = { 'simon-cowell': 1.22, 'virginia-woolf': 1.22 };

const POLITIKA = /premiér|prezident|kancléř|ministr/;
const KORUNA = /^král|^princ/;

function skupina(p: Profil): Skupina {
  if (p.zeme === 'Česko') return 'cesko';
  if (p.zeme === 'Slovensko') return 'slovensko';
  if (p.funkce.some((f) => KORUNA.test(f))) return 'koruna';
  return p.funkce.some((f) => POLITIKA.test(f)) || p.funkce.includes('první dáma') ? 'svet' : 'hvezdy';
}

export default async function ProfilyPage() {
  const vse = await getArticles(1000);
  const dily = PROFILY.flatMap((p) => {
    const slug = p.href?.replace('/clanek/', '');
    const a = slug ? vse.find((x) => x.slug === slug) : undefined;
    const k = slug ? kresbaProSlug(slug) : undefined;
    const f = k && f22Kresba(k);
    if (!slug || !a || !k || !f) return [];
    const d: Dlazdice = {
      slug,
      href: `/clanek/${slug}`,
      jmeno: p.jmeno,
      oznaceni: p.popisek ?? `${p.zeme}, ${p.funkce.join(', ')}`,
      titulek: a.title,
      popis: `${p.zeme}, ${p.funkce.join(', ')}`,
      barva: k.barva,
      portret: k.kresba.replace(/-v\d+$/, ''),
      text: ((t: 'vlevo' | 'vpravo') => (OBRACENE.has(k.kresba.replace(/-v\d+$/, '')) ? (t === 'vlevo' ? 'vpravo' : 'vlevo') : t))(f.zrcadlo ? 'vpravo' : f.text),
      skupina: skupina(p),
      priblizeni: PRIBLIZENI[k.kresba.replace(/-v\d+$/, '')],
      zaText: ZA_TEXT.has(k.kresba.replace(/-v\d+$/, '')) || undefined,
    };
    return [{ d, datum: String(a.date) }];
  })
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .map((x) => x.d);

  return (
    <Container size="lg" maw="1200px" w="100%" p={0} m="0 auto">
      <ProfilyStena dily={dily} prochazet={await polozkyProchazeni()} />
      <SupportBanner />
    </Container>
  );
}
