#!/usr/bin/env python3
"""Persona-Check für die Wochenposts: fünf simulierte Zielkunden (docs/personas/flowkraft_personas.json).

  python3 tools/woche/persona.py prompt wolfgang [instagram_post|linkedin|story]
      gibt den ausgefüllten Rollen-Prompt für den Agenten aus (Persona-Prompt + Hook-Auswahl)
  python3 tools/woche/persona.py auswerten content/KWnn
      liest content/KWnn/persona/<id>.json (je Persona ein Agent), rechnet die Regeln nach
      und schreibt content/KWnn/persona-check.json

Die Regeln rechnet dieser Code, nicht das Modell (Schwellen in "regeln" der JSON):
  freigeben    Schnitt "handlung" >= freigabe_schwelle und keine Persona unter min_einzelwert
  verwerfen    Schnitt unter verwerfen_unter
  überarbeiten alles dazwischen
"""
import json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CONFIG = json.loads((REPO / "docs" / "personas" / "flowkraft_personas.json").read_text(encoding="utf-8"))
WERTE = ("aufmerksamkeit", "verstaendnis", "relevanz", "vertrauen", "handlung")


def persona(pid):
    for p in CONFIG["personas"]:
        if p["id"] == pid: return p
    sys.exit(f"Persona nicht gefunden: {pid} (vorhanden: {', '.join(p['id'] for p in CONFIG['personas'])})")


def fuellen(p, vorlage, kontext):
    liste = lambda a: "\n".join(f"- {x}" for x in a)
    return (vorlage.replace("{{name}}", p["name"]).replace("{{spitzname}}", p["spitzname"])
            .replace("{{steckbrief_als_text}}", "\n".join(f"{k}: {v}" for k, v in p["steckbrief"].items()))
            .replace("{{alltag_und_schmerz}}", liste(p["alltag_und_schmerz"])).replace("{{ziele}}", p["ziele"])
            .replace("{{werte}}", p["werte"]).replace("{{einwaende}}", "\n" + liste(p["einwaende"]))
            .replace("{{kaufentscheidung}}", p["kaufentscheidung"]).replace("{{sprache}}", p["sprache"])
            .replace("{{kontext}}", kontext))


def urteil(handlung):
    r = CONFIG["regeln"]
    if not handlung: return 0, 0, "überarbeiten"
    schnitt = round(sum(handlung) / len(handlung), 1); minimum = min(handlung)
    if schnitt < r["verwerfen_unter"]: u = "verwerfen"
    elif schnitt >= r["freigabe_schwelle"] and minimum >= r["min_einzelwert"]: u = "freigeben"
    else: u = "überarbeiten"
    return schnitt, minimum, u


def auswerten(woche):
    w = Path(woche).resolve(); d = w / "persona"
    files = sorted(d.glob("*.json")) if d.exists() else []
    if not files: sys.exit(f"keine Persona-Bewertungen in {d}")
    namen = {p["id"]: p["spitzname"] for p in CONFIG["personas"]}
    posts, ideen = {}, []
    for f in files:
        data = json.loads(f.read_text(encoding="utf-8")); pid = data.get("persona", f.stem)
        for b in data.get("bewertungen", []):
            key = (b["tag"], b.get("art", "instagram_post"))
            e = posts.setdefault(key, {"tag": key[0], "art": key[1], "runden": {}, "hook_stimmen": []})
            reak = {"persona": namen.get(pid, pid), "id": pid, **{k: b.get(k) for k in
                    ("erste_reaktion", *WERTE, "ausstiegspunkt", "hauptbedenken", "was_fehlt", "verbesserung")}}
            e["runden"].setdefault(int(b.get("runde", 1)), []).append(reak)
            if b.get("hooks"): e["hook_stimmen"].append({"persona": namen.get(pid, pid), **b["hooks"]})
            for i in b.get("content_ideen", []) or []:
                if i and i not in ideen: ideen.append(i)
    out = []
    for (tag, art), e in posts.items():
        runden = []
        for n in sorted(e["runden"]):
            reak = e["runden"][n]
            schnitt, minimum, u = urteil([int(x["handlung"] or 0) for x in reak])
            runden.append({"runde": n, "schnitt_handlung": schnitt, "minimum_handlung": minimum, "urteil": u, "reaktionen": reak})
        zaehl = {}
        for s in e["hook_stimmen"]:
            g = s.get("gewaehlt")
            if g and g != "keiner": zaehl[g] = zaehl.get(g, 0) + 1
        sieger = max(zaehl, key=zaehl.get) if zaehl else None
        letzte = runden[-1]
        # nach max_ueberarbeitungen weiterhin nicht frei: markiert an Daniel
        markiert = letzte["urteil"] != "freigeben" and len(runden) > CONFIG["regeln"]["max_ueberarbeitungen"]
        out.append({"tag": tag, "art": art, "urteil": letzte["urteil"], "schnitt_handlung": letzte["schnitt_handlung"],
                    "an_daniel": markiert, "hook": {"sieger": sieger, "stimmen": e["hook_stimmen"]} if e["hook_stimmen"] else None,
                    "runden": runden})
    reihen = {t: i for i, t in enumerate(["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"])}
    out.sort(key=lambda x: (reihen.get(x["tag"], 9), x["art"]))
    res = {"version": CONFIG["version"], "regeln": CONFIG["regeln"], "posts": out, "content_ideen": ideen}
    (w / "persona-check.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    for x in out:
        print(f'{x["tag"]:3} {x["art"]:15} Runde {x["runden"][-1]["runde"]}  Handlung Ø {x["schnitt_handlung"]:>4}  → {x["urteil"]}'
              + ("  (an Daniel)" if x["an_daniel"] else "") + (f'  Hook {x["hook"]["sieger"]}' if x["hook"] and x["hook"]["sieger"] else ""))
    print("geschrieben:", w / "persona-check.json")


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "prompt":
        p = persona(sys.argv[2]); art = sys.argv[3] if len(sys.argv) > 3 else "instagram_post"
        kv = CONFIG["prompts"]["kontext_vorlagen"]
        print(fuellen(p, CONFIG["prompts"]["persona_system"], kv.get(art, art)))
        print("\n----- Hook-Auswahl -----\n")
        print(fuellen(p, CONFIG["prompts"]["hook_auswahl_system"], kv["hook_auswahl"]))
    elif len(sys.argv) == 3 and sys.argv[1] == "auswerten":
        auswerten(sys.argv[2])
    else:
        sys.exit(__doc__)
