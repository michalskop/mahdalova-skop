// Videa rubriky „Data v pohybu“ (homepage, /videa, <Video id="…" /> ve článku).
// Nové video = nahrát na CDN (docs/technicke/video-na-webu.md) a přidat ho sem NAHORU; pořadí v poli = pořadí na webu.
const CDN = 'https://media.datatimes.org/datatimes-cz/articles/2026';
const GAZA = `${CDN}/09/analyza-2026-09-29-mapy-ukazuji-jak-se-promenila-gaza`;
const JACI = `${CDN}/11/jaci-jsme-byli-jaci-jsme-1989-2026`;
const GIS = `${CDN}/11/cvut-gis-day-2026`;

export interface VideoPolozka {
  id: string;
  title: string;
  description: string;
  /** Zdroj obrazu nebo dat – ukazuje se pod videem ve článku a v přehrávači. */
  source?: string;
  /** Délka v sekundách (zaokrouhlená). */
  seconds: number;
  format: 'vyska' | 'sirka'; // 9:16 | 16:9
  src: string;
  /** Tichá smyčka do 300 kB, hraje po najetí myší. */
  preview?: string;
  poster: string;
  /** Den zveřejnění (strukturovaná data VideoObject). */
  date: string;
  href: string;
  linkLabel: string;
}

export const VIDEA: VideoPolozka[] = [
  {
    id: 'gaza-pred-a-po',
    title: 'Gaza před a po: tři místa za 38 sekund',
    description: 'Švédská vesnice, centrum města Gazy a nemocnice aš-Šifá na satelitních snímcích před zničením a po něm.',
    source: 'Satelitní snímky: Google Maps, data: UNOSAT (OSN)',
    seconds: 38,
    format: 'vyska',
    src: `${GAZA}/reel-web-v1.mp4`,
    preview: `${GAZA}/reel-nahled-v1.mp4`,
    poster: `${GAZA}/reel-poster-v1.jpg`,
    date: '2026-12-19',
    href: '/clanek/analyza-2026-09-29-mapy-ukazuji-jak-se-promenila-gaza',
    linkLabel: 'Otevřít článek',
  },
  {
    id: 'jaci-jsme',
    title: 'Jací jsme byli, jací jsme',
    description: 'Demonstrace a shromáždění na mapě Československa v listopadu a prosinci 1989.',
    source: 'Data: podle dobových pramenů',
    seconds: 21,
    format: 'vyska',
    src: `${JACI}/animace-web-v1.mp4`,
    preview: `${JACI}/animace-nahled-v1.mp4`,
    poster: `${JACI}/animace-poster-v1.jpg`,
    date: '2026-12-19',
    href: '/specialy/jaci-jsme-byli-jaci-jsme-1989-2026',
    linkLabel: 'Otevřít speciál',
  },
  {
    id: 'scitani-rychlost',
    title: 'Jak rychle se sčítaly hlasy ve volbách 2025',
    description: 'Každá tečka je jeden volební okrsek, barva ukazuje čas jeho sečtení.',
    source: 'Data: ČSÚ',
    seconds: 60,
    format: 'sirka',
    src: `${GIS}/video-speed-web-v1.mp4`,
    preview: `${GIS}/video-speed-nahled-v1.mp4`,
    poster: `${GIS}/video-speed-poster-v1.jpg`,
    date: '2026-12-19',
    href: '/specialy/cvut-gis-day-2026/',
    linkLabel: 'Otevřít speciál',
  },
  {
    id: 'scitani-male-obce',
    title: 'Malé obce se sečetly dřív než Praha',
    description: 'Pětina nejmenších obcí proti Praze při sčítání hlasů ve volbách 2025.',
    source: 'Data: ČSÚ',
    seconds: 60,
    format: 'sirka',
    src: `${GIS}/video-size-web-v1.mp4`,
    preview: `${GIS}/video-size-nahled-v1.mp4`,
    poster: `${GIS}/video-size-poster-v1.jpg`,
    date: '2026-12-19',
    href: '/specialy/cvut-gis-day-2026/',
    linkLabel: 'Otevřít speciál',
  },
];

export const delka = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** schema.org VideoObject, aby videa na našem webu našel Google. */
export const videoObject = (v: VideoPolozka) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: v.title,
  description: v.description,
  thumbnailUrl: [v.poster],
  uploadDate: `${v.date}T12:00:00+01:00`,
  duration: `PT${v.seconds}S`,
  contentUrl: v.src,
});
