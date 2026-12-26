"""Texas: hlasy 2024 (prezident) proti 2026 (guvernér).

Zdroje:
- 2024: Certificate of Ascertainment, Texas, 25. 11. 2024
  https://archives.gov/files/electoral-college/2024/ascertainment-texas.pdf
- 2026: konečné součty okresů podle Newsweeku
  https://newsweek.com/talarico-and-hinojosa-midterm-margins-what-texas-audit-final-count-reveal-12814008
  (shodně Wikipedia). Volbu guvernéra nesčítá stát, ale texaský parlament (Tex. Const. art. IV §3),
  vyhlásí ji předseda Sněmovny v lednu 2027; web texaského ministerstva zahraničí ukazuje k 26. 12. 2026
  jen neoficiální stav ze 4. 11. (Abbott 4 524 527, Hinojosa 5 230 789).
Staženo / ověřeno: 26. 12. 2026
"""

TRUMP_2024 = 6_393_597
HARRIS_2024 = 4_835_250
ABBOTT_2026 = 4_540_462
HINOJOSA_2026 = 5_253_023


def cz(n: float) -> str:
    return f"{n:,.0f}".replace(",", "\u00a0")


r_diff = ABBOTT_2026 - TRUMP_2024
d_diff = HINOJOSA_2026 - HARRIS_2024
print(f"Abbott proti Trumpovi: {cz(r_diff)} hlasů ({r_diff / TRUMP_2024 * 100:+.1f} %)")
print(f"Hinojosa proti Harris: {cz(d_diff)} hlasů ({d_diff / HARRIS_2024 * 100:+.1f} %)")
print(f"Náskok Hinojosa 2026: {cz(HINOJOSA_2026 - ABBOTT_2026)}")
print(f"Náskok Trumpa 2024: {cz(TRUMP_2024 - HARRIS_2024)}")
print(f"Celkem hlasů 2024 (R+D): {cz(TRUMP_2024 + HARRIS_2024)}, 2026: {cz(ABBOTT_2026 + HINOJOSA_2026)}")
