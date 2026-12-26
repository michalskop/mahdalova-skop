# Sezónní hlavička: Zima

Sezónní vrstva nad **původní hlavičkou** titulní stránky (`HeroTitle.tsx`). Původní hlavička zůstává beze změny: stejné pozadí, nadpis i rotující slovo. Zimní vrstva se jen přidá pod nadpis a mimo sezónu se nevykreslí vůbec. Web pak vypadá přesně jako dřív.

- **Kdy:** od 1. 12. do konce února, podle data v prohlížeči čtenáře (`jeZimniObdobi()` ve `WinterHero.tsx`). Web je statický export, takže se vrstva zapne a vypne sama, bez nového nasazení.
- **Co dělá:** vlevo se střídá 7 ilustrovaných motivů (Liška, Lanovka, Hýl, Tramvaj, Za soumraku, Sova, Strom ze světel). Každý zůstane 20 s a motivy se pomalu prolínají (2,2 s). Přes celou hlavičku, i za nápisem, padá sníh.
- **Přístupnost:** tlačítko vlevo dole pohyb zastaví. Kdo má v systému omezený pohyb, uvidí statický obrázek. Animace stojí mimo obrazovku a ve skryté záložce.
- **Mobil (do 760 px):** jen sníh, ilustrace by kolidovala s nadpisem.
- **Motivy:** `zimniMotivy.js` (SVG 370 × 230). Pracovní náhled se všemi motivy je ve složce identity: „Zimní hlavička – náhledy/DataTimes-smycka.html“.

## Vypnutí nebo jiná sezóna

- **Vypnout:** v `HeroTitle.tsx` smazat řádek `<WinterHero />`. Hlavička je pak původní.
- **Další sezóna** (jaro, Silvestr, výročí): nová složka vedle `zima/` se stejnou stavbou (vrstva `position:absolute` pod nadpisem, vlastní datum zapnutí, tlačítko pro zastavení) a jeden řádek v `HeroTitle.tsx`.
