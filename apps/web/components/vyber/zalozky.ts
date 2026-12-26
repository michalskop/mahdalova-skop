// Záložky stránky /vyber („Další články“ z homepage). Pořadí a názvy: Kateřina 26. 12. 2026,
// názvy speciálů přesně podle rozcestníku /specialy. První záložka je po načtení vždy otevřená.
export type ZalozkaKey = 'ak' | 'volby' | 'dpbp' | 'profily' | 'jaci' | 'media' | 'investigace' | 'klima' | 'kviff' | 'gis';

export interface Zalozka {
  key: ZalozkaKey;
  nazev: string;
  /** Barva vybrané záložky a podtržení titulků. */
  barva: string;
  /** Štítek, který by na kartách jen opakoval název záložky. */
  skipTag?: string;
  /** Řádky datum | kapitola | titulek místo karet. */
  seznam?: boolean;
  /** Lišta s odkazem na celý speciál. */
  special?: { text: string; href: string; tlacitko?: string };
}

const NA_SPECIALU = 'Všechny články jsou i na stránce speciálu.';

export const ZALOZKY: Zalozka[] = [
  { key: 'ak', nazev: 'Analýzy a kontext', barva: 'var(--mantine-color-brandRoyalBlue-5)' },
  {
    key: 'volby', nazev: 'Volby', barva: 'var(--mantine-color-brand-6)', skipTag: 'volby',
    special: {
      text: 'Komunální a senátní volby 2026: vše podstatné na jednom místě.',
      href: '/specialy/komunalni-a-senatni-volby-2026',
      tlacitko: 'Otevřít speciál k volbám 2026',
    },
  },
  {
    key: 'dpbp', nazev: 'Data pro budoucí premiérku', barva: '#a81134', seznam: true,
    special: {
      text: 'Patnáct kapitol o tom, co Česko čeká a jak se rozhodovat podle dat.',
      href: '/specialy/data-pro-budouci-premierku',
    },
  },
  {
    key: 'profily', nazev: 'Profily', barva: '#351040', skipTag: 'profily',
    special: { text: 'Kritické profily mocných', href: '/specialy/profily' },
  },
  {
    key: 'jaci', nazev: 'Jací jsme byli, jací jsme', barva: 'var(--mantine-color-brandNavy-9)',
    special: {
      text: 'Česko 1989 × 2026 ve 13 kapitolách: od rodiny a zdraví po svobodu',
      href: '/specialy/jaci-jsme-byli-jaci-jsme-1989-2026',
    },
  },
  { key: 'media', nazev: 'Svobodná média', barva: '#812840', special: { text: NA_SPECIALU, href: '/specialy/svobodna-media' } },
  { key: 'investigace', nazev: 'M & Š investigace', barva: '#351040', special: { text: NA_SPECIALU, href: '/specialy/investigace' } },
  { key: 'klima', nazev: 'Data o klimatu', barva: '#4a7607', special: { text: NA_SPECIALU, href: '/specialy/klima' } },
  { key: 'kviff', nazev: 'Festival Karlovy Vary v datech', barva: 'var(--mantine-color-brandNavy-9)' },
  { key: 'gis', nazev: 'GIS Day', barva: 'var(--mantine-color-brandNavy-9)' },
];
