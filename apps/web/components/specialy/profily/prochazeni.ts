// Seznam hotových profilů pro lištu „Procházet profily“ (ProfilyProchazet): jen díly s článkem a kresbou,
// seřazené podle data vydání, nejnovější první (stejně jako stěna na /specialy/profily). Volá se na serveru.
import { getArticles } from '@/components/common/getArticles';
import { PROFILY } from './profily';
import { kresbaProSlug } from './kresby';
import type { PolozkaProchazeni } from './ProfilyProchazet';

export async function polozkyProchazeni(): Promise<PolozkaProchazeni[]> {
  const vse = await getArticles(1000);
  return PROFILY.flatMap((p) => {
    const slug = p.href?.replace('/clanek/', '');
    const a = slug ? vse.find((x) => x.slug === slug) : undefined;
    if (!slug || !a || !kresbaProSlug(slug)) return [];
    return [{ datum: String(a.date), q: { slug, href: `/clanek/${slug}`, jmeno: p.jmeno, popisek: p.popisek ?? `${p.zeme}, ${p.funkce.join(', ')}` } }];
  })
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .map((x) => x.q);
}
