# Kapitola 15, část A – přepočty k obstrukcím, docházce a hlasování

Stav dat: stenozáznamy a hlasování do 18. 12. 2026.

## Kde leží zdrojová data

- `Data pro budoucí premiérku\Zdrojová data\Revize-kap15_2026-12-19\` (soupis souborů a SHA-256 v `_radky-ZDROJE.md`)
  - `opendata/steno.zip` `5c4dae5c06995cb75c84a614da01674d9ec5c0a1d78e98fec41ddeefd7b2b88b`
  - `opendata/schuze.zip` `2e58528caa5c968eac7a560df8df839682ea2bb870739d8575d73678971d5eff`
  - `opendata/poslanci.zip` `77662fb9a9d329ef7a97cc1a85be7c9b58d99e903bd90efef1f80d1a87916c5b`
  - `opendata/hl-2021ps.zip` `73367eea1b2898c48fb5f4dafd3dcf14fb8da55ea4c49f4c1dc9a088381ec1c9`
  - `opendata/hl-2025ps.zip` `b44886549004115a666825850e6b7ef71ac6a92d480b758266f3b01827cd1b17`
  - `2010ps/`, `2013ps/`, `2021ps/`, `2025ps/` (součty v `SHA256SUMS_stenozaznamy.txt`)
- `datatimes\statisticka-data\cesko\parlament\psp-stenoprotokoly\20261210\` (ZIPy 2017–2026, vlastní `SHA256SUMS.txt`)

## Postup

Tři ZIPy z opendat (`steno`, `schuze`, `poslanci`) rozbalit do jedné složky `od`, oba balíky hlasování do složky `hl`.

```
python -X utf8 01_stahni.py <archiv_20261210> <cil> od          # jen když se data aktualizují
python -X utf8 02_stenozaznamy.py <archiv_20261210> <cil> od useky.csv
python -X utf8 03_vystoupeni.py useky.csv od vysledky/vystoupeni.json
python -X utf8 04_hlasovani.py hl od vysledky/hlasovani.json
python -X utf8 05_projednane_body.py od vysledky/projednane_body.json
```

`useky.csv` (asi 350 tisíc řádků) se do repozitáře neukládá.

## Metoda a meze

- Délka stenozáznamu (kolem 10 minut) se dělí mezi řečníky podle počtu slov. Řízení schůze se nepočítá.
- Do času patří všichni řečníci, tedy i ministři, prezident a hosté. „Koalice“ zahrnuje členy vlády.
- Konec úvodní části schůze se pozná podle věty předsedajícího o schválení pořadu; našla se zhruba u poloviny schůzí, jinde platí první projev k bodu pořadu.
- „Mimo bod“ = úsek bez čísla bodu pořadu. Je širší než ukazatel v grafech z let 2025 a 2026, u posledních dvou období vychází zhruba dvojnásobně.
- Předsedové stran s přednostním právem jsou vypsaní ručně ve skriptu 03.
- Srovnání s publikovanými grafy: opozice v období 2010–2021 vychází o 0,3 až 1,1 hodiny měsíčně výš, za Fialy (do března 2025) o 1,5 hodiny.
- `05_projednane_body.py` nereprodukuje čísla „600 bodů za 24/30/36/37 měsíců“ z grafu v článku 01 (vychází 13/14/17/19 měsíců), jen stejné pořadí období.
