#!/usr/bin/env python3
"""Persona-Check für die Wochentexte: simulierte Zielkunden (docs/personas/flowkraft_personas.json).

  python3 tools/woche/persona.py prompt wolfgang [instagram_post|linkedin|story]
      ausgefüllter Rollen-Prompt (Persona + Hook-Auswahl) für den persona-check-Agenten
  python3 tools/woche/persona.py auswerten content/KWnn
      liest content/KWnn/persona/*.json, content/KWnn/pruefung-text.json (Prüfer) und
      content/KWnn/persona/aenderungen.json (Copywriter), schreibt content/KWnn/persona-check.json
      und listet, was in die nächste Runde muss

Regeln (Daniel, 07.12.2026, Werte in "regeln" der JSON), vom Code gerechnet, nicht vom Modell:
  freigeben          Ø "handlung" aller Personas >= freigabe_schwelle (7) UND Prüfer-Textprüfung ok
                     UND Brand-Voice-Gate ok (brandvoice.json, falls vorhanden)
  verworfen          Ø unter verwerfen_unter (4): sofort Schluss, wird nicht gerendert
  manuell prüfen     Ø steigt zwischen zwei Runden um weniger als min_verbesserung (0,5): Schluss, Daniel schaut selbst
  überarbeiten       sonst, solange noch Überarbeitungen übrig sind (höchstens max_ueberarbeitungen = 3)
  nicht freigegeben  nach Runde 1 + 3 Überarbeitungen immer noch nicht frei: wird nicht gerendert

art: instagram_post = ganzer Feed-Post (Hook, Bildschirmtexte aller Slides/Stationen, Captions),
     story = Story-Text, linkedin = LinkedIn-Text privates Profil, linkedin_firma = LinkedIn-Text Firmenseite.
"""
import json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CONFIG = json.loads((REPO / "docs" / "personas" / "flowkraft_personas.json").read_text(encoding="utf-8"))
WERTE = ("aufmerksamkeit", "verstaendnis", "relevanz", "vertrauen", "handlung")
TAGE = {t: i for i, t in enumerate(["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"])}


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


def lesen(f, leer):
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else leer


def auswerten(woche):
    w = Path(woche).resolve(); d = w / "persona"; R = CONFIG["regeln"]
    files = sorted(x for x in d.glob("*.json") if x.name != "aenderungen.json") if d.exists() else []
    if not files: sys.exit(f"keine Persona-Bewertungen in {d}")
    namen = {p["id"]: p["spitzname"] for p in CONFIG["personas"]}
    pruef = {(x["tag"], x.get("art", "instagram_post")): x for x in lesen(w / "pruefung-text.json", [])}
    global DANIEL
    DANIEL = {(x["tag"], x.get("art", "instagram_post")): x for x in lesen(w / "daniel-freigabe.json", [])}
    aend = lesen(d / "aenderungen.json", [])
    bv = {(x["tag"], x["art"]): x for x in lesen(w / "brandvoice.json", {"posts": []})["posts"]}
    posts, ideen = {}, []
    # Wer zählt (Daniel 14.12.2026): nur die Zielkunden des Posts; LinkedIn nur Personas, die LinkedIn nutzen
    plan = lesen(w / "plan.json", {"posts": []}); ziel = {}
    for pp in plan.get("posts", []):
        z = pp.get("persona_ziel") or []; ziel[pp["tag"]] = [z] if isinstance(z, str) else list(z)
    li_ids = R.get("linkedin_personas") or []
    def zaehlt(tag, art):
        return li_ids if art.startswith("linkedin") else ziel.get(tag) or []
    for f in files:
        data = json.loads(f.read_text(encoding="utf-8"))
        for b in data.get("bewertungen", []):
            pid = b.get("persona") or data.get("persona") or f.stem
            key = (b["tag"], b.get("art", "instagram_post"))
            e = posts.setdefault(key, {"runden": {}, "hook_stimmen": []})
            reak = {"persona": namen.get(pid, pid), "id": pid, **{k: b.get(k) for k in
                    ("erste_reaktion", *WERTE, "ausstiegspunkt", "hauptbedenken", "was_fehlt", "verbesserung", "verstanden_als")}}
            e["runden"].setdefault(int(b.get("runde", 1)), {})[pid] = reak   # je Persona und Runde nur die letzte Bewertung
            if b.get("hooks"): e["hook_stimmen"].append({"persona": namen.get(pid, pid), **b["hooks"]})
            for i in b.get("content_ideen", []) or []:
                if i and i not in ideen: ideen.append(i)
    out, naechste = [], []
    for (tag, art), e in posts.items():
        runden = []
        for n in sorted(e["runden"]):
            reak = list(e["runden"][n].values()); ids = zaehlt(tag, art)
            for x in reak: x["zielkunde"] = not ids or x["id"] in ids
            h = [int(x["handlung"] or 0) for x in reak if x["zielkunde"]] or [int(x["handlung"] or 0) for x in reak]
            schnitt = round(sum(h) / len(h), 1) if h else 0
            runden.append({"runde": n, "schnitt_handlung": schnitt, "reaktionen": reak})
        letzte = runden[-1]; pr = pruef.get((tag, art))
        pr_ok = bool(pr and pr.get("ok"))
        ueberarbeitungen = letzte["runde"] - 1
        bvx = bv.get((tag, art)); bv_ok = bvx is None or bvx.get("ok")   # Brand-Voice-Gate (brandvoice.py), fehlt es, zählt es nicht
        sch = letzte["schnitt_handlung"]; vor = runden[-2]["schnitt_handlung"] if len(runden) > 1 else None
        # Stillstand erst nach zwei Überarbeitungen ohne Fortschritt, verworfen erst nach der letzten Runde (Daniel 14.12.2026)
        vorvor = runden[-3]["schnitt_handlung"] if len(runden) > 2 else None
        stillstand = vorvor is not None and sch < R["freigabe_schwelle"] and sch - vorvor < R.get("min_verbesserung", 0)
        letzte_runde = ueberarbeitungen >= R["max_ueberarbeitungen"]
        dan = DANIEL.get((tag, art))   # Daniels ausdrückliche Entscheidung (content/KWnn/daniel-freigabe.json): Personas sind Filter, keine Entscheidung
        if sch >= R["freigabe_schwelle"] and pr_ok and bv_ok: u = "freigeben"
        elif dan and pr_ok and bv_ok: u = "freigeben"
        elif letzte_runde and sch < R.get("verwerfen_unter", 0): u = "verworfen"
        elif bvx and bvx.get("urteil") == "blockiert": u = "nicht freigegeben"
        elif stillstand: u = "manuell prüfen"
        elif ueberarbeitungen < R["max_ueberarbeitungen"] or (sch >= R["freigabe_schwelle"] and pr_ok and not bv_ok and bvx.get("urteil") == "korrigieren"):
            u = "überarbeiten"; naechste.append((tag, art))
        else: u = "nicht freigegeben"
        k = lambda v: str(v).replace(".", ",")
        grund = (f"Daniel hat entschieden ({dan.get('datum', '')}): „{dan.get('zitat', '')}“, Kunden Ø {str(sch).replace('.', ',')}" if dan and sch < R["freigabe_schwelle"] else "") if u == "freigeben" else (
            f"Kunden Ø {k(sch)}, unter {R['verwerfen_unter']}: verworfen" if u == "verworfen"
            else f"Kunden Ø {k(vorvor)} → {k(sch)} in zwei Runden, keine Verbesserung um {k(R['min_verbesserung'])}: bitte selbst ansehen" if u == "manuell prüfen"
            else f"Kunden Ø {k(sch)} (Ziel {R['freigabe_schwelle']})" if sch < R["freigabe_schwelle"]
            else f"Prüfer: {pr.get('grund', 'Textprüfung fehlt') if pr else 'Textprüfung fehlt'}" if not pr_ok
            else ("Ton: " + "; ".join(f"{h['regel']} „{h['fund']}“" for h in bvx["harte"][:3])) if bvx.get("harte") else f"Ton {bvx.get('ton')} (Ziel 7)")
        zaehl = {}
        for s in e["hook_stimmen"]:
            g = s.get("gewaehlt")
            if g and g != "keiner": zaehl[g] = zaehl.get(g, 0) + 1
        out.append({"tag": tag, "art": art, "urteil": u, "freigegeben": u == "freigeben", "grund": grund,
                    "schnitt_handlung": letzte["schnitt_handlung"], "ueberarbeitungen": ueberarbeitungen,
                    "pruefer": pr, "hook": {"sieger": max(zaehl, key=zaehl.get) if zaehl else None, "stimmen": e["hook_stimmen"]} if e["hook_stimmen"] else None,
                    "aenderungen": [a for a in aend if a.get("tag") == tag and a.get("art", "instagram_post") == art],
                    "runden": runden})
    out.sort(key=lambda x: (TAGE.get(x["tag"], 9), x["art"]))
    # Verlauf pro Post: jede Runde mit Text-Änderungen und Scores (Punkt 1 Agenten-Ausbau)
    vd = w / "persona" / "verlauf"; vd.mkdir(parents=True, exist_ok=True)
    for x in out:
        (vd / f'{x["tag"]}-{x["art"]}.json').write_text(json.dumps({
            "tag": x["tag"], "art": x["art"], "status": x["urteil"], "grund": x["grund"],
            "score_verlauf": [r["schnitt_handlung"] for r in x["runden"]],
            "runden": [{"runde": r["runde"], "schnitt_handlung": r["schnitt_handlung"],
                        "scores": {q["id"]: {kk: q.get(kk) for kk in WERTE} for q in r["reaktionen"]},
                        "aenderungsgrund": [a for a in x["aenderungen"] if int(a.get("runde", 0) or 0) == r["runde"]]} for r in x["runden"]]},
            ensure_ascii=False, indent=1), encoding="utf-8")
    res = {"version": CONFIG["version"], "regeln": R, "posts": out, "content_ideen": ideen}
    (w / "persona-check.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    for x in out:
        print(f'{x["tag"]:3} {x["art"]:15} Runde {x["runden"][-1]["runde"]}  Kunden Ø {x["schnitt_handlung"]:>4}  '
              f'Prüfer {"ok" if x["pruefer"] and x["pruefer"].get("ok") else "offen"}  → {x["urteil"]}'
              + (f'  Hook {x["hook"]["sieger"]}' if x["hook"] and x["hook"]["sieger"] else ""))
    print("geschrieben:", w / "persona-check.json")
    if naechste:
        print("NÄCHSTE RUNDE (Copywriter überarbeitet, Prüfer und Personas prüfen nur diese):",
              ", ".join(f"{t} {a}" for t, a in sorted(naechste, key=lambda x: (TAGE.get(x[0], 9), x[1]))))
    else:
        print("Textfreigabe abgeschlossen. Weiter mit Design; gerendert wird nur, was freigegeben ist.")


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "prompt":
        p = persona(sys.argv[2]); art = sys.argv[3] if len(sys.argv) > 3 else "instagram_post"
        kv = CONFIG["prompts"]["kontext_vorlagen"]
        kontext = kv.get(art) or (kv["linkedin"] + " (Beitrag der Firmenseite flowkraft, nicht von Daniel privat)" if art == "linkedin_firma" else art)
        print(fuellen(p, CONFIG["prompts"]["persona_system"], kontext))
        print("\n----- Hook-Auswahl -----\n")
        print(fuellen(p, CONFIG["prompts"]["hook_auswahl_system"], kv["hook_auswahl"]))
    elif len(sys.argv) == 3 and sys.argv[1] == "auswerten":
        auswerten(sys.argv[2])
    else:
        sys.exit(__doc__)
