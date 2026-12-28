"""Třídění poznámek stenografů (text v závorkách) do kategorií reakcí sálu.

Jedna poznámka může mít víc kategorií („Hluk a výkřiky v sále.“). Vyřazujeme stanoviska při hlasování
(„Ministryně: Nesouhlasné.“), upozornění na čas, popis gest řečníka („Ukazuje.“, „S úsměvem.“) apod.
Kategorie: hluk (sál se baví, neklid), vykrik (výkřiky, komentáře a reakce z pléna, citace poznámek z lavic),
bouchani (bouchání a ťukání do lavic), smich (smích, pobavení v sále), potlesk.
"""
import re

STANOVISKO = re.compile(r"^(min\.|ministr\w*|zpravodaj\w*|navrhovatel\w*|předkladatel\w*|předsedající|předseda|místopředsed\w*|posl\.|poslan\w*|premiér\w*)[^:]{0,60}:\s*(ne)?(souhlas|doporuč|neutrál|stanovisko|ano|ne\b|bez stanoviska|nedoporuč)", re.I)
# Přímá citace výkřiku se jménem: (Posl. Kalousek: ...), (Poslanec Babiš z místa: ...), (Z pléna: ...)
CITACE = re.compile(r"^(z pléna|z lavic\w*|ze sálu|z řad \w+|posl\.|poslan\w*|premiér\w*|ministr\w*|předseda \w+|místopředsed\w*)[^:]{0,80}:", re.I)
KAT = {
    "hluk": re.compile(r"hluk|hlučn|neklid|rušno|rozruch|ruch v|šum|vřava|bouřliv|hlasité hovory|hovory v sále|baví|debatuj", re.I),
    "bouchani": re.compile(r"ťukání|ťukaj|bouch|bušení|buší|tluč|tlučou|dupání|dupou", re.I),
    "vykrik": re.compile(r"výkřik|pokřik|vykřikuje|křik|z pléna|z místa|ze sálu|námitk|protest|ozývá|ozvalo|poznámk[ay] z|poznámky|nesouhlasn[éá] (reakce|hlasy|projevy|výkřiky|poznámky)|nesouhlas (z|v) |pískot|pískání|bučení|komentuje|komentáře|reakce z|reaguje z|volá|hlasitě|skáče do řeči|přerušuje|odpovídá z|domlouvá|reakce v sále|reakce sálu|vstupuje do řeči|reaguje|hlas mimo mikrofon|hlasy mimo mikrofon|gestikulace z", re.I),
    "smich": re.compile(r"smích|pobaven|veselost|oživení|úsměv(y)? v sále|chechot", re.I),
    "potlesk": re.compile(r"potlesk|tleská", re.I),
}
NE_REAKCE = re.compile(r"^(s úsměvem|ukazuje|odmlka|gong|slibuji|nesrozumiteln|upozornění na čas|řečník|řečnice|čte|cituje|hovoří mimo mikrofon|mimo mikrofon|obrací se)", re.I)


def kategorie(text):
    t = text.strip()
    if STANOVISKO.search(t):
        return {"stanovisko"}
    k = {name for name, rx in KAT.items() if rx.search(t)}
    if CITACE.search(t) and not k & {"potlesk"}:
        k.add("vykrik")
    if not k and NE_REAKCE.search(t):
        return {"jine"}
    return k or {"jine"}
