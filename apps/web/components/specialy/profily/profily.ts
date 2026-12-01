// Řada Profily – osobnosti na kartě „archiv profilů“ (komponenta ProfilyKarta).
// Pravidla (Kateřina 28. 11. 2026):
// - vpředu u obličeje hotové profily (s odkazem `href`), nejnovější první; za nimi plánované v pořadí zásobníku,
// - `zeme` = země politické funkce, ne bydliště („Karin Kneissl, Rakousko“),
// - `funkce` = funkce bez přívlastku země, každé období na vlastním řádku, bez spojky „a“;
//   u zesnulých bez veřejné funkce roky života („zpěvačka (* 1946 – † 2026)“).
// Roky ověřeny 28. 11. 2026 (vlada.gov.sk, jinak wikipedie – hrad.cz, prezident.sk a vlada.cz nešly načíst);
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
  { jmeno: 'Nicolas Sarkozy', zeme: 'Francie', funkce: ['prezident (2007–2012)'] }, // href '/clanek/profil-nicolas-sarkozy' doplnit až s vydáním článku (2. 12. 2026)
  { jmeno: 'Dolly Parton', zeme: 'USA', funkce: ['zpěvačka (* 1946 – † 2026)'], href: '/clanek/kontext-2026-08-27-dolly-parton' },
  // Kneissl: článek z 1. 7. 2025 je překlad z Guardianu (Amanda Coakley) – zůstává jako kontext, vlastní profil je profil-karin-kneissl (Kateřina 30. 11. 2026).
  { jmeno: 'Karin Kneissl', zeme: 'Rakousko', funkce: ['ministryně zahraničí (2017–2019)'], href: '/clanek/profil-karin-kneissl' },
  { jmeno: 'Vladimir Putin', zeme: 'Rusko', funkce: ['premiér (1999–2000)', 'prezident (2000–2008)', 'premiér (2008–2012)', 'prezident (od 2012)'] },
  { jmeno: 'Michael Jackson', zeme: 'USA', funkce: ['zpěvák (* 1958 – † 2009)'] },
  { jmeno: 'Elon Musk', zeme: 'USA', funkce: ['podnikatel'] },
  { jmeno: 'Peter Thiel', zeme: 'USA', funkce: ['investor'] },
  { jmeno: 'Donald Trump', zeme: 'USA', funkce: ['prezident (2017–2021)', 'prezident (od 2025)'] },
  { jmeno: 'Mirek Topolánek', zeme: 'Česko', funkce: ['premiér (2006–2009)'] },
  { jmeno: 'Václav Klaus', zeme: 'Česko', funkce: ['premiér (1992–1998)', 'prezident (2003–2013)'] },
  { jmeno: 'Josef Tošovský', zeme: 'Česko', funkce: ['premiér (1998)'] },
  { jmeno: 'Miloš Zeman', zeme: 'Česko', funkce: ['premiér (1998–2002)', 'prezident (2013–2023)'] },
  { jmeno: 'Vladimír Špidla', zeme: 'Česko', funkce: ['premiér (2002–2004)'] },
  { jmeno: 'Stanislav Gross', zeme: 'Česko', funkce: ['premiér (2004–2005)'], href: '/clanek/profil-stanislav-gross' },
  { jmeno: 'Jiří Paroubek', zeme: 'Česko', funkce: ['premiér (2005–2006)'] },
  { jmeno: 'Jan Fischer', zeme: 'Česko', funkce: ['premiér (2009–2010)'] },
  { jmeno: 'Petr Nečas', zeme: 'Česko', funkce: ['premiér (2010–2013)'] },
  { jmeno: 'Jiří Rusnok', zeme: 'Česko', funkce: ['premiér (2013–2014)'] },
  { jmeno: 'Bohuslav Sobotka', zeme: 'Česko', funkce: ['premiér (2014–2017)'] },
  { jmeno: 'Andrej Babiš', zeme: 'Česko', funkce: ['premiér (2017–2021)', 'premiér (od 2025)'] },
  { jmeno: 'Petr Fiala', zeme: 'Česko', funkce: ['premiér (2021–2025)'] },
  { jmeno: 'Václav Havel', zeme: 'Česko', funkce: ['prezident ČSFR (1989–1992)', 'prezident (1993–2003)'] },
  { jmeno: 'Petr Pavel', zeme: 'Česko', funkce: ['prezident (od 2023)'] },
  { jmeno: 'Vladimír Mečiar', zeme: 'Slovensko', funkce: ['premiér (1990–1991)', 'premiér (1992–1994)', 'premiér (1994–1998)'] },
  { jmeno: 'Jozef Moravčík', zeme: 'Slovensko', funkce: ['premiér (1994)'], href: '/clanek/profil-jozef-moravcik' },
  { jmeno: 'Mikuláš Dzurinda', zeme: 'Slovensko', funkce: ['premiér (1998–2006)'] },
  { jmeno: 'Robert Fico', zeme: 'Slovensko', funkce: ['premiér (2006–2010)', 'premiér (2012–2018)', 'premiér (od 2023)'] },
  { jmeno: 'Iveta Radičová', zeme: 'Slovensko', funkce: ['premiérka (2010–2012)'], href: '/clanek/profil-iveta-radicova' },
  { jmeno: 'Peter Pellegrini', zeme: 'Slovensko', funkce: ['premiér (2018–2020)', 'prezident (od 2024)'] },
  { jmeno: 'Igor Matovič', zeme: 'Slovensko', funkce: ['premiér (2020–2021)'] },
  { jmeno: 'Eduard Heger', zeme: 'Slovensko', funkce: ['premiér (2021–2023)'] },
  { jmeno: 'Ľudovít Ódor', zeme: 'Slovensko', funkce: ['premiér (2023)'] },
  { jmeno: 'Michal Kováč', zeme: 'Slovensko', funkce: ['prezident (1993–1998)'] },
  { jmeno: 'Rudolf Schuster', zeme: 'Slovensko', funkce: ['prezident (1999–2004)'] },
  { jmeno: 'Ivan Gašparovič', zeme: 'Slovensko', funkce: ['prezident (2004–2014)'] },
  { jmeno: 'Andrej Kiska', zeme: 'Slovensko', funkce: ['prezident (2014–2019)'] },
  { jmeno: 'Zuzana Čaputová', zeme: 'Slovensko', funkce: ['prezidentka (2019–2024)'] },
  // další díly řady (30. 11. 2026; href doplnit s vydáním)
  { jmeno: 'Kamala Harris', zeme: 'USA', funkce: ['viceprezidentka (2021–2025)'], href: '/clanek/profil-kamala-harris' },
  { jmeno: 'Friedrich Merz', zeme: 'Německo', funkce: ['kancléř (od 2025)'] },
  { jmeno: 'Giorgia Meloni', zeme: 'Itálie', funkce: ['premiérka (od 2022)'] },
  { jmeno: 'Karol Nawrocki', zeme: 'Polsko', funkce: ['prezident (od 2025)'] },
  { jmeno: 'Nicușor Dan', zeme: 'Rumunsko', funkce: ['prezident (od 2025)'] },
  { jmeno: 'Lula da Silva', zeme: 'Brazílie', funkce: ['prezident (2003–2010)', 'prezident (od 2023)'] },
  { jmeno: 'Klan Bolsonarů', zeme: 'Brazílie', funkce: ['Jair Bolsonaro: prezident (2019–2022)'] },
];

export const PROFILY_HREF = '/specialy/profily';
