// Seznam hotových profilů pro lištu „Procházet profily“ (ProfilyProchazet): jen díly s článkem a kresbou,
// seřazené abecedně podle příjmení (Kateřina 25. 12. 2026). Volá se na serveru.
import { getArticles } from '@/components/common/getArticles';
import { PROFILY } from './profily';
import { kresbaProSlug } from './kresby';
import type { PolozkaProchazeni } from './ProfilyProchazet';

// Řadicí klíč: příjmení, u panovníků a jmen bez příjmení to, pod čím je člověk známý.
const KLIC: Record<string, string> = {
  'Alžběta II.': 'Alžběta', 'Karel III.': 'Karel', 'Princezna Diana': 'Diana', 'Matka Tereza': 'Tereza',
  'Lula da Silva': 'Lula', 'Ursula von der Leyen': 'Leyen', 'Melinda French Gates': 'French Gates',
};
const prijmeni = (jmeno: string) => KLIC[jmeno] ?? jmeno.split(' ').slice(-1)[0];

export async function polozkyProchazeni(): Promise<PolozkaProchazeni[]> {
  const vse = await getArticles(1000);
  return PROFILY.flatMap((p) => {
    const slug = p.href?.replace('/clanek/', '');
    const a = slug ? vse.find((x) => x.slug === slug) : undefined;
    if (!slug || !a || !kresbaProSlug(slug)) return [];
    return [{ klic: prijmeni(p.jmeno), q: { slug, href: `/clanek/${slug}`, jmeno: p.jmeno, popisek: p.popisek ?? `${p.zeme}, ${p.funkce.join(', ')}` } }];
  })
    .sort((a, b) => a.klic.localeCompare(b.klic, 'cs'))
    .map((x) => x.q);
}
