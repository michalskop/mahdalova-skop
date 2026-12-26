import { normalizeAuthor, splitAuthors } from '@/utils/authorUtils';

export const SITE_URL = 'https://www.datatimes.org';

export const authors = {
  katerina: {
    '@type': 'Person',
    '@id': `${SITE_URL}/author/katerina-mahdalova#person`,
    name: 'Kateřina Mahdalová',
    url: `${SITE_URL}/author/katerina-mahdalova`,
    jobTitle: 'Data journalist',
    sameAs: [
      'https://cs.wikipedia.org/wiki/Kate%C5%99ina_Mahdalov%C3%A1',
      'https://www.wikidata.org/wiki/Q123239503',
      'https://cz.linkedin.com/in/katerina-mahdalova-89050a70',
      'https://x.com/data_zurnalist',
    ],
  },
  michal: {
    '@type': 'Person',
    '@id': `${SITE_URL}/author/michal-skop#person`,
    name: 'Michal Škop',
    url: `${SITE_URL}/author/michal-skop`,
    jobTitle: 'Data scientist and statistician',
    sameAs: [
      'https://www.wikidata.org/wiki/Q101114784',
      'https://cz.linkedin.com/in/skopmichal',
      'https://x.com/skopmichal',
      'https://github.com/michalskop',
      'https://www.skop.eu/',
    ],
  },
} as const;

export type AuthorKey = keyof typeof authors;

const authorKeysBySlug: Record<string, AuthorKey> = {
  'katerina-mahdalova': 'katerina',
  'michal-skop': 'michal',
};

export function getAuthorKeys(author: unknown): AuthorKey[] {
  return Array.from(
    new Set(
      splitAuthors(author)
        .map(normalizeAuthor)
        .map((slug) => authorKeysBySlug[slug])
        .filter((key): key is AuthorKey => Boolean(key))
    )
  );
}

export const publisher = {
  '@type': 'NewsMediaOrganization',
  '@id': `${SITE_URL}/#organization`,
  name: 'DataTimes',
  alternateName: 'Mahdalová & Škop',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/og-image.png`,
  },
} as const;

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
