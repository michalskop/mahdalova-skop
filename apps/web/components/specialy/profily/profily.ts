// Řada Profily – osobnosti na kartě „archiv profilů“ (komponenta ProfilyKarta).
// Pravidla (Kateřina 28. 11. 2026):
// - na /specialy/profily jsou hotové profily (s odkazem `href`) seřazené podle data vydání, nejnovější první (Kateřina 20. 12. 2026;
//   řadí page.tsx a ProfilyHlavicka, pořadí v tomto seznamu na to nemá vliv); za nimi plánované v pořadí zásobníku,
// - `zeme` = země politické funkce, ne bydliště („Karin Kneissl, Rakousko“),
// - `funkce` = funkce bez přívlastku země a bez let, v pořadí, jak šly, každá jen jednou („premiér, prezident“);
//   roky funkcí a života patří až do článku (Kateřina 3. 12. 2026: popisek u listu má být klidný a jednotný).
// Roky (dnes jen v článcích) ověřeny 28. 11. 2026 (vlada.gov.sk, jinak wikipedie – hrad.cz, prezident.sk a vlada.cz nešly načíst);
// před každým dílem znovu ověřit v primárním zdroji. Premiéři včetně období v rámci ČSFR (Klaus od 1992, Mečiar 1990–1991).
// Nový díl = doplnit `href` (případně přesunout dopředu na index 0).
// Řada = kritické profily mocných z jakéhokoli oboru (politika, byznys, showbyznys…). Data dílů jsou rozprostřená
// zpětně přes rok 2026; text odpovídá stavu k datu dílu, novější vývoj jen v poznámce „Aktualizováno k …“ na konci
// (Kateřina 30. 11. 2026).

export type Profil = {
  jmeno: string;
  zeme: string;
  funkce: string[];
  /** Odkaz na hotový profil; bez něj je osobnost jen v zásobníku (tlumené jméno). */
  href?: string;
};

export const PROFILY: Profil[] = [
  { jmeno: 'Nicolas Sarkozy', zeme: 'Francie', funkce: ['prezident'], href: '/clanek/profil-nicolas-sarkozy' },
  { jmeno: 'Dolly Parton', zeme: 'USA', funkce: ['zpěvačka'], href: '/clanek/kontext-2026-08-27-dolly-parton' },
  // Kneissl: článek z 1. 7. 2025 je překlad z Guardianu (Amanda Coakley) – zůstává jako kontext, vlastní profil je profil-karin-kneissl (Kateřina 30. 11. 2026).
  { jmeno: 'Karin Kneissl', zeme: 'Rakousko', funkce: ['ministryně zahraničí'], href: '/clanek/profil-karin-kneissl' },
  { jmeno: 'Vladimir Putin', zeme: 'Rusko', funkce: ['premiér', 'prezident'], href: '/clanek/profil-vladimir-putin' },
  { jmeno: 'Barack Obama', zeme: 'USA', funkce: ['prezident'], href: '/clanek/profil-barack-obama' },
  { jmeno: 'Michelle Obama', zeme: 'USA', funkce: ['první dáma'], href: '/clanek/profil-michelle-obama' },
  { jmeno: 'Michael Jackson', zeme: 'USA', funkce: ['zpěvák'], href: '/clanek/profil-michael-jackson' },
  { jmeno: 'Elon Musk', zeme: 'USA', funkce: ['podnikatel'], href: '/clanek/profil-elon-musk' },
  { jmeno: 'Peter Thiel', zeme: 'USA', funkce: ['investor'], href: '/clanek/profil-peter-thiel' },
  { jmeno: 'Donald Trump', zeme: 'USA', funkce: ['prezident'], href: '/clanek/profil-donald-trump' },
  { jmeno: 'Mirek Topolánek', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-mirek-topolanek' },
  { jmeno: 'Václav Klaus', zeme: 'Česko', funkce: ['premiér', 'prezident'], href: '/clanek/profil-vaclav-klaus' },
  { jmeno: 'Josef Tošovský', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-josef-tosovsky' },
  { jmeno: 'Miloš Zeman', zeme: 'Česko', funkce: ['premiér', 'prezident'], href: '/clanek/profil-milos-zeman' },
  { jmeno: 'Vladimír Špidla', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-vladimir-spidla' },
  { jmeno: 'Stanislav Gross', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-stanislav-gross' },
  { jmeno: 'Jiří Paroubek', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-jiri-paroubek' },
  { jmeno: 'Jan Fischer', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-jan-fischer' },
  { jmeno: 'Petr Nečas', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-petr-necas' },
  { jmeno: 'Jiří Rusnok', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-jiri-rusnok' },
  { jmeno: 'Bohuslav Sobotka', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-bohuslav-sobotka' },
  { jmeno: 'Andrej Babiš', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-andrej-babis' },
  { jmeno: 'Petr Fiala', zeme: 'Česko', funkce: ['premiér'], href: '/clanek/profil-petr-fiala' },
  { jmeno: 'Václav Havel', zeme: 'Česko', funkce: ['prezident'], href: '/clanek/profil-vaclav-havel' },
  { jmeno: 'Petr Pavel', zeme: 'Česko', funkce: ['prezident'], href: '/clanek/profil-petr-pavel' },
  { jmeno: 'Vladimír Mečiar', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-vladimir-meciar' },
  { jmeno: 'Jozef Moravčík', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-jozef-moravcik' },
  { jmeno: 'Mikuláš Dzurinda', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-mikulas-dzurinda' },
  { jmeno: 'Robert Fico', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-robert-fico' },
  { jmeno: 'Iveta Radičová', zeme: 'Slovensko', funkce: ['premiérka'], href: '/clanek/profil-iveta-radicova' },
  { jmeno: 'Peter Pellegrini', zeme: 'Slovensko', funkce: ['premiér', 'prezident'], href: '/clanek/profil-peter-pellegrini' },
  { jmeno: 'Igor Matovič', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-igor-matovic' },
  { jmeno: 'Eduard Heger', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-eduard-heger' },
  { jmeno: 'Ľudovít Ódor', zeme: 'Slovensko', funkce: ['premiér'], href: '/clanek/profil-ludovit-odor' },
  { jmeno: 'Michal Kováč', zeme: 'Slovensko', funkce: ['prezident'], href: '/clanek/profil-michal-kovac' },
  { jmeno: 'Rudolf Schuster', zeme: 'Slovensko', funkce: ['prezident'], href: '/clanek/profil-rudolf-schuster' },
  { jmeno: 'Ivan Gašparovič', zeme: 'Slovensko', funkce: ['prezident'], href: '/clanek/profil-ivan-gasparovic' },
  { jmeno: 'Andrej Kiska', zeme: 'Slovensko', funkce: ['prezident'], href: '/clanek/profil-andrej-kiska' },
  { jmeno: 'Zuzana Čaputová', zeme: 'Slovensko', funkce: ['prezidentka'], href: '/clanek/profil-zuzana-caputova' },
  // další díly řady (30. 11. 2026; href doplnit s vydáním)
  { jmeno: 'Kamala Harris', zeme: 'USA', funkce: ['viceprezidentka'], href: '/clanek/profil-kamala-harris' },
  { jmeno: 'Friedrich Merz', zeme: 'Německo', funkce: ['kancléř'], href: '/clanek/profil-friedrich-merz' },
  { jmeno: 'Giorgia Meloni', zeme: 'Itálie', funkce: ['premiérka'], href: '/clanek/profil-giorgia-meloni' },
  { jmeno: 'Karol Nawrocki', zeme: 'Polsko', funkce: ['prezident'], href: '/clanek/profil-karol-nawrocki' },
  { jmeno: 'Nicușor Dan', zeme: 'Rumunsko', funkce: ['prezident'], href: '/clanek/profil-nicusor-dan' },
  // další várka (20. 12. 2026): panovníci, podnikatelka, showbyznys a Epsteinův okruh
  { jmeno: 'Alžběta II.', zeme: 'Velká Británie', funkce: ['královna'], href: '/clanek/profil-alzbeta-ii' },
  { jmeno: 'Karel III.', zeme: 'Velká Británie', funkce: ['král'], href: '/clanek/profil-karel-iii' },
  { jmeno: 'Princezna Diana', zeme: 'Velká Británie', funkce: ['princezna z Walesu'], href: '/clanek/profil-princezna-diana' },
  { jmeno: 'Ronald Reagan', zeme: 'USA', funkce: ['herec', 'guvernér', 'prezident'], href: '/clanek/profil-ronald-reagan' },
  { jmeno: 'Estée Lauder', zeme: 'USA', funkce: ['podnikatelka'], href: '/clanek/profil-estee-lauder' },
  { jmeno: 'Madonna', zeme: 'USA', funkce: ['zpěvačka'], href: '/clanek/profil-madonna' },
  { jmeno: 'Simon Cowell', zeme: 'Velká Británie', funkce: ['hudební producent', 'porotce'], href: '/clanek/profil-simon-cowell' },
  { jmeno: 'Heidi Klum', zeme: 'Německo', funkce: ['modelka', 'moderátorka'], href: '/clanek/profil-heidi-klum' },
  { jmeno: 'David Walliams', zeme: 'Velká Británie', funkce: ['komik', 'spisovatel'], href: '/clanek/profil-david-walliams' },
  { jmeno: 'Jeffrey Epstein', zeme: 'USA', funkce: ['finančník'], href: '/clanek/profil-jeffrey-epstein' },
  { jmeno: 'Ghislaine Maxwell', zeme: 'Velká Británie', funkce: ['Epsteinova spolupachatelka'], href: '/clanek/profil-ghislaine-maxwell' },
  { jmeno: 'Andrew Mountbatten-Windsor', zeme: 'Velká Británie', funkce: ['princ', 'obchodní zmocněnec'], href: '/clanek/profil-andrew-mountbatten-windsor' },
  // várka žen (21. 12. 2026)
  { jmeno: 'Angela Merkel', zeme: 'Německo', funkce: ['fyzička', 'kancléřka'], href: '/clanek/profil-angela-merkel' },
  { jmeno: 'Dilma Rousseff', zeme: 'Brazílie', funkce: ['ekonomka', 'ministryně', 'prezidentka'], href: '/clanek/profil-dilma-rousseff' },
  { jmeno: 'Marie Curie-Skłodowska', zeme: 'Francie', funkce: ['fyzička', 'chemička'], href: '/clanek/profil-marie-curie-sklodowska' },
  { jmeno: 'Ada Lovelace', zeme: 'Velká Británie', funkce: ['matematička'], href: '/clanek/profil-ada-lovelace' },
  { jmeno: 'Rosalind Franklin', zeme: 'Velká Británie', funkce: ['chemička'], href: '/clanek/profil-rosalind-franklin' },
  { jmeno: 'Eleanor Roosevelt', zeme: 'USA', funkce: ['první dáma', 'diplomatka'], href: '/clanek/profil-eleanor-roosevelt' },
  { jmeno: 'Malala Júsufzaj', zeme: 'Pákistán', funkce: ['aktivistka'], href: '/clanek/profil-malala-jusufzaj' },
  { jmeno: 'Milada Horáková', zeme: 'Česko', funkce: ['právnička', 'poslankyně'], href: '/clanek/profil-milada-horakova' },
  { jmeno: 'Frida Kahlo', zeme: 'Mexiko', funkce: ['malířka'], href: '/clanek/profil-frida-kahlo' },
  { jmeno: 'Virginia Woolf', zeme: 'Velká Británie', funkce: ['spisovatelka', 'nakladatelka'], href: '/clanek/profil-virginia-woolf' },
  { jmeno: 'Coco Chanel', zeme: 'Francie', funkce: ['módní návrhářka'], href: '/clanek/profil-coco-chanel' },
  { jmeno: 'Sanae Takaiči', zeme: 'Japonsko', funkce: ['moderátorka', 'ministryně', 'premiérka'], href: '/clanek/profil-sanae-takaici' },
  { jmeno: 'Ursula von der Leyen', zeme: 'EU', funkce: ['ministryně', 'předsedkyně Komise'], href: '/clanek/profil-ursula-von-der-leyen' },
  { jmeno: 'Matka Tereza', zeme: 'Indie', funkce: ['řeholnice'], href: '/clanek/profil-matka-tereza' },
  { jmeno: 'Claudia Sheinbaum', zeme: 'Mexiko', funkce: ['vědkyně', 'starostka', 'prezidentka'], href: '/clanek/profil-claudia-sheinbaum' },
  { jmeno: 'Reshma Kewalramani', zeme: 'USA', funkce: ['lékařka', 'šéfka Vertexu'], href: '/clanek/profil-reshma-kewalramani' },
  { jmeno: 'Melinda French Gates', zeme: 'USA', funkce: ['manažerka', 'filantropka'], href: '/clanek/profil-melinda-french-gates' },
  { jmeno: 'Safeena Husain', zeme: 'Indie', funkce: ['zakladatelka Educate Girls'], href: '/clanek/profil-safeena-husain' },
  { jmeno: 'Beyoncé', zeme: 'USA', funkce: ['zpěvačka', 'podnikatelka'], href: '/clanek/profil-beyonce' },
  { jmeno: 'Chloé Zhao', zeme: 'USA', funkce: ['režisérka'], href: '/clanek/profil-chloe-zhao' },
  { jmeno: 'Sydney McLaughlin-Levrone', zeme: 'USA', funkce: ['atletka'], href: '/clanek/profil-sydney-mclaughlin-levrone' },
  { jmeno: 'Lula da Silva', zeme: 'Brazílie', funkce: ['prezident'], href: '/clanek/profil-luiz-inacio-lula-da-silva' },
  { jmeno: 'Klan Bolsonarů', zeme: 'Brazílie', funkce: ['rodina prezidenta Jaira Bolsonara'] },
];

export const PROFILY_HREF = '/specialy/profily';
