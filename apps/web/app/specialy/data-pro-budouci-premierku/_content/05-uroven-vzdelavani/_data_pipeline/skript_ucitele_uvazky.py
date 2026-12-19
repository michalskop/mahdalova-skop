# -*- coding: utf-8 -*-
"""Kontrolní výpočty k článku 10-overili-chybejici-ucitele (jednotky: úvazky, osoby, podíly).
Čísla se opisují z dokumentů MŠMT (viz záhlaví hodnot), skript jen přepočítává.

Zdroje (Zdrojová data/Vzdelavani/, SHA-256 viz ZDROJE.md):
  msmt-zakladni-vystupy-mimoradne-setreni-2025.pdf (tab. 3, tab. 16, tab. 33)
  msmt-vekova-struktura-ucitelu-2025.pdf, pedf-predikce-nedostatek-ucitelu-2025-02-25.pdf
Spuštění: python skript_ucitele_uvazky.py
"""
osoby, uvazky = 177734, 158378.3            # MŠ, ZŠ, SŠ, VOŠ, tab. 3
potreba = {'ihned': 1631.3, 'pristi_rok': 5386.6, 'do_5_let': 4804.4}  # tab. 16, úvazky
uvazek_1_stupen = 0.74                       # tab. 33, průměrný úvazek na osobu, 1. stupeň ZŠ
n55 = 48400                                  # úvazky učitelů od 55 let (zaokrouhleno; přesný součet z tabulky MŠMT dává 30,5 %)
pedf_potreba, pedf_nabidka = 113000, 90000   # PedF UK, 2035, základní a střední školy

print('průměrný úvazek na osobu: %.2f' % (uvazky / osoby))
print('potřeba celkem (úvazky): %.0f' % sum(potreba.values()))
print('potřeba ihned + příští rok: %.0f = %.1f %% všech úvazků' % (potreba['ihned'] + potreba['pristi_rok'], 100 * (potreba['ihned'] + potreba['pristi_rok']) / uvazky))
print('jen příští rok: %.1f %% všech úvazků' % (100 * potreba['pristi_rok'] / uvazky))
print('6 000 úvazků na 1. stupni = %.0f osob při úvazku %.2f' % (6000 / uvazek_1_stupen, uvazek_1_stupen))
print('úvazky 55+: %.1f %%' % (100 * n55 / uvazky))
print('PedF 2035: potřeba %d, nabídka kvalifikovaných %d, rozdíl %d' % (pedf_potreba, pedf_nabidka, pedf_potreba - pedf_nabidka))
