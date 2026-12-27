// Konfigurace scrolly mapy „Kdo nosí dárky“. Barvy výhradně ze závazné palety DataTimes
// (apps/web/app/providers/ThemeProvider.tsx); „svetla“ = odstín [2] téže škály.
// Podklady a zdroje ke každému přiřazení: ../resers.md

const evropa = ['AL', 'AD', 'AT', 'BY', 'BE', 'BA', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FO', 'FI', 'FR', 'DE', 'GI', 'EL', 'GG', 'HU', 'IS', 'IE', 'IM', 'IT', 'JE', 'XK', 'LV', 'LI', 'LT', 'LU', 'MT', 'MD', 'MC', 'ME', 'NL', 'MK', 'NO', 'PL', 'PT', 'RO', 'RU', 'SM', 'RS', 'SK', 'SI', 'ES', 'SE', 'CH', 'UA', 'UK', 'VA', 'AX'];

// Paleta jako na coveru (26. 12. 2026, Kateřina; 27. 12. prohozeno: Ježíšek zlatý, Vánoční muži červení): zlatá pro Ježíška, červená pro Vánoční muže, ostatní v oranžových, krémových a modrých tónech.
const kategorie = {
  kdo: {
    jezisek: { nazev: 'Ježíšek a andílci', kratce: 'Ježíšek', barva: '#a47d03', svetla: '#ffcf02', text: '#53361e' },
    dedvanoc: { nazev: 'Vánoční muži', kratce: 'Vánoční muž', barva: '#a81134', svetla: '#812840', text: '#8b0e2b' },
    svetci: { nazev: 'Mikuláš a Lucie', kratce: 'Mikuláš, Lucie', barva: '#efb704', svetla: '#bd9103', text: '#53361e' },
    sever: { nazev: 'Skřítci, trollové a kozel', kratce: 'Skřítci', barva: '#e8e8dc', svetla: '#bcbcb0', text: '#2f325c' },
    kralove: { nazev: 'Tři králové', barva: '#cc5f00', svetla: '#ff934d', text: '#663200' },
    novyrok: { nazev: 'Dárci na Nový rok', kratce: 'Nový rok', barva: '#6267a3', svetla: '#4c4f8e', text: '#101432' },
  },
  kdy: {
    d24: { nazev: 'Štědrý večer 24. 12.', kratce: 'Štědrý večer', barva: '#a47d03', svetla: '#ffcf02', text: '#53361e' },
    d25: { nazev: 'V noci a ráno 25. 12.', kratce: 'Noc a ráno 25. 12.', barva: '#a81134', svetla: '#812840', text: '#8b0e2b' },
    d6pros: { nazev: 'Mikuláš (6. 12.) či Lucie (13. 12.)', kratce: 'Mikuláš, Lucie', barva: '#efb704', svetla: '#bd9103', text: '#53361e' },
    d1led: { nazev: 'Nový rok', barva: '#6267a3', svetla: '#4c4f8e', text: '#101432' },
    d6led: { nazev: 'Tři králové 6. 1.', kratce: 'Tři králové', barva: '#cc5f00', svetla: '#ff934d', text: '#663200' },
  },
};

// Přiřazení: klíč = kód země (GISCO CNTR_ID) nebo regionu NUTS 2021 (i jeho začátek: 'DE2' = celé Bavorsko).
// Platí nejdelší shoda. Zdroje a míra jistoty: ../resers.md
const prirazeni = {
  kdo: {
    CZ: 'jezisek', SK: 'jezisek', HU: 'jezisek', AT: 'jezisek', LI: 'jezisek',
    // Německo (přibližně podle Atlas zur deutschen Alltagssprache, f01b): Christkind na jihu a západě
    DE: 'dedvanoc', DE1: 'jezisek', DE2: 'jezisek', DE71: 'jezisek', DEA1: 'jezisek', DEA2: 'jezisek', DEA3: 'jezisek', DEA5: 'jezisek', DEB: 'jezisek', DEC: 'jezisek',
    // Švýcarsko: německé kantony Christkind, Romandie a Ticino Père Noël / Babbo Natale
    CH: 'jezisek', CH011: 'dedvanoc', CH012: 'dedvanoc', CH013: 'dedvanoc', CH022: 'dedvanoc', CH024: 'dedvanoc', CH025: 'dedvanoc', CH070: 'dedvanoc',
    // Itálie: Babbo Natale; Jižní Tyrolsko Christkind; Santa Lucia (Bergamo, Brescia, Pavia, Lodi, Cremona, Mantova, Verona); San Nicolò v Terstu
    IT: 'dedvanoc', ITH10: 'jezisek', ITC46: 'svetci', ITC47: 'svetci', ITC48: 'svetci', ITC49: 'svetci', ITC4A: 'svetci', ITC4B: 'svetci', ITH31: 'svetci', ITH44: 'svetci',
    // Francie: Père Noël; Alsasko Christkindel
    FR: 'dedvanoc', FRF11: 'jezisek', FRF12: 'jezisek',
    // Polsko (přibližně, Pifczyk 2015): Mikołaj; Gwiazdor na bývalém pruském území; Dzieciątko a Aniołek na jihu
    PL: 'svetci', PL41: 'dedvanoc', PL42: 'dedvanoc', PL61: 'dedvanoc', PL63: 'dedvanoc', PL21: 'jezisek', PL22: 'jezisek', PL51: 'jezisek',
    NL: 'svetci', BE: 'svetci', LU: 'svetci', UA: 'svetci',
    UK: 'dedvanoc', IE: 'dedvanoc', PT: 'dedvanoc', MT: 'dedvanoc', RO: 'dedvanoc', MD: 'dedvanoc', BG: 'dedvanoc', HR: 'dedvanoc', SI: 'dedvanoc',
    EE: 'dedvanoc', LV: 'dedvanoc', LT: 'dedvanoc', IM: 'dedvanoc', JE: 'dedvanoc', GG: 'dedvanoc', GI: 'dedvanoc', MC: 'dedvanoc', SM: 'dedvanoc', VA: 'dedvanoc',
    IS: 'sever', NO: 'sever', SE: 'sever', DK: 'sever', FO: 'sever', AX: 'sever', FI: 'sever',
    ES: 'kralove', AD: 'kralove',
    RU: 'novyrok', BY: 'novyrok', RS: 'novyrok', ME: 'novyrok', MK: 'novyrok', BA: 'novyrok', AL: 'novyrok', XK: 'novyrok', EL: 'novyrok', CY: 'novyrok',
  },
  kdy: {
    CZ: 'd24', SK: 'd24', HU: 'd24', AT: 'd24', LI: 'd24', DE: 'd24', CH: 'd24', PL: 'd24', SI: 'd24',
    DK: 'd24', NO: 'd24', SE: 'd24', IS: 'd24', FO: 'd24', AX: 'd24', FI: 'd24', EE: 'd24', LV: 'd24', LT: 'd24', BG: 'd24', RO: 'd24|d25',
    FRF11: 'd24', FRF12: 'd24', ITH10: 'd24',
    UK: 'd25', IE: 'd25', FR: 'd24|d25', IT: 'd25', MT: 'd25', PT: 'd25', HR: 'd24|d25', MD: 'd25', IM: 'd25', JE: 'd25', GG: 'd25', GI: 'd25', MC: 'd25', SM: 'd25', VA: 'd25',
    ITC46: 'd6pros', ITC47: 'd6pros', ITC48: 'd6pros', ITC49: 'd6pros', ITC4A: 'd6pros', ITC4B: 'd6pros', ITH31: 'd6pros', ITH44: 'd6pros',
    BE: 'd6pros', NL: 'd6pros', LU: 'd6pros', UA: 'd6pros',
    ES: 'd6led', AD: 'd6led',
    RU: 'd1led', BY: 'd1led', RS: 'd1led', ME: 'd1led', MK: 'd1led', BA: 'd1led', AL: 'd1led', XK: 'd1led', EL: 'd1led', CY: 'd1led',
  },
};

// Popisky: t = text (\n = nový řádek), k = kategorie (popisek se ukáže, když je kategorie „silná“),
// lon/lat = poloha, s = velikost písma.
const popisky = {
  kdo: [
    { t: 'Ježíšek', k: 'jezisek', lon: 15.3, lat: 49.7, s: 28 },
    { t: 'Ježiško', k: 'jezisek', lon: 19.6, lat: 48.65, s: 18 },
    { t: 'Jézuska', k: 'jezisek', lon: 19.4, lat: 46.95, s: 20 },
    { t: 'Christkind', k: 'jezisek', lon: 14.0, lat: 47.4, s: 22 },
    { t: 'Christkind', k: 'jezisek', lon: 9.4, lat: 49.0, s: 22 },
    { t: 'Weihnachtsmann', k: 'dedvanoc', g: 'h', lon: 11.4, lat: 52.6, s: 24 },
    { t: 'Father\nChristmas', k: 'dedvanoc', g: 'h', lon: -1.6, lat: 52.6, s: 24 },
    { t: 'Père Noël', k: 'dedvanoc', g: 'h', lon: 2.4, lat: 46.6, s: 26 },
    { t: 'Babbo Natale', k: 'dedvanoc', g: 'h', lon: 13.2, lat: 42.3, s: 22 },
    { t: 'Moș Crăciun', k: 'dedvanoc', g: 'h', lon: 24.9, lat: 45.9, s: 22 },
    { t: 'Jõuluvana', k: 'dedvanoc', g: 'b', lon: 25.6, lat: 58.75, s: 20 },
    { t: 'Ziemassvētku\nvecītis', k: 'dedvanoc', g: 'b', lon: 25.4, lat: 56.85, s: 18 },
    { t: 'Kalėdų Senelis', k: 'dedvanoc', g: 'b', lon: 23.9, lat: 55.3, s: 18 },
    { t: 'Dyado Koleda', k: 'dedvanoc', g: 'b', lon: 25.3, lat: 42.75, s: 20 },
    { t: 'Sinterklaas\n5. 12.', k: 'svetci', g: 'z', lon: 5.0, lat: 51.4, s: 24 },
    { t: 'Święty Mikołaj\n24. 12.', k: 'svetci', g: 'v', lon: 20.6, lat: 51.9, s: 24 },
    { t: 'Svjatyj Mykolaj\n6. 12.', k: 'svetci', g: 'v', lon: 31.0, lat: 49.2, s: 26 },
    { t: 'Santa Lucia\n13. 12.', k: 'svetci', g: 'l', lon: 10.2, lat: 45.15, s: 26 },
    { t: '13 jólasveinar', k: 'sever', lon: -18.6, lat: 64.9, s: 22 },
    { t: 'Julenissen', k: 'sever', lon: 9.3, lat: 61.2, s: 22 },
    { t: 'Jultomten', k: 'sever', lon: 15.2, lat: 62.3, s: 22 },
    { t: 'Joulupukki', k: 'sever', lon: 26.2, lat: 63.0, s: 24 },
    { t: 'Los Reyes\nMagos', k: 'kralove', lon: -3.8, lat: 39.9, s: 26 },
    { t: 'Olentzero', k: 'kralove', lon: -2.4, lat: 43.0, s: 15 },
    { t: 'Tió de Nadal', k: 'kralove', lon: 1.5, lat: 41.75, s: 15 },
    { t: 'Děda Mráz', k: 'novyrok', lon: 37.5, lat: 56.3, s: 26 },
    { t: 'Deda Mraz', k: 'novyrok', lon: 20.8, lat: 44.0, s: 16 },
    { t: 'Agios Vasilis', k: 'novyrok', lon: 22.0, lat: 39.4, s: 20 },
  ],
  kdy: [
    { t: '24. 12. večer', k: 'd24', lon: 15.4, lat: 50.4, s: 28 },
    { t: '24. 12.', k: 'd24', lon: 15.2, lat: 62.3, s: 24 },
    { t: '24. 12.', k: 'd24', lon: -18.6, lat: 64.9, s: 22 },
    { t: '25. 12. ráno', k: 'd25', lon: -1.6, lat: 52.6, s: 24 },
    { t: '25. 12.', k: 'd25', lon: 2.4, lat: 46.6, s: 24 },
    { t: '25. 12.', k: 'd25', lon: 13.2, lat: 42.3, s: 22 },
    { t: 'o půlnoci', k: 'd25', lon: -8.0, lat: 39.8, s: 16 },
    { t: '5. 12. večer', k: 'd6pros', lon: 5.4, lat: 52.3, s: 17 },
    { t: '13. 12.', k: 'd6pros', lon: 10.2, lat: 45.15, s: 16 },
    { t: '6. 12.', k: 'd6pros', lon: 31.0, lat: 49.2, s: 24 },
    { t: '6. 1.', k: 'd6led', lon: -3.8, lat: 40.0, s: 30 },
    { t: '1. 1.', k: 'd1led', lon: 37.5, lat: 56.3, s: 30 },
    { t: '1. 1.', k: 'd1led', lon: 22.0, lat: 39.4, s: 22 },
  ],
};

// Kroky scrolly: silne = kategorie v plné barvě, slabe = světlým odstínem (už ukázané),
// popisky = '*' (popisky silných kategorií) nebo seznam textů.
const kroky = [
  { soubor: 'mapa-01-cesko', vrstva: 'uvod', silne: ['cz'], slabe: [], popisky: '*' },
  { soubor: 'mapa-02-jezisek', vrstva: 'kdo', silne: ['jezisek'], slabe: [], popisky: '*' },
  { soubor: 'mapa-03-dedove', vrstva: 'kdo', silne: ['dedvanoc'], slabe: ['jezisek'], popisky: '*', skupiny: ['h'] },
  { soubor: 'mapa-03b-pobalti', vrstva: 'kdo', silne: ['dedvanoc'], slabe: ['jezisek'], popisky: '*', skupiny: ['b'] },
  { soubor: 'mapa-04-svetci', vrstva: 'kdo', silne: ['svetci'], slabe: ['jezisek', 'dedvanoc'], popisky: '*', skupiny: ['z'] },
  { soubor: 'mapa-04b-svetci', vrstva: 'kdo', silne: ['svetci'], slabe: ['jezisek', 'dedvanoc'], popisky: '*', skupiny: ['v', 'l'] },
  { soubor: 'mapa-05-sever', vrstva: 'kdo', silne: ['sever'], slabe: ['jezisek', 'dedvanoc', 'svetci'], popisky: '*' },
  { soubor: 'mapa-06-kralove', vrstva: 'kdo', silne: ['kralove'], slabe: ['jezisek', 'dedvanoc', 'svetci', 'sever', 'novyrok'], popisky: '*' },
  { soubor: 'mapa-07-novy-rok', vrstva: 'kdo', silne: ['novyrok'], slabe: ['jezisek', 'dedvanoc', 'svetci', 'sever'], popisky: '*' },
  { soubor: 'mapa-08-kdo', vrstva: 'kdo', silne: ['*'], slabe: [], popisky: [], legenda: 'Kdo nosí dárky', slavnostni: true },
  // hodiny Štědrého dne: kdy se obvykle začínají rozbalovat dárky (místní čas, orientačně; ../casy-nadilky.md)
  { soubor: 'mapa-09-hodiny-15', vrstva: 'cas', moment: 1, popisky: '*', hodiny: { h: 16, den: 'Štědrý den', popis: '15–17 h' } },
  { soubor: 'mapa-10-hodiny-17', vrstva: 'cas', moment: 2, popisky: '*', hodiny: { h: 17, den: 'Štědrý den', popis: 'kolem 17 h' } },
  { soubor: 'mapa-11-hodiny-19', vrstva: 'cas', moment: 3, popisky: '*', hodiny: { h: 19, den: 'Po večeři', popis: '18–20 h' } },
  { soubor: 'mapa-12-hodiny-21', vrstva: 'cas', moment: 4, popisky: '*', hodiny: { h: 21, m: 30, den: 'Pozdě večer', popis: '20–23 h' } },
  { soubor: 'mapa-13-hodiny-pulnoc', vrstva: 'cas', moment: 5, popisky: '*', hodiny: { h: 0, den: 'Z 24. na 25. 12.', popis: 'o půlnoci' } },
  { soubor: 'mapa-14-hodiny-rano', vrstva: 'cas', moment: 6, popisky: '*', hodiny: { h: 8, den: 'Ráno 25. prosince', popis: '7–9 h' }, svitani: true },
  { soubor: 'mapa-15-jindy', vrstva: 'kdy', silne: ['d6pros', 'd1led', 'd6led'], slabe: ['d24', 'd25'], popisky: '*' },
  { soubor: 'mapa-16-kdy', vrstva: 'kdy', silne: ['*'], slabe: [], popisky: [], legenda: 'Kdy se rozbalují dárky' },
];
// Vrstva „cas“: v kolikátém okamžiku hodin se země rozsvítí (1–6). „a/b“ = část rodin od okamžiku a
// (šrafovaně), všichni od okamžiku b. Podklady: ../casy-nadilky.md
kategorie.cas = { zap: { barva: '#de1743', svetla: '#ff8099', text: '#a81134' } };
prirazeni.cas = {
  SE: 1,
  FI: 2, DE: '2/3', AT: '2/3',
  CZ: 3, SK: 3, PL: 3, HU: 3, NO: 3, IS: 3, FO: 3, AX: 3, CH: 3, LI: 3, EE: 3, LV: 3, SI: 3, BG: 3, RO: '3/6', HR: '3/6', FRF11: 3, FRF12: 3, ITH10: 3,
  DK: 4, LT: 4, FR: '4/6',
  PT: 5, IT: '5/6',
  UK: 6, IE: 6, MT: 6, IM: 6, JE: 6, GG: 6, GI: 6, MC: 6, SM: 6, VA: 6, MD: 6,
};
popisky.cas = [
  { t: 'Švédsko', m: 1, lon: 15.2, lat: 62.3, s: 24 },
  { t: 'Finsko', m: 2, lon: 26.2, lat: 63.0, s: 24 },
  { t: 'Německo', m: 2, lon: 10.3, lat: 51.2, s: 22 },
  { t: 'Rakousko', m: 2, lon: 14.3, lat: 47.5, s: 18 },
  { t: 'Česko', m: 3, lon: 15.4, lat: 49.8, s: 24 },
  { t: 'Polsko', m: 3, lon: 19.3, lat: 52.1, s: 24 },
  { t: 'Norsko', m: 3, lon: 11.0, lat: 64.2, s: 22 },
  { t: 'Island', m: 3, lon: -18.6, lat: 64.9, s: 22 },
  { t: 'Maďarsko', m: 3, lon: 19.4, lat: 47.1, s: 17 },
  { t: 'Rumunsko', m: 3, lon: 24.9, lat: 45.9, s: 19 },
  { t: 'Dánsko', m: 4, lon: 9.2, lat: 56.15, s: 16 },
  { t: 'Litva', m: 4, lon: 23.9, lat: 55.3, s: 16 },
  { t: 'Francie', m: 4, lon: 2.4, lat: 46.6, s: 24 },
  { t: 'Portugalsko', m: 5, lon: -8.0, lat: 39.8, s: 15 },
  { t: 'Itálie', m: 5, lon: 13.2, lat: 42.3, s: 22 },
  { t: 'Británie', m: 6, lon: -1.6, lat: 52.6, s: 22 },
  { t: 'Irsko', m: 6, lon: -8.0, lat: 53.2, s: 18 },
  { t: 'Francie', m: 6, lon: 2.4, lat: 46.6, s: 24 },
  { t: 'Itálie', m: 6, lon: 13.2, lat: 42.3, s: 22 },
];
// úvodní krok: jen Česko
kategorie.uvod = { cz: kategorie.kdo.jezisek };
prirazeni.uvod = { CZ: 'cz' };
popisky.uvod = [{ t: 'Ježíšek', k: 'cz', lon: 15.4, lat: 49.8, s: 30 }];

module.exports = {
  velikost: 1400,
  okraj: 10,
  stred: [12, 53],
  // rámec mapy: Island – Ural – Kypr – Gibraltar
  ramec: [[-24, 64], [-10, 36], [40, 36], [42, 62], [8, 71], [-18, 66]],
  // těsnější rámce: Evropa vyplní celou plochu, okraje se smí oříznout (Kateřina 26. 12. 2026)
  ramecMobil: [[-12, 63], [-9, 36.5], [36, 36.5], [36, 62], [16, 70.5]],
  ramecSiroka: [[-23, 64.5], [-9.5, 36.3], [38, 36.3], [38, 62], [20, 71]],
  pismo: 22,
  rozdeleni: { DE: 2, CH: 3, IT: 3, FR: 3, PL: 2 },
  legendaSloupec: 238,
  legendaY: 362,
  // legenda v jednom sloupci západně od Islandu a pod ním (Kateřina 26. 12. 2026)
  legendaSirka: 196,
  // ztlumení barevných map jako na coveru (průhlednost výplní na noční modři, např. 0.82) – zatím neschváleno, 1 = plné barvy
  ztlumeni: 1,
  legendaOdsazeniZapad: 140,
  meritkoPisma: 1.4,
  // ciferník v Atlantiku mezi Islandem a Irskem
  hodiny: { cx: 168, cy: 446, r: 122 },
  evropa,
  kategorie,
  prirazeni,
  popisky,
  kroky,
  // noční verze pro hodiny Štědrého dne (brandNavy, brandYellow a barvy žároviček ze závazné palety)
  noc: {
    more: '#101432', zem: '#2f325c', mimo: '#2f325c', hranice: '#4c4f8e',
    sviti: '#bd9103', novy: '#ffdc33', zare: '#fff0b3', text: '#101432', halo: '#fff7d9',
    cifernik: '#bcc4df', ruce: '#fff0b3', zarovky: ['#ffdc33', '#fff0b3', '#ff934d', '#ffcf02'],
  },
  // žárovičky na denních mapách (závazná paleta): červená, zlatá, ledová, oranžová, mátová, smetanová
  zarovky: { rozestup: 17, barvy: ['#de1743', '#ffcf02', '#5fcce6', '#ff7f2a', '#12b886', '#fff0b3'] },
  // slavnostní souhrnná mapa: plné barvy na noční obloze
  slavnostni: { more: '#101432', zem: '#2f325c', mimo: '#2f325c', hranice: '#101432', text: '#101432' },
  barvy: { more: '#fdfbf7', zem: '#e9e9dd', mimo: '#f3f1e9', hranice: '#ffffff', text: '#101432' },
};
