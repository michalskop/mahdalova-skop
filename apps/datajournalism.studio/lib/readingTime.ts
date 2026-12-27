// NÁHLED facelift (ČT Art): odhad doby čtení z markdownu těla článku
// (~200 slov/min; bez bloků kódu/boxů, JSX a URL odkazů).
export function readingMinutes(md: string): number {
  const text = md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_>|`[\]]/g, ' ');
  const slova = text.split(/\s+/).filter((w) => /[0-9A-Za-zÀ-ž]/.test(w)).length;
  return Math.max(1, Math.round(slova / 200));
}
