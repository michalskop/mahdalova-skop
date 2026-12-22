"""Vlastní přepočet k článku 05 „Ověřili jsme“ a ke grafům kapitoly 08.

Spuštění (z libovolné složky):
    python -I -X utf8 overeni.py <složka s archivem Revize-kap08_2026-12-19>

Skript jen čte. Výsledek vypíše jako JSON (uložená kopie: vysledky.json).
"""
import hashlib
import json
import pathlib
import sys

archiv = pathlib.Path(sys.argv[1])


def nacti(jmeno):
    cesta = archiv / jmeno
    obsah = cesta.read_bytes()
    return json.loads(obsah), hashlib.sha256(obsah).hexdigest()


def eurostat(data, **filtr):
    """Jedna hodnota z JSON-stat odpovědi Eurostatu."""
    index = 0
    for dim, velikost in zip(data["id"], data["size"]):
        kategorie = data["dimension"][dim]["category"]["index"]
        klic = filtr.get(dim)
        if klic is None:
            if len(kategorie) != 1:
                raise ValueError(f"chybí filtr pro {dim}")
            klic = next(iter(kategorie))
        index = index * velikost + kategorie[klic]
    return data["value"].get(str(index))


# 1) Katalog služeb veřejné správy (otevřená data, registr práv a povinností)
katalog, sha_katalogu = nacti("rpp_katalog-sluzeb_2026-12-19.json")

PORTAL = "typ-obslužného-kanálu/PORTAL"  # samoobslužný portál (AIS)


def portal(ukon):
    return any(k["typ-kanálu"] == PORTAL and k["realizován"] for k in ukon["kanály"])


vhodne = []  # služby s aspoň jedním úkonem vhodným k digitalizaci (jen tyto úkony)
for sluzba in katalog["položky"]:
    ukony = [u for u in sluzba["úkony"] if u["vhodný-k-digitalizaci"]]
    if ukony:
        vhodne.append(ukony)


def podil(podminka):
    pocet = sum(1 for ukony in vhodne if podminka(ukony))
    return {"pocet": pocet, "procent": round(100 * pocet / len(vhodne), 1)}


vysledky = {
    "katalog": {
        "sha256": sha_katalogu,
        "sluzeb_celkem": len(katalog["položky"]),
        "sluzeb_vhodnych_k_digitalizaci": len(vhodne),
        "vedeny_jako_digitalni_vsechny_vhodne_ukony": podil(
            lambda u: all(x["digitální"] for x in u)
        ),
        "portal_u_vsech_vhodnych_ukonu": podil(lambda u: all(portal(x) for x in u)),
        "portal_aspon_u_jednoho_ukonu": podil(lambda u: any(portal(x) for x in u)),
    },
    # 2) Čísla, která přebíráme (NKÚ k 3. 2. 2025, DIA k 14. 8. 2026)
    "prevzate_pomery": {
        "nku_plne_online_procent": round(100 * 1621 / 8916, 1),
        "dia_se_zverejnenym_formularem_procent": round(100 * 3008 / 3715, 1),
    },
}

# 3) Hodnoty v grafech a kartách
dovednosti, _ = nacti("eurostat_isoc_sk_dskl_i21_digitalni-dovednosti.json")
urady, _ = nacti("eurostat_isoc_ciegi_ac_egovernment.json")
vav, _ = nacti("eurostat_rd_e_gerdtot_vydaje-na-vav.json")

vysledky["graf_DIGI_EGOV_ADOPTION_01_rok_2026"] = {
    geo: {
        "digitalni_dovednosti": eurostat(
            dovednosti, geo=geo, time="2026", indic_is="I_DSK2_BAB",
            ind_type="IND_TOTAL", unit="PC_IND",
        ),
        "s_urady_pres_internet": eurostat(
            urady, geo=geo, time="2026", indic_is="I_IUGOV1",
            ind_type="IND_TOTAL", unit="PC_IND",
        ),
    }
    for geo in ("CZ", "EU27_2020")
}
vysledky["graf_DIGI_INOVACE_RANKING_02_rok_2025"] = {
    geo: eurostat(vav, geo=geo, time="2025", sectperf="TOTAL", unit="PC_GDP")
    for geo in ("CZ", "EU27_2020", "DK", "FI", "SE")
}

print(json.dumps(vysledky, ensure_ascii=False, indent=2))
