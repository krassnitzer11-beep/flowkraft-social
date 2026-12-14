#!/usr/bin/env python3
"""Brand-Voice-Gate: harte Ton-Prüfung im Code, bevor ein Text zur Freigabe kommt.

  python3 tools/woche/brandvoice.py pruefen content/KWnn
      prüft alle Kundentexte der Woche (Hook, Bildschirmtexte, Captions, LinkedIn, Story) aus texte.md,
      liest den Ton-Wert des Prüfers aus pruefung-text.json (Feld "ton" 1–10, falls vorhanden),
      schreibt content/KWnn/brandvoice.json, Exit 1 wenn etwas blockiert oder zu korrigieren ist
  python3 tools/woche/brandvoice.py text "Ein Text …" [bildschirm|caption_instagram|caption_facebook|linkedin|story]
      prüft einen einzelnen Text (zum Ausprobieren, auch für Mails und Landingpage-Texte)

Regeln: docs/brandvoice/flowkraft_brandvoice.json. Gerechnet wird im Code, nicht vom Modell:
  ok           keine harten Fehler und Ton >= 7 (fehlt der Ton-Wert, zählen nur die harten Fehler)
  korrigieren  harte Fehler oder Ton 5–6: der Copywriter ändert NUR die Fundstellen, dann neu prüfen
  blockiert    Ton < 5, oder nach einer echten Korrektur (Text geändert) immer noch harte Fehler.
               Mehrfaches Aufrufen ohne Textänderung ändert nichts am Urteil.
"""
import hashlib, json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
R = json.loads((REPO / "docs" / "brandvoice" / "flowkraft_brandvoice.json").read_text(encoding="utf-8"))
TAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿⭐⭕✅❌]")
FELD = re.compile(r"\b(outline|title|script|p|cta|cta_instagram|num|text)\s+„([^“]*)“")


def woerter(t): return len(re.findall(r"[\wÄÖÜäöüß€%]+", t))


def pruefe_text(text, kanal):
    """Liste der harten Fehler und Warnungen für einen Kundentext."""
    harte, warn = [], []
    low = text.lower()
    for w in R["verbotene_woerter"]:
        for m in re.finditer(rf"(?<![\wäöüß]){re.escape(w)}(?![\wäöüß])", low):
            harte.append({"regel": "verbotenes Wort", "fund": text[m.start():m.end()], "stelle": ausschnitt(text, m.start(), m.end())})
    for mu in R["verbotene_muster"]:
        for m in re.finditer(mu["regex"], text):
            harte.append({"regel": mu["name"], "fund": m.group(0).strip() or m.group(0), "stelle": ausschnitt(text, m.start(), m.end()), "hinweis": mu.get("hinweis", "")})
    for mu in R["warn_muster"]:
        for m in re.finditer(mu["regex"], text):
            warn.append({"regel": mu["name"], "fund": m.group(0), "stelle": ausschnitt(text, m.start(), m.end())})
    k = R["kanal_regeln"].get(kanal, {})
    em = EMOJI.findall(text); ht = re.findall(r"(?<!\w)#[\wÄÖÜäöüß]+", text); n = woerter(re.sub(r"#\S+|https?://\S+", "", text))
    if len(em) > k.get("emojis_max", 1): harte.append({"regel": f"zu viele Emojis ({len(em)}, erlaubt {k.get('emojis_max', 1)})", "fund": "".join(em)})
    if len(ht) > k.get("hashtags_max", 5): harte.append({"regel": f"zu viele Hashtags ({len(ht)}, erlaubt {k.get('hashtags_max', 5)})", "fund": " ".join(ht)})
    if any(h != h.lower() for h in ht): warn.append({"regel": "Hashtags klein schreiben", "fund": " ".join(h for h in ht if h != h.lower())})
    if k.get("woerter_hart_max") and n > k["woerter_hart_max"]:
        harte.append({"regel": f"zu viel Text ({n} Wörter, erlaubt {k['woerter_hart_max']}: Etikett, Problem, Folge, Lösung, Nutzen kurz)", "fund": text[:60] + "…"})
    if kanal == "story":
        # Story = Reel-Aufbau komprimiert (Daniel 14.12.2026): Etikett, Problem, Folge, Lösung, Nutzen, je eine kurze Zeile
        teile = dict(re.findall(r"(?m)^(Etikett|Problem|Folge|Lösung|Nutzen):\s*(.+)$", text))
        for f in ("Etikett", "Problem", "Folge", "Lösung", "Nutzen"):
            if f not in teile: harte.append({"regel": f"Story ohne Zeile „{f}“", "fund": text[:60]})
        for f, v in teile.items():
            grenze = 4 if f == "Etikett" else 10
            if woerter(v) > grenze: harte.append({"regel": f"{f} zu lang ({woerter(v)} Wörter, höchstens {grenze})", "fund": v})
    if k.get("woerter_max") and n > k["woerter_max"]: warn.append({"regel": f"lang ({n} Wörter, Richtwert bis {k['woerter_max']})", "fund": ""})
    if k.get("woerter_min") and n < k["woerter_min"]: warn.append({"regel": f"kurz ({n} Wörter, Richtwert ab {k['woerter_min']})", "fund": ""})
    saetze = [s for s in re.split(r"(?<=[.!?])\s+", re.sub(r"#\S+|https?://\S+", "", text)) if woerter(s)]
    if saetze and kanal != "bildschirm":
        schnitt = sum(woerter(s) for s in saetze) / len(saetze)
        if schnitt > R["satzlaenge_warnung_ab"]: warn.append({"regel": f"Sätze im Schnitt {schnitt:.0f} Wörter (Ziel unter {R['satzlaenge_warnung_ab']})", "fund": ""})
    return harte, warn


def ausschnitt(t, a, b, rand=30):
    s = t[max(0, a - rand):b + rand].replace("\n", " ")
    return ("…" if a > rand else "") + s + ("…" if b + rand < len(t) else "")


def abschnitte(w):
    """{tag: Abschnittstext} aus texte.md; Tag = erstes Wort der Überschrift (## Mo 07.12. · …)."""
    t = (w / "texte.md").read_text(encoding="utf-8"); out = {}
    for m in re.finditer(r"(?m)^## (\w+)\b[^\n]*\n(.*?)(?=^## |\Z)", t, re.S):
        if m.group(1) in TAGE: out[m.group(1)] = m.group(2)
    return out


def block(sec, kopf):
    """Inhalt nach **Kopf…** bis zum nächsten **Block**, --- oder Abschnittsende."""
    m = re.search(rf"(?m)^\*\*{kopf}[^\n]*\*\*[^\n]*\n(.*?)(?=^\*\*|^---|\Z)", sec, re.S)
    return m.group(1).strip() if m else ""


def kundentexte(sec):
    """Was der Kunde sieht, nach Kanal: [(art, kanal, text)]. Interne Notizen (Begründungen, Animation, Szenen) bleiben draußen."""
    teile = []
    hb = re.search(r"(?m)^\*\*Hook[^\n]*\n(.*?)(?=\n\n|\n\*\*|\Z)", sec, re.S)
    if hb:
        zeilen = [l.strip("- ").strip() for l in hb.group(1).splitlines() if l.strip().startswith("-")]
        best = next((l for l in zeilen if "besser" in l), zeilen[0] if zeilen else "")
        h = re.sub(r"^[A-Z]\s*(\([^)]*\))?\s*:\s*", "", best).strip()
        if h: teile.append(("instagram_post", "bildschirm", h))
    bild = [g for _, g in FELD.findall(sec)]
    if bild: teile.append(("instagram_post", "bildschirm", "\n".join(bild)))
    for kopf, kanal in (("Caption Instagram", "caption_instagram"), ("Caption Facebook", "caption_facebook")):
        b = block(sec, kopf)
        if b: teile.append(("instagram_post", kanal, b))
    li = block(sec, "LinkedIn")
    if li: teile.append(("linkedin", "linkedin", li))
    lf = block(sec, "Firmenseite LinkedIn")   # Firmenseite „flowkraft“, eigener Text, Link zum KI-ROI-Check erlaubt
    if lf: teile.append(("linkedin_firma", "linkedin", lf))
    st = re.search(r"(?m)^\*\*Story:?\*\*:?[^\n]*\n(.*?)(?=\n\n\*\*|\n---|\Z)", sec, re.S)
    if st:
        zeilen = [l.strip().lstrip("-* ").strip() for l in st.group(1).splitlines() if l.strip()]
        teile.append(("story", "story", "\n".join(zeilen)))
    return teile


def pruefen(woche):
    w = Path(woche).resolve(); U = R["urteil"]
    pr = {(x["tag"], x.get("art", "instagram_post")): x for x in
          (json.loads((w / "pruefung-text.json").read_text(encoding="utf-8")) if (w / "pruefung-text.json").exists() else [])}
    alt = {(x["tag"], x["art"]): x for x in
           (json.loads((w / "brandvoice.json").read_text(encoding="utf-8"))["posts"] if (w / "brandvoice.json").exists() else [])}
    res = []
    for tag, sec in abschnitte(w).items():
        arten = {}; texte_je_art = {}
        for art, kanal, text in kundentexte(sec):
            texte_je_art[art] = texte_je_art.get(art, "") + "\n" + text
            harte, warn = pruefe_text(text, kanal)
            e = arten.setdefault(art, {"harte": [], "warnungen": []})
            e["harte"] += [{**h, "kanal": kanal} for h in harte]; e["warnungen"] += [{**x, "kanal": kanal} for x in warn]
        for art, e in arten.items():
            ton = (pr.get((tag, art)) or {}).get("ton"); a = alt.get((tag, art)) or {}
            h = hashlib.sha1(texte_je_art.get(art, "").encode()).hexdigest()[:12]
            # Korrektur zählt nur, wenn der Text seit der letzten Meldung „korrigieren“ wirklich geändert wurde
            korrigiert = a.get("urteil") == "korrigieren" and a.get("hash") != h
            runde = a.get("runde", 1) + 1 if korrigiert else a.get("runde", 1) if a.get("hash") == h else 1
            if (ton is not None and ton < U["ton_korrigieren_ab"]) or (e["harte"] and runde >= 2): u = "blockiert"
            elif e["harte"] or (ton is not None and ton < U["ton_ok_ab"]): u = "korrigieren"
            else: u = "ok"
            res.append({"tag": tag, "art": art, "urteil": u, "ok": u == "ok", "ton": ton, "runde": runde, "hash": h, **e})
    res.sort(key=lambda x: (TAGE.index(x["tag"]), x["art"]))
    (w / "brandvoice.json").write_text(json.dumps({"version": R["version"], "posts": res}, ensure_ascii=False, indent=1), encoding="utf-8")
    offen = 0
    for x in res:
        print(f'{x["tag"]:3} {x["art"]:15} {x["urteil"]:12} Ton {x["ton"] if x["ton"] is not None else "–":>2}  '
              f'{len(x["harte"])} harte Fehler, {len(x["warnungen"])} Warnungen')
        for h in x["harte"]: print(f'      ✗ {h["regel"]} ({h["kanal"]}): „{h["fund"]}“  {h.get("stelle", "")}')
        offen += x["urteil"] != "ok"
    print("geschrieben:", w / "brandvoice.json")
    if offen: print("KORRIGIEREN: Copywriter ändert nur die markierten Stellen, dann erneut prüfen. Blockiert = wird nicht produziert.")
    return 1 if offen else 0


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "pruefen":
        sys.exit(pruefen(sys.argv[2]))
    elif len(sys.argv) >= 3 and sys.argv[1] == "text":
        harte, warn = pruefe_text(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "caption_instagram")
        print("ok" if not harte else "korrigieren")
        for h in harte: print("  ✗", h["regel"], "–", h["fund"])
        for x in warn: print("  !", x["regel"], "–", x["fund"])
        sys.exit(1 if harte else 0)
    else:
        sys.exit(__doc__)
