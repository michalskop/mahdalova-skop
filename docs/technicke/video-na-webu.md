# Video na webu: rubrika „Data v pohybu“

Rozhodla Kateřina 19. 12. 2026: krátká videa hrají z naší CDN jako obyčejné MP4 (žádný placený přehrávač), dlouhá patří na YouTube.

- **Kde se ukazují:** blok na homepage pod Speciály, stránka `/videa` a ve článku `<Video id="…" />`.
- **Seznam videí:** `apps/web/lib/videa.ts`. Nové video přijde nahoru.
- **Barva rubriky:** ametystová (`brandAmethyst.7`).

## Jak přidat video

1. Z masteru vyrobit tři soubory bez zvukové stopy, pokud video zvuk nemá:
   - web: `ffmpeg -i master.mp4 -an -vf scale=720:-2,fps=30 -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart web.mp4` (na šířku `scale=1280:-2`), cíl do 8 MB na minutu;
   - smyčka po najetí myší: 4–6 s, šířka 480 (na šířku 640), 24 fps, do 300 kB;
   - obrázek JPEG: 720×1280 nebo 1280×720, snímek, ze kterého je poznat, o čem video je.
2. Nahrát přes `scripts/upload_media.py` do složky článku na CDN (`…-v1`, nikdy nepřepisovat).
3. Přidat záznam do `lib/videa.ts` včetně zdroje obrazu a dat.
4. Ve článku vložit `<Video id="…" />` před odstavec, za kterým následují aspoň 3–4 běžné odstavce. Video na výšku obtéká text vpravo, proto do stejného místa nedávat boční související články ani `SupportBanner`.

Strukturovaná data `VideoObject` se vloží sama.
