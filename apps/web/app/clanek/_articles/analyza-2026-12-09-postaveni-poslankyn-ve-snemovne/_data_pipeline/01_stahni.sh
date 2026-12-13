#!/bin/bash
# Krok 1: stáhne stenozáznamy Sněmovny 2017–2026 do archivu statisticka-data/cesko (stav 10. 12. 2026).
# Zipy po schůzích: https://www.psp.cz/eknih/<obd>/stenprot/zip/ ; kde zip chybí, stránky sNNNTTT.htm podle steno.unl.
# Otevřená data o řečnících: https://www.psp.cz/eknih/cdrom/opendata/steno.zip (rozbalit do opendata/raw).
D=/c/Users/datov/Desktop/datatimes/statisticka-data/cesko/parlament/psp-stenoprotokoly/20261210
for obd in 2017ps 2021ps 2025ps; do
  mkdir -p $D/$obd; cd $D/$obd
  for f in $(curl -s "https://www.psp.cz/eknih/$obd/stenprot/zip/" | grep -o 'href="[0-9]*schuz.zip"' | sed 's/href="//;s/"//'); do
    [ -s "$f" ] && unzip -tq "$f" >/dev/null 2>&1 && continue
    curl -s -o "$f" "https://www.psp.cz/eknih/$obd/stenprot/zip/$f"
    unzip -tq "$f" >/dev/null 2>&1 || { echo "CHYBI $obd $f"; rm -f "$f"; }
    sleep 0.5
  done
done
echo HOTOVO
D=/c/Users/datov/Desktop/datatimes/statisticka-data/cesko/parlament/psp-stenoprotokoly/20261210
R=$D/opendata/raw
stahni() { obd=$1; org=$2; s=$3
  dir=$D/$obd/$(printf "%03dschuz" $s); mkdir -p $dir
  for t in $(awk -F'|' -v o=$org -v s=$s '$2==o && $3==s{print $4}' $R/steno.unl); do
    f=$(printf "s%03d%03d.htm" $s $t)
    [ -s $dir/$f ] || { curl -s -f -o $dir/$f "https://www.psp.cz/eknih/$obd/stenprot/$(printf "%03dschuz" $s)/$f" || echo "CHYBI $obd $f"; sleep 0.2; }
  done; }
stahni 2021ps 173 147
for s in $(seq 24 39); do stahni 2025ps 174 $s; done
echo HOTOVO
