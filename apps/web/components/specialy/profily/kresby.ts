// Řada Profily – kreslené karty (Kateřina 30. 11. 2026): tužková kresba (transparentní PNG 627×627) na barvě osobnosti.
// Používá je hero hlavička profilu (ProfilHero) a stejnou kompozici mají covery (tools/profil-cover.cjs → kresba()).
// - barva = schéma z coverů (BARVY v tools/profil-cover.cjs – při změně upravit obojí),
// - text = strana textu: tam, kam se kresba dívá ('vpravo' = kresba vlevo); při přímém pohledu 'vlevo'. Kresbu nezrcadlit.
// - jméno a krátký příběh se berou z frontmatteru článku (coverTitulek, coverPodtitulek).
// Soubory kreseb: zdroj Desktop/Mahdalova & Skop/Profily/kresby/ (mimo git); na webu z CDN (KRESBY_BASE).

export type BarvaProfilu = 'ametyst' | 'teal' | 'vinova' | 'cokolada' | 'kralovska' | 'smaragd' | 'koralova' | 'navy'
  // pestřejší střední odstíny (Kateřina 5. 12. 2026: „ať je to pestrý, ne jen nejtmavší“); bílý text má kontrast ≥ 5,3 : 1
  | 'losos' | 'karmin' | 'ruzova' | 'purpur' | 'oranzova' | 'modra' | 'tyrkys' | 'zelena'
  // další modré a oranžová podle stranické barvy (Kateřina 5. 12. 2026: ODS, SDKÚ, HZDS modré v různých odstínech; ČSSD oranžová)
  | 'modra2' | 'navy2' | 'navy3' | 'oceanska' | 'cihlova'
  // Smer červená (Pellegrini vedle Ficovy vínové) a ČSSD oranžová pro Zemana (Kateřina 5. 12. 2026)
  | 'malinova' | 'rezava'
  // Špidla (ČSSD) teplá oříšková, Fiala (ODS) levandulově modrá – další odstíny stranických barev (6. 12. 2026)
  | 'oriskova' | 'levandulova';

/** pozadí / akcent – stejné hodnoty jako BARVY v tools/profil-cover.cjs (paleta ThemeProvider.tsx) */
export const BARVY_PROFILU: Record<BarvaProfilu, [string, string]> = {
  ametyst: ['#351040', '#ffcf02'],
  teal: ['#023440', '#ffcf02'],
  vinova: ['#431320', '#ffcf02'],
  cokolada: ['#24150b', '#f76800'],
  kralovska: ['#272a59', '#ffcf02'],
  smaragd: ['#042319', '#4fd6b4'],
  koralova: ['#7d1810', '#ffcf02'],
  navy: ['#101432', '#de1743'],
  losos: ['#c93020', '#fff7d9'], // brandCoralRed.7, akcent brandYellow.1
  karmin: ['#a81134', '#ffcf02'], // brand.8 (karmínová)
  ruzova: ['#a03250', '#ffcf02'], // brandDeepRed.6
  purpur: ['#9f319e', '#fff7d9'], // brandAmethyst.6, akcent brandYellow.1
  oranzova: ['#994800', '#fff7d9'], // brandOrange.8, akcent brandYellow.1
  modra: ['#4a51ab', '#ffcf02'], // brandRoyalBlue.6
  tyrkys: ['#06677d', '#fff7d9'], // brandTeal.7, akcent brandYellow.1
  zelena: ['#0b6b4e', '#fff7d9'], // brandEmeraldMint.7, akcent brandYellow.1
  modra2: ['#383d82', '#ffcf02'], // brandRoyalBlue.7
  navy2: ['#4c4f8e', '#ffcf02'], // brandNavy.7
  navy3: ['#2f325c', '#ffcf02'], // brandNavy.8
  oceanska: ['#044d5e', '#ffcf02'], // brandTeal.8
  cihlova: ['#a32318', '#fff7d9'], // brandCoralRed.8, akcent brandYellow.1
  malinova: ['#812840', '#ffcf02'], // brandDeepRed.7
  rezava: ['#663200', '#ffc89f'], // brandOrange.9, akcent brandOrange.2
  oriskova: ['#8b6240', '#ffcf02'], // brandChocolate.5 (kontrast 5,4 : 1)
  levandulova: ['#6267a3', '#ffcf02'], // brandNavy.6 (kontrast 5,3 : 1)
};

/** Listy archivu v hlavičce: [ostatní listy, list této osobnosti] – světlé odstíny škály pozadí (ThemeProvider.tsx),
 *  aby listy nesplývaly se štítkem a jménem v akcentu (Kateřina 1. 12. 2026). */
export const BARVY_LISTU: Record<BarvaProfilu, [string, string]> = {
  ametyst: ['#c49ad8', '#e0c8ee'], // brandAmethyst.3 / .2
  teal: ['#5fcce6', '#8cdfef'], // brandTeal.3 / .2
  vinova: ['#e87c91', '#efa0af'], // brandDeepRed.3 / .2
  cokolada: ['#c19a78', '#d4b89e'], // brandChocolate.3 / .2
  kralovska: ['#899aeb', '#a9b5f0'], // brandRoyalBlue.3 / .2
  smaragd: ['#c2f0e4', '#e8f9f4'], // brandEmeraldMint.1 / .0 (akcent je mint .4)
  koralova: ['#ff7e6e', '#ffa99c'], // brandCoralRed.3 / .2
  navy: ['#a6b0d4', '#bcc4df'], // brandNavy.3 / .2
  losos: ['#ff7e6e', '#ffa99c'], // brandCoralRed.3 / .2
  karmin: ['#ff8099', '#ffb3c0'], // brand.2 / .1
  ruzova: ['#efa0af', '#f5c4c9'], // brandDeepRed.2 / .1
  purpur: ['#e0c8ee', '#f3eaf8'], // brandAmethyst.2 / .1
  oranzova: ['#fda668', '#ffc89f'], // brandOrange.3 / .2
  modra: ['#a9b5f0', '#c9d0f5'], // brandRoyalBlue.2 / .1
  tyrkys: ['#8cdfef', '#b8eff6'], // brandTeal.2 / .1
  zelena: ['#9be8d4', '#c2f0e4'], // brandEmeraldMint.2 / .1
  modra2: ['#899aeb', '#a9b5f0'], // brandRoyalBlue.3 / .2
  navy2: ['#bcc4df', '#d2d8e9'], // brandNavy.2 / .1
  navy3: ['#a6b0d4', '#bcc4df'], // brandNavy.3 / .2
  oceanska: ['#5fcce6', '#8cdfef'], // brandTeal.3 / .2
  cihlova: ['#ff7e6e', '#ffa99c'], // brandCoralRed.3 / .2
  malinova: ['#e87c91', '#efa0af'], // brandDeepRed.3 / .2
  rezava: ['#fda668', '#ffc89f'], // brandOrange.3 / .2
  oriskova: ['#d4b89e', '#e6d5c3'], // brandChocolate.2 / .1
  levandulova: ['#bcc4df', '#d2d8e9'], // brandNavy.2 / .1
};

// Kresby pro web: WebP max. 900 px na CDN shared/profily/kresby/<kresba>.webp (scripts/upload_media.py). Hlavička
// s kresbou se ukáže jen u profilu s coverPodtitulek – před tím kresbu nahrát, jinak bude obrázek prázdný.
export const KRESBY_BASE = 'https://media.datatimes.org/shared/profily/kresby/';

// sitotisk = doladění rastrového pole podle kompozice: strana obrázku (výchozí za týlem, od textu) a směr ve stupních
export type Kresba = { kresba: string; barva: BarvaProfilu; text: 'vlevo' | 'vpravo'; sitotisk?: { strana?: 'vlevo' | 'vpravo'; uhel?: number; posunA?: [number, number]; motiv?: string; zluta?: number; posunZ?: [number, number] } };

// Strana textu podle pohledu kresby (kontrola všech 42 kreseb 30. 11. 2026): vpravo = dívá se doprava (i slabě,
// u Kneissl a Pellegriniho rozhodují oči); přímo nebo doleva = text vlevo. Moravčík a Nečas hledí těsně k pravému okraji.
// Revize Kateřiny 7. 12. 2026: hlava i oči jdou zleva doprava → text vpravo (prohozeni Topolánek, Klaus, Havel,
// Gašparovič, Kiska, Čaputová); Dzurinda je skoro na střed, ale rameno ho stáčí → text vlevo. Když se pohled a
// natočení těla rozcházejí, rozhoduje dominantní natočení těla, ne oči (Pellegrini zůstává).
export const KRESBY: Record<string, Kresba> = {
  'kontext-2026-08-27-dolly-parton': { kresba: 'dolly-parton-v2', barva: 'ruzova', text: 'vpravo', sitotisk: { posunA: [-0.28, 0.15] } }, // dívá se doprava
  'profil-andrej-babis': { kresba: 'andrej-babis-v2', barva: 'modra', text: 'vlevo' },
  'profil-andrej-kiska': { kresba: 'andrej-kiska-v2', barva: 'cihlova', text: 'vpravo' },
  'profil-bohuslav-sobotka': { kresba: 'bohuslav-sobotka', barva: 'cihlova', text: 'vlevo' },
  'profil-donald-trump': { kresba: 'donald-trump-v2', barva: 'karmin', text: 'vpravo' },
  'profil-eduard-heger': { kresba: 'eduard-heger-v2', barva: 'smaragd', text: 'vlevo' },
  'profil-elon-musk': { kresba: 'elon-musk', barva: 'teal', text: 'vpravo' },
  'profil-friedrich-merz': { kresba: 'friedrich-merz-v2', barva: 'navy', text: 'vlevo' },
  'profil-giorgia-meloni': { kresba: 'giorgia-meloni-v2', barva: 'modra2', text: 'vlevo' },
  'profil-igor-matovic': { kresba: 'igor-matovic-v2', barva: 'zelena', text: 'vlevo' },
  'profil-ivan-gasparovic': { kresba: 'ivan-gasparovic', barva: 'karmin', text: 'vpravo' },
  'profil-iveta-radicova': { kresba: 'iveta-radicova', barva: 'oceanska', text: 'vlevo', sitotisk: { strana: 'vlevo' } },
  'profil-jan-fischer': { kresba: 'jan-fischer-v2', barva: 'zelena', text: 'vlevo' },
  'profil-jiri-paroubek': { kresba: 'jiri-paroubek', barva: 'losos', text: 'vlevo' },
  'profil-jiri-rusnok': { kresba: 'jiri-rusnok-v2', barva: 'smaragd', text: 'vpravo' },
  'profil-josef-tosovsky': { kresba: 'josef-tosovsky-v2', barva: 'purpur', text: 'vlevo' },
  'profil-jozef-moravcik': { kresba: 'jozef-moravcik', barva: 'kralovska', text: 'vpravo' },
  'profil-kamala-harris': { kresba: 'kamala-harris', barva: 'modra', text: 'vlevo' },
  'profil-karin-kneissl': { kresba: 'karin-kneissl', barva: 'purpur', text: 'vlevo' },
  'profil-karol-nawrocki': { kresba: 'karol-nawrocki-v2', barva: 'navy2', text: 'vlevo' },
  'profil-klan-bolsonaro': { kresba: 'klan-bolsonaru', barva: 'cokolada', text: 'vlevo' },
  'profil-ludovit-odor': { kresba: 'ludovit-odor', barva: 'tyrkys', text: 'vlevo' },
  'profil-luiz-inacio-lula-da-silva': { kresba: 'luiz-inacio-lula-da-silva', barva: 'koralova', text: 'vlevo' },
  'profil-michal-kovac': { kresba: 'michal-kovac', barva: 'navy3', text: 'vlevo' },
  'profil-mikulas-dzurinda': { kresba: 'mikulas-dzurinda-v2', barva: 'teal', text: 'vlevo' },
  'profil-michael-jackson': { kresba: 'michael-jackson-v4', barva: 'losos', text: 'vlevo' },
  'profil-barack-obama': { kresba: 'barack-obama', barva: 'kralovska', text: 'vpravo' },
  'profil-michelle-obama': { kresba: 'michelle-obama-v2', barva: 'oceanska', text: 'vpravo', sitotisk: { strana: 'vpravo', posunA: [-0.15, 0] } },
  'profil-milos-zeman': { kresba: 'milos-zeman-v2', barva: 'rezava', text: 'vlevo' },
  'profil-mirek-topolanek': { kresba: 'mirek-topolanek-v2', barva: 'modra2', text: 'vpravo' },
  'profil-nicolas-sarkozy': { kresba: 'nicolas-sarkozy', barva: 'navy', text: 'vlevo' },
  'profil-nicusor-dan': { kresba: 'nicusor-dan-v2', barva: 'modra', text: 'vlevo' },
  'profil-peter-pellegrini': { kresba: 'peter-pellegrini-v2', barva: 'malinova', text: 'vlevo' },
  'profil-peter-thiel': { kresba: 'peter-thiel-v2', barva: 'vinova', text: 'vlevo' },
  'profil-petr-fiala': { kresba: 'petr-fiala-v2', barva: 'levandulova', text: 'vlevo' },
  'profil-petr-necas': { kresba: 'petr-necas-v2', barva: 'navy2', text: 'vpravo' },
  'profil-petr-pavel': { kresba: 'petr-pavel-v2', barva: 'tyrkys', text: 'vlevo' },
  'profil-robert-fico': { kresba: 'robert-fico-v2', barva: 'vinova', text: 'vlevo' },
  'profil-rudolf-schuster': { kresba: 'rudolf-schuster', barva: 'vinova', text: 'vlevo' },
  'profil-stanislav-gross': { kresba: 'stanislav-gross', barva: 'oranzova', text: 'vpravo' },
  'profil-vaclav-havel': { kresba: 'vaclav-havel-v2', barva: 'koralova', text: 'vpravo' },
  'profil-vaclav-klaus': { kresba: 'vaclav-klaus-v2', barva: 'kralovska', text: 'vpravo' },
  'profil-vladimir-meciar': { kresba: 'vladimir-meciar', barva: 'navy', text: 'vlevo' },
  'profil-vladimir-putin': { kresba: 'vladimir-putin-v2', barva: 'ametyst', text: 'vlevo' },
  'profil-vladimir-spidla': { kresba: 'vladimir-spidla-v2', barva: 'oriskova', text: 'vlevo' },
  'profil-alzbeta-ii': { kresba: 'alzbeta-ii', barva: 'ametyst', text: 'vlevo' },
  'profil-karel-iii': { kresba: 'karel-iii', barva: 'smaragd', text: 'vlevo' },
  'profil-princezna-diana': { kresba: 'princezna-diana', barva: 'tyrkys', text: 'vlevo' },
  'profil-ronald-reagan': { kresba: 'ronald-reagan', barva: 'modra2', text: 'vlevo' },
  'profil-estee-lauder': { kresba: 'estee-lauder', barva: 'oceanska', text: 'vpravo' },
  'profil-madonna': { kresba: 'madonna', barva: 'karmin', text: 'vlevo' },
  'profil-simon-cowell': { kresba: 'simon-cowell', barva: 'oranzova', text: 'vlevo' },
  'profil-heidi-klum': { kresba: 'heidi-klum', barva: 'purpur', text: 'vpravo' },
  'profil-david-walliams': { kresba: 'david-walliams', barva: 'levandulova', text: 'vlevo' },
  'profil-jeffrey-epstein': { kresba: 'jeffrey-epstein', barva: 'vinova', text: 'vlevo' },
  'profil-ghislaine-maxwell': { kresba: 'ghislaine-maxwell', barva: 'teal', text: 'vpravo' },
  'profil-andrew-mountbatten-windsor': { kresba: 'andrew-mountbatten-windsor', barva: 'cokolada', text: 'vpravo' },
  // várka žen (21. 12. 2026)
  'profil-angela-merkel': { kresba: 'angela-merkel', barva: 'kralovska', text: 'vlevo' },
  'profil-dilma-rousseff': { kresba: 'dilma-rousseff', barva: 'karmin', text: 'vlevo' },
  'profil-marie-curie-sklodowska': { kresba: 'marie-curie-sklodowska', barva: 'smaragd', text: 'vlevo' },
  'profil-ada-lovelace': { kresba: 'ada-lovelace', barva: 'ametyst', text: 'vlevo' },
  'profil-rosalind-franklin': { kresba: 'rosalind-franklin', barva: 'oceanska', text: 'vlevo' },
  'profil-eleanor-roosevelt': { kresba: 'eleanor-roosevelt', barva: 'modra2', text: 'vlevo' },
  'profil-malala-jusufzaj': { kresba: 'malala-jusufzaj', barva: 'purpur', text: 'vpravo' },
  'profil-milada-horakova': { kresba: 'milada-horakova', barva: 'navy', text: 'vlevo' },
  'profil-frida-kahlo': { kresba: 'frida-kahlo', barva: 'zelena', text: 'vlevo' },
  'profil-virginia-woolf': { kresba: 'virginia-woolf', barva: 'malinova', text: 'vlevo' },
  'profil-coco-chanel': { kresba: 'coco-chanel', barva: 'navy3', text: 'vlevo' },
  'profil-sanae-takaici': { kresba: 'sanae-takaici', barva: 'ruzova', text: 'vlevo' },
  'profil-ursula-von-der-leyen': { kresba: 'ursula-von-der-leyen', barva: 'modra', text: 'vlevo' },
  'profil-matka-tereza': { kresba: 'matka-tereza', barva: 'tyrkys', text: 'vlevo' },
  'profil-claudia-sheinbaum': { kresba: 'claudia-sheinbaum', barva: 'vinova', text: 'vlevo' },
  'profil-reshma-kewalramani': { kresba: 'reshma-kewalramani', barva: 'levandulova', text: 'vlevo' },
  'profil-melinda-french-gates': { kresba: 'melinda-french-gates', barva: 'teal', text: 'vlevo' },
  'profil-safeena-husain': { kresba: 'safeena-husain', barva: 'oranzova', text: 'vlevo' },
  'profil-beyonce': { kresba: 'beyonce', barva: 'oriskova', text: 'vpravo' },
  'profil-chloe-zhao': { kresba: 'chloe-zhao', barva: 'navy2', text: 'vlevo' },
  'profil-sydney-mclaughlin-levrone': { kresba: 'sydney-mclaughlin-levrone', barva: 'cihlova', text: 'vlevo' },
  'profil-zuzana-caputova': { kresba: 'zuzana-caputova-v2', barva: 'purpur', text: 'vpravo' },
};

// Kresby s rovným ořezem v2 (12. 12. 2026: řez níž pod rameny – Profily/kresby/rovny-orez-v2.py z původních kreseb),
// v hlavičce stojí na polici listů. Klíč = jméno souboru v Profily/kresby/rovny-orez-v2/, hodnota = výška / šířka.
// WebP 900 px na CDN shared/profily/kresby-rovne-v2/<jméno>.webp (v1 bez ramen zůstává na kresby-rovne/). Dolly Parton od 12. 12. 2026 s rovným ořezem hlavy (po ramena až s novou kresbou).
export const KRESBY_ROVNE_BASE = process.env.NEXT_PUBLIC_KRESBY_ROVNE_BASE ?? 'https://media.datatimes.org/shared/profily/kresby-rovne-v2/';
export const KRESBY_ROVNE: Record<string, number> = {
  'andrej-babis': 0.969, 'andrej-kiska': 0.953, 'barack-obama': 0.968, 'bohuslav-sobotka': 0.944, 'dolly-parton': 0.948,
  'donald-trump': 0.952, 'eduard-heger': 0.966, 'friedrich-merz': 0.953, 'giorgia-meloni': 0.959, 'igor-matovic': 0.962,
  'ivan-gasparovic': 0.917, 'iveta-radicova': 0.898, 'jan-fischer': 0.957, 'jiri-paroubek': 0.916, 'jiri-rusnok': 0.959,
  'josef-tosovsky': 0.951, 'jozef-moravcik': 0.906, 'kamala-harris': 0.944, 'karin-kneissl': 0.942, 'karol-nawrocki': 0.962,
  'ludovit-odor': 0.946, 'michael-jackson-v4': 0.948, 'michal-kovac': 0.926, 'michelle-obama-v2': 0.966, 'mikulas-dzurinda': 0.961,
  'milos-zeman': 0.946, 'mirek-topolanek': 0.95, 'nicusor-dan': 0.957, 'peter-pellegrini': 0.957, 'peter-thiel': 0.967,
  'petr-fiala': 0.962, 'petr-necas-v2': 0.966, 'petr-pavel': 0.968, 'robert-fico': 0.948, 'rudolf-schuster': 0.913,
  'stanislav-gross': 0.969, 'vaclav-havel': 0.952, 'vaclav-klaus': 0.948, 'vladimir-meciar': 0.902, 'vladimir-putin': 0.95,
  'vladimir-spidla': 0.944, 'zuzana-caputova': 0.956,
};

// Sada F2.2 „Výrazný tah“ (Kateřina 13. 12. 2026): hotový obrázek sítotisk + ostrá kresba 1500 × 1200 (stejný jako na coverech),
// WebP 1200 px na CDN shared/profily/f22-v2/<slug>.webp (v2: busty doplněné až dolů). Hodnota = strana TEXTU podle kompozice (kresba je na druhé straně).
export const KRESBY_F22_BASE = process.env.NEXT_PUBLIC_KRESBY_F22_BASE ?? 'https://media.datatimes.org/shared/profily/f22-v2/';
export const KRESBY_F22: Record<string, 'vlevo' | 'vpravo'> = { 'andrej-babis': 'vpravo', 'andrej-kiska': 'vpravo', 'barack-obama': 'vpravo', 'bohuslav-sobotka': 'vlevo', 'dolly-parton': 'vpravo', 'donald-trump': 'vpravo', 'eduard-heger': 'vlevo', 'friedrich-merz': 'vlevo', 'giorgia-meloni': 'vlevo', 'igor-matovic': 'vlevo', 'ivan-gasparovic': 'vpravo', 'ivana-tykac': 'vlevo', 'iveta-radicova': 'vlevo', 'jan-fischer': 'vlevo', 'jiri-paroubek': 'vlevo', 'jiri-rusnok': 'vpravo', 'josef-tosovsky': 'vlevo', 'jozef-moravcik': 'vpravo', 'kamala-harris': 'vlevo', 'karin-kneissl': 'vlevo', 'karol-nawrocki': 'vlevo', 'ludovit-odor': 'vlevo', 'michael-jackson': 'vlevo', 'michal-kovac': 'vlevo', 'michelle-obama': 'vpravo', 'mikulas-dzurinda': 'vpravo', 'milos-zeman': 'vlevo', 'mirek-topolanek': 'vpravo', 'nicusor-dan': 'vlevo', 'pavel-tykac': 'vlevo', 'peter-pellegrini': 'vlevo', 'peter-thiel': 'vlevo', 'petr-fiala': 'vpravo', 'petr-necas': 'vpravo', 'petr-pavel': 'vpravo', 'robert-fico': 'vlevo', 'rudolf-schuster': 'vlevo', 'stanislav-gross': 'vpravo', 'stephen-miller': 'vlevo', 'vaclav-havel': 'vlevo', 'vaclav-klaus': 'vlevo', 'vladimir-meciar': 'vlevo', 'vladimir-putin': 'vlevo', 'vladimir-spidla': 'vpravo', 'zuzana-caputova': 'vpravo', 'alzbeta-ii': 'vlevo', 'karel-iii': 'vlevo', 'princezna-diana': 'vlevo', 'ronald-reagan': 'vlevo', 'estee-lauder': 'vpravo', 'madonna': 'vlevo', 'simon-cowell': 'vlevo', 'heidi-klum': 'vpravo', 'david-walliams': 'vlevo', 'jeffrey-epstein': 'vlevo', 'ghislaine-maxwell': 'vpravo', 'andrew-mountbatten-windsor': 'vpravo', 'angela-merkel': 'vlevo', 'dilma-rousseff': 'vlevo', 'marie-curie-sklodowska': 'vlevo', 'ada-lovelace': 'vlevo', 'rosalind-franklin': 'vlevo', 'eleanor-roosevelt': 'vlevo', 'malala-jusufzaj': 'vpravo', 'milada-horakova': 'vlevo', 'frida-kahlo': 'vlevo', 'virginia-woolf': 'vlevo', 'coco-chanel': 'vlevo', 'sanae-takaici': 'vlevo', 'ursula-von-der-leyen': 'vlevo', 'matka-tereza': 'vlevo', 'claudia-sheinbaum': 'vlevo', 'reshma-kewalramani': 'vlevo', 'melinda-french-gates': 'vlevo', 'safeena-husain': 'vlevo', 'beyonce': 'vpravo', 'chloe-zhao': 'vlevo', 'sydney-mclaughlin-levrone': 'vlevo', 'elon-musk': 'vpravo', 'luiz-inacio-lula-da-silva': 'vlevo', 'nicolas-sarkozy': 'vlevo' };

// opravené obrázky pod jiným jménem (CDN je neměnné): Jackson s krkem a límcem (Kateřina 13. 12. 2026);
// vlastní barvy sítotisku (Kateřina 13. 12. 2026): Trump tahy baby růžové #ffb3c0; Gross vlevo zlatá #a47d03,
// vpravo oranžová #fda668, jemná horní mřížka nugátová #a87d58 posunutá doprava a dolů;
// Trump: nová podkladová kresba od Kateřiny (v3, Profily/kresby/donald-trump-v3.webp), napasovaná na polohu hlavy staré, sítotisk beze změny (13. 12. 2026)
const KRESBY_F22_SOUBOR: Record<string, string> = { 'michael-jackson': 'michael-jackson-krk', 'donald-trump': 'donald-trump-barvy-v3', 'stanislav-gross': 'stanislav-gross-barvy' };

// Hlavička jako přesné zrcadlo varianty „text vlevo“: obrázek vlevo, štítek, jméno, titulek i logo vpravo, zarovnané doprava,
// pro osobnosti, které se dívají zleva doprava, ale kompozice F2.2 je má vpravo (Kateřina 13. 12. 2026: „prostě zrcadlově převrať“,
// kresba se nepřetáčí). Hodnota = soubor na CDN bez ořezu vpravo: sítotisk vykreslený kódem exportu na plátno 1620 px
// (WebP 1296 × 960, prvních 1200 px = původní obrázek), tahy končí vlastními konci – ProfilHero ho nechá přesahovat pod titulek.
// Kontrola směru pohledu všech 45 kreseb 13. 12. 2026: jednoznačně jen Dolly a Michelle Obama; Babiš (dívá se doprava) schválen Kateřinou týž den.
const KRESBY_F22_ZRCADLO: Record<string, string> = { 'dolly-parton': 'dolly-parton-cela-v2', 'michelle-obama': 'michelle-obama-cela', 'andrej-babis': 'andrej-babis-cela', 'petr-necas': 'petr-necas', 'jiri-rusnok': 'jiri-rusnok', 'estee-lauder': 'estee-lauder', 'heidi-klum': 'heidi-klum', 'ghislaine-maxwell': 'ghislaine-maxwell', 'andrew-mountbatten-windsor': 'andrew-mountbatten-windsor', 'malala-jusufzaj': 'malala-jusufzaj', 'beyonce': 'beyonce', 'elon-musk': 'elon-musk' }; // Nečas a Rusnok: hlava i tělo míří doprava (Kateřina 17. 12. 2026)

// Posun obrázku v hlavičce v % šířky rámu, aby se tahy na vnějším okraji neusekly (Kateřina 17. 12. 2026)
const KRESBY_F22_POSUN: Record<string, number> = { 'andrej-kiska': 1.9, 'barack-obama': 9.4, 'bohuslav-sobotka': -3.9, 'donald-trump': 1.9, 'eduard-heger': -9.4, 'friedrich-merz': -3.6, 'giorgia-meloni': -7.5, 'igor-matovic': -2.0, 'ivan-gasparovic': 9.4, 'ivana-tykac': -3.6, 'iveta-radicova': -7.5, 'jan-fischer': -1.8, 'jiri-paroubek': -9.4, 'josef-tosovsky': -7.5, 'jozef-moravcik': 1.9, 'kamala-harris': -9.4, 'karin-kneissl': -3.5, 'karol-nawrocki': -7.5, 'ludovit-odor': -1.9, 'michael-jackson': -9.4, 'michal-kovac': -3.8, 'mikulas-dzurinda': 1.9, 'milos-zeman': -9.4, 'mirek-topolanek': 3.9, 'nicusor-dan': -7.5, 'pavel-tykac': -1.9, 'peter-pellegrini': -9.4, 'peter-thiel': -3.5, 'petr-fiala': 7.6, 'petr-necas': 20, 'petr-pavel': 9.4, 'robert-fico': -3.8, 'rudolf-schuster': -7.5, 'stanislav-gross': 1.9, 'stephen-miller': -9.4, 'vaclav-havel': -3.8, 'vaclav-klaus': -7.5, 'vladimir-meciar': -2.0, 'vladimir-putin': -9.4, 'vladimir-spidla': 3.6, 'zuzana-caputova': 7.6, 'alzbeta-ii': -2.0, 'karel-iii': -9.4, 'princezna-diana': -3.6, 'ronald-reagan': -7.5, 'estee-lauder': 20, 'madonna': -9.4, 'simon-cowell': -3.6, 'heidi-klum': 20, 'david-walliams': -2.0, 'jeffrey-epstein': -9.4, 'ghislaine-maxwell': 20, 'andrew-mountbatten-windsor': 20, 'angela-merkel': -3.6, 'dilma-rousseff': -3.6, 'marie-curie-sklodowska': -3.6, 'ada-lovelace': -3.6, 'rosalind-franklin': -3.6, 'eleanor-roosevelt': -3.6, 'malala-jusufzaj': 20, 'milada-horakova': -3.6, 'frida-kahlo': -3.6, 'virginia-woolf': -3.6, 'coco-chanel': -3.6, 'sanae-takaici': -3.6, 'ursula-von-der-leyen': -3.6, 'matka-tereza': -3.6, 'claudia-sheinbaum': -3.6, 'reshma-kewalramani': -3.6, 'melinda-french-gates': -3.6, 'safeena-husain': -3.6, 'beyonce': 20, 'chloe-zhao': -3.6, 'sydney-mclaughlin-levrone': -3.6, 'elon-musk': 22, 'luiz-inacio-lula-da-silva': -9.4, 'nicolas-sarkozy': -7.5 };

// Logo DataTimes.cz i papír #f8f6f0 jsou od 17. 12. 2026 vpálené přímo v obrázku (Kateřina: při kopírování musí jít s ním):
// <slug>-f32-2100-logo-v2.webp, vyrábí Profily/f22/skripty/logo-hlavicky.py. Změněný portrét = nový soubor (CDN je neměnné), přípona sem, např. 'petr-pavel': '-b'.
const KRESBY_F22_VERZE: Record<string, string> = {};

// Portréty, které se dívají na opačnou stranu, než kam je dala kompozice coveru (Kateřina 23.–26. 12. 2026).
// Platí pro výpis ve speciálu Profily i pro hlavičku článku; covery ani kresby se tím nemění.
const OBRACENE = new Set(['beyonce', 'princezna-diana', 'angela-merkel', 'petr-fiala', 'bohuslav-sobotka', 'iveta-radicova', 'vladimir-spidla', 'virginia-woolf', 'chloe-zhao', 'michal-kovac', 'stanislav-gross', 'andrej-babis', 'luiz-inacio-lula-da-silva', 'eduard-heger', 'jiri-paroubek', 'robert-fico', 'mirek-topolanek', 'dolly-parton', 'frida-kahlo', 'karel-iii', 'jozef-moravcik', 'barack-obama']);

// Posun obrácených portrétů: vnější okraj kresby a teček sahá těsně k okraji hlavičky, aby titulek neležel v tečkách (změřeno z obrázků 26. 12. 2026).
const OBRACENE_POSUN: Record<string, number> = { 'dolly-parton': -0.5, 'andrej-babis': -7.3, 'angela-merkel': -2.2, 'barack-obama': 17.5, 'beyonce': 22.3, 'bohuslav-sobotka': 3.7, 'chloe-zhao': -0.9, 'eduard-heger': -2.4, 'frida-kahlo': -2.2, 'iveta-radicova': 3.8, 'jiri-paroubek': 1.4, 'jozef-moravcik': 13.3, 'karel-iii': -2.4, 'luiz-inacio-lula-da-silva': -2.4, 'michal-kovac': -0.7, 'mirek-topolanek': 21.0, 'petr-fiala': 22.4, 'princezna-diana': -0.9, 'robert-fico': 3.0, 'stanislav-gross': 19.9, 'virginia-woolf': -1.1, 'vladimir-spidla': 15.9 };

/** Obrázek F2.2 ke kresbě profilu (jméno bez -vN), nebo undefined. slug = jméno souboru na CDN. */
const KRESBY_F22_F5 = true;
export function f22Kresba(k: Kresba): { slug: string; text: 'vlevo' | 'vpravo'; zrcadlo?: string; posun: number; posunMobil: number; strana: 'vlevo' | 'vpravo'; obracene: boolean } | undefined {
  const slug = k.kresba.replace(/-v\d+$/, '');
  // sada F3.2 (Kateřina 13. 12. 2026): sítotisk z exportu DataTimes-F32.html beze změny (pastelové tahy s průhledností,
  // dominantní barva na silnější mřížce) + nové portréty f5 se sjednoceným přiblížením: <slug>-f32.webp, u zrcadlových
  // Od 17. 12. 2026 <slug>-f32-2100.webp u všech: plátno 2100 × 1200 (WebP 1680 × 960), původní rám 1500 začíná na x = 300,
  // takže tahy, mřížky ani ramena nejsou useknuté. KRESBY_F22_SOUBOR a hodnoty KRESBY_F22_ZRCADLO = předchozí soubory pro návrat.
  if (!KRESBY_F22[slug]) return undefined;
  const verze = KRESBY_F22_VERZE[slug] ?? '';
  const obracene = OBRACENE.has(slug);
  const zaklad = KRESBY_F22_ZRCADLO[slug] ? 'vpravo' : KRESBY_F22[slug];
  const strana = obracene ? (zaklad === 'vlevo' ? 'vpravo' : 'vlevo') : zaklad;
  return { strana, obracene, posunMobil: KRESBY_F22_POSUN[slug] ?? 0, posun: (obracene ? OBRACENE_POSUN[slug] : KRESBY_F22_POSUN[slug]) ?? 0, slug: KRESBY_F22_F5 ? `${slug}-f32-2100-logo-v2${verze}` : (KRESBY_F22_SOUBOR[slug] ?? slug), text: KRESBY_F22[slug], zrcadlo: KRESBY_F22_ZRCADLO[slug] && (KRESBY_F22_F5 ? `${slug}-f32-2100-logo-v2${verze}` : KRESBY_F22_ZRCADLO[slug]) };
}

/** Kresba s rovným ořezem ke kresbě profilu (jméno bez -vN), nebo undefined. */
export function rovnaKresba(k: Kresba): { jmeno: string; pomer: number } | undefined {
  const jmeno = KRESBY_ROVNE[k.kresba] ? k.kresba : k.kresba.replace(/-v\d+$/, '');
  return KRESBY_ROVNE[jmeno] ? { jmeno, pomer: KRESBY_ROVNE[jmeno] } : undefined;
}

/** Kresba k článku: nový slug profilu i starší díl Kneissl (kontext-2025-07-01-profil-karin-kneissl). */
export function kresbaProSlug(slug: string): Kresba | undefined {
  if (KRESBY[slug]) return KRESBY[slug];
  if (slug === 'kontext-2025-07-01-profil-karin-kneissl') return KRESBY['profil-karin-kneissl'];
  return undefined;
}
