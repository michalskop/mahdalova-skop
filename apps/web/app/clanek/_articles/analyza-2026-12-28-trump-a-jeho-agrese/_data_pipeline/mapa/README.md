# Hranice pro rolovací glóbus

Zdroj: Eurostat GISCO, země 2020, 1 : 10 mil., © EuroGeographics
https://gisco-services.ec.europa.eu/distribution/v2/countries/geojson/CNTR_RG_10M_2020_4326.geojson (uložit jako `.cache/cntr.geojson`, nekomituje se)

    npx -y mapshaper .cache/cntr.geojson -filter "CNTR_ID!='AQ'" -filter-fields CNTR_ID -simplify visvalingam 7% keep-shapes -clean -rename-layers zeme -o ../../svet.json format=topojson id-field=CNTR_ID quantization=20000
