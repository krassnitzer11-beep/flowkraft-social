#!/usr/bin/env python3
"""Sperre vor dem Rendern: gerendert wird nur, was freigegeben ist und wörtlich so in den Post-Dateien steht.

  python3 tools/woche/gate.py content/KWnn        Bericht, Exit 1 wenn etwas gesperrt ist

Ein Feed-Post wird gerendert, wenn
  1. persona-check.json ihn als freigegeben führt (Kunden Ø >= 7 und Prüfer-Textprüfung ok), und
  2. jeder Bildschirmtext der Post-Datei (title, script, outline, p, cta, cta_instagram) im Abschnitt
     des Tages in texte.md steht (Leerzeichen und Anführungszeichen egal).
Storys und LinkedIn-Texte haben ihre eigene Freigabe (art story / linkedin = privates Profil / linkedin_firma = Firmenseite).
"""
import json, re, sys
from pathlib import Path

FELDER = r"(?:title|script|outline|p|cta|cta_instagram)"
STR = re.compile(rf"\b{FELDER}\s*:\s*(?:'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"|`([^`]*)`)")


def norm(s):
    s = s.replace("\\'", "'").replace('\\"', '"').replace("\\n", " ")
    for a in "„“”‚‘’\"'«»": s = s.replace(a, "")
    s = s.replace("–", "-").replace(" ", " ")
    return re.sub(r"\s+", " ", s).strip().lower()


def abschnitt(w, day):
    t = (w / "texte.md").read_text(encoding="utf-8"); i = t.find(f"## {day}")
    if i < 0: return ""
    sec = t[i + 3:]; j = sec.find("\n## ")
    return sec[:j] if j >= 0 else sec


def texte_der_datei(f, slide=None):
    """Bildschirmtexte einer Post-Datei; mit slide nur die Zeilen dieser Slide (Storys: eine Slide pro Zeile/Block)."""
    src = f.read_text(encoding="utf-8")
    if slide is not None:
        m = re.search(r"slides\s*:\s*\[(.*)\]", src, re.S)
        body = m.group(1) if m else src
        # Slides sind Objekte auf oberster Ebene im Array: grob nach Klammer-Tiefe trennen
        teile, tiefe, start = [], 0, None
        for i, c in enumerate(body):
            if c == "{":
                if tiefe == 0: start = i
                tiefe += 1
            elif c == "}":
                tiefe -= 1
                if tiefe == 0 and start is not None: teile.append(body[start:i + 1])
        src = teile[slide - 1] if 0 < slide <= len(teile) else ""
    return [next(g for g in m.groups() if g is not None) for m in STR.finditer(src)]


def abweichungen(texte, sec):
    s = norm(sec)
    return [t for t in texte if norm(t) and norm(t) not in s]


def pruefen(w, plan):
    """{'posts': {tag: (ok, grund)}, 'storys': {k: (ok, grund)}, 'linkedin': {tag: (ok, grund)}, 'linkedin_firma': {tag: (ok, grund)}}"""
    f = w / "persona-check.json"
    pc = {(x["tag"], x["art"]): x for x in json.loads(f.read_text(encoding="utf-8"))["posts"]} if f.exists() else {}
    def frei(tag, art):
        x = pc.get((tag, art))
        if not x: return False, "keine Textfreigabe (Persona-Check fehlt)"
        return (True, "") if x.get("freigegeben") else (False, f"Text nicht freigegeben: {x.get('grund') or x.get('urteil')}")
    res = {"posts": {}, "storys": {}, "linkedin": {}, "linkedin_firma": {}, "flug": {}}
    storys = w / plan["storys"] if plan.get("storys") else None
    for p in plan["posts"]:
        ok, grund = frei(p["tag"], "instagram_post")
        if ok and not (w / p["post"]).exists():
            ok, grund = False, "Post-Datei fehlt (noch nicht gestaltet)"
        if ok:
            ab = abweichungen(texte_der_datei(w / p["post"]), abschnitt(w, p["texte"]))
            if ab: ok, grund = False, "Bildschirmtext weicht vom freigegebenen Text ab: " + "; ".join(f"„{a}“" for a in ab[:3])
        res["posts"][p["tag"]] = (ok, grund)
        # Drohnen-Reel zusätzlich (Daniel 21.12.2026): eigene Post-Datei, Texte wie das freigegebene Slide-Reel
        if p.get("flug"):
            fok, fgrund = ok, grund
            if fok and not (w / p["flug"]).exists(): fok, fgrund = False, "Drohnen-Datei fehlt"
            if fok:
                ab = abweichungen(texte_der_datei(w / p["flug"]), abschnitt(w, p["texte"]))
                if ab: fok, fgrund = False, "Drohnen-Text weicht vom freigegebenen Text ab: " + "; ".join(f"„{a}“" for a in ab[:3])
            res["flug"][p["tag"]] = (fok, fgrund)
        if p.get("story"):
            ok, grund = frei(p["tag"], "story")
            if ok and storys and storys.exists():
                ab = abweichungen(texte_der_datei(storys, p["story"]), abschnitt(w, p["texte"]))
                if ab: ok, grund = False, "Story-Text weicht vom freigegebenen Text ab: " + "; ".join(f"„{a}“" for a in ab[:3])
            res["storys"][p["story"]] = (ok, grund)
        if p.get("linkedin"):
            res["linkedin"][p["tag"]] = frei(p["tag"], "linkedin")
        if p.get("linkedin_firma"):
            res["linkedin_firma"][p["tag"]] = frei(p["tag"], "linkedin_firma")
    return res


if __name__ == "__main__":
    sys.path.insert(0, str(Path(__file__).parent))
    from common import week
    w, plan, _ = week(sys.argv[1]); r = pruefen(w, plan); gesperrt = 0
    for teil, name in (("posts", "Post"), ("storys", "Story"), ("linkedin", "LI privat"), ("linkedin_firma", "LI Firma"), ("flug", "Drohne")):
        for k, (ok, grund) in r[teil].items():
            print(f"{name:8} {k:3} {'wird gerendert' if ok else 'GESPERRT: ' + grund}"); gesperrt += not ok
    sys.exit(1 if gesperrt else 0)
