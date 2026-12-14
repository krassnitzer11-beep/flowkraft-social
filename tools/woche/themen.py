#!/usr/bin/env python3
"""Themen-Zulieferer für den Wochenplan (Agenten-Ausbau Punkt 4).

  python3 tools/woche/themen.py sammeln content/KWnn
      sammelt im Code, ohne Modell: RSS-Schlagzeilen der letzten 7 Tage (docs/themen/quellen.json),
      Mitbewerber-Seiten und -Notizen (docs/themen/mitbewerber.json, content/mitbewerber-notizen/),
      Anlässe der nächsten 14 Tage (docs/themen/eventkalender.json) und die häufigsten Persona-Einwände
      der letzten 4 Wochen → content/KWnn/themen-input.json
      Danach filtert der Agent `recherche` (Trend, Mitbewerber, Saison) und der `social-media-manager`
      plant als Head of Content.
  python3 tools/woche/themen.py pruefen content/KWnn
      prüft plan.json im Code: Pflichtfelder pro Post, höchstens 1 News-Post, mindestens 1 Einwand-Post,
      Persona-Ziel gültig, Thema nicht doppelt und nicht aus den letzten 4 Wochen. Exit 1 bei Verstoß.

Nie Artikeltext übernehmen: gespeichert werden nur Titel, Datum, Link.
"""
import datetime as dt, email.utils, json, re, subprocess, sys, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import CTX

REPO = Path(__file__).resolve().parents[2]
CFG = REPO / "docs" / "themen"
PERSONAS = [p["id"] for p in json.loads((REPO / "docs/personas/flowkraft_personas.json").read_text(encoding="utf-8"))["personas"]]
QUELL_TYPEN = ("news", "einwand", "saison", "mitbewerber", "eigen")
STOP = set("der die das und oder ein eine einen nicht ist sind zu mit für von im in am an auf es ich du dein deine wir sie man was wie wenn dann noch nur auch so bei aus".split())


def lesen(f, leer):
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else leer


def git(*a):
    r = subprocess.run(["git", "-C", str(REPO), *a], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ""


def wochen_branches(n=4, vor=None):
    """Die letzten n Wochen-Branches (origin/claude/woche-KWnn), neueste zuerst, ohne die aktuelle KW."""
    refs = [l.strip() for l in git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/claude/").splitlines() if "/woche-KW" in l]
    refs.sort(key=lambda r: git("log", "-1", "--format=%ct", r).strip() or "0", reverse=True)
    return [r for r in refs if not (vor and r.endswith(vor))][:n]


def rss(url, tage):
    """[(titel, link, datum)] der letzten `tage` Tage aus RSS oder Atom. Fehler → []."""
    if not url: return []
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "flowkraft-themen/1.0"}), timeout=20, context=CTX) as r:
            root = ET.fromstring(r.read())
    except Exception as e:
        print(f"  RSS nicht lesbar ({url[:60]}): {type(e).__name__}"); return []
    grenze = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=tage); out = []
    for it in root.iter():
        tag = it.tag.split("}")[-1]
        if tag not in ("item", "entry"): continue
        f = {c.tag.split("}")[-1]: c for c in it}
        titel = (f.get("title").text or "").strip() if f.get("title") is not None else ""
        link = f.get("link"); link = (link.get("href") or link.text or "").strip() if link is not None else ""
        d = next((f[k] for k in ("pubDate", "published", "updated", "date") if f.get(k) is not None), None)
        try:
            ds = (d.text or "").strip() if d is not None else ""
            datum = email.utils.parsedate_to_datetime(ds) if "," in ds else dt.datetime.fromisoformat(ds.replace("Z", "+00:00"))
            if datum.tzinfo is None: datum = datum.replace(tzinfo=dt.timezone.utc)
        except Exception:
            datum = None
        if titel and (datum is None or datum >= grenze):
            out.append({"titel": titel, "link": link, "datum": datum.date().isoformat() if datum else ""})
    return out[:30]


def wochenstart(w):
    m = re.search(r"KW(\d+)", w.name, re.I); morgen = dt.date.today() + dt.timedelta(days=1)
    kw = int(m.group(1)) if m else morgen.isocalendar()[1]; jahr = morgen.isocalendar()[0]
    if kw < morgen.isocalendar()[1] - 26: jahr += 1   # Jahreswechsel
    return dt.date.fromisocalendar(jahr, kw, 1)


def woerter(s): return {x for x in re.findall(r"[a-zäöüß]{3,}", s.lower()) if x not in STOP}


def einwaende(vor):
    """Persona-Einwände der letzten 4 Wochen + content/ideen.md, ähnliche zusammengefasst, nach Häufigkeit."""
    roh = []
    for ref in wochen_branches(4, vor):
        kw = ref.rsplit("-", 1)[-1]
        pc = git("show", f"{ref}:content/{kw}/persona-check.json")
        if not pc: continue
        try: d = json.loads(pc)
        except ValueError: continue
        roh += [(i, kw) for i in d.get("content_ideen", [])]
        for p in d.get("posts", []):
            for r in (p.get("runden") or [])[-1:]:
                roh += [(x["hauptbedenken"], kw) for x in r.get("reaktionen", []) if x.get("hauptbedenken")]
    ideen = REPO / "content" / "ideen.md"
    if ideen.exists():
        roh += [(l.strip("-* ").strip(), "ideen.md") for l in ideen.read_text(encoding="utf-8").splitlines()
                if l.strip().startswith(("-", "*")) and "~~" not in l and len(l.strip()) > 12]
    gruppen = []
    for text, quelle in roh:
        w = woerter(text)
        if not w: continue
        for g in gruppen:
            if len(w & g["w"]) / max(1, len(w | g["w"])) >= .34:
                g["anzahl"] += 1; g["w"] |= w; g["quellen"].add(quelle); break
        else:
            gruppen.append({"beispiel": text, "anzahl": 1, "w": set(w), "quellen": {quelle}})
    gruppen.sort(key=lambda g: g["anzahl"], reverse=True)
    return [{"einwand": g["beispiel"], "anzahl": g["anzahl"], "quellen": sorted(g["quellen"])} for g in gruppen[:8]]


def sammeln(woche):
    w = Path(woche).resolve(); w.mkdir(parents=True, exist_ok=True); start = wochenstart(w)
    q = lesen(CFG / "quellen.json", {"quellen": []})["quellen"]
    trends = [{"quelle": x["name"], **i} for x in q for i in rss(x.get("rss", ""), 7)]
    mb = lesen(CFG / "mitbewerber.json", {"mitbewerber": []})["mitbewerber"]
    mitb = [{"name": x["name"], "url": x.get("url", ""), "schlagzeilen": rss(x.get("rss", ""), 30)} for x in mb if not x.get("beispiel")]
    notizen = []
    nd = REPO / "content" / "mitbewerber-notizen"
    for f in sorted(nd.glob("*.md")) if nd.exists() else []:
        if f.name.lower() != "readme.md" and (dt.datetime.now().timestamp() - f.stat().st_mtime) < 60 * 86400:
            notizen.append({"datei": f.name, "text": f.read_text(encoding="utf-8")[:1500]})
    ende = start + dt.timedelta(days=14)
    saison = [a for a in lesen(CFG / "eventkalender.json", {"anlaesse": []})["anlaesse"]
              if dt.date.fromisoformat(a.get("von", a.get("datum", "1900-01-01"))) <= ende and dt.date.fromisoformat(a.get("bis", a.get("von", a.get("datum", "1900-01-01")))) >= start]
    res = {"woche_ab": start.isoformat(), "trends": trends, "mitbewerber": mitb, "mitbewerber_notizen": notizen,
           "saison": saison, "einwaende": einwaende(w.name),
           "hinweis": "Einträge mit beispiel: true sind Platzhalter von Daniel, keine Fakten. Nie Artikeltext übernehmen, nur eigene Zusammenfassung plus Link."}
    (w / "themen-input.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Woche ab {start}: {len(trends)} Schlagzeilen, {len(mitb)} Mitbewerber, {len(notizen)} Notizen, "
          f"{len(saison)} Anlässe, {len(res['einwaende'])} Einwand-Gruppen → {w / 'themen-input.json'}")


def pruefen(woche):
    w = Path(woche).resolve(); plan = json.loads((w / "plan.json").read_text(encoding="utf-8")); fehler = []
    posts = plan["posts"]
    for p in posts:
        for k in ("thema", "quelle_typ", "persona_ziel", "hook_idee"):
            if not p.get(k): fehler.append(f'{p["tag"]}: Feld „{k}“ fehlt')
        ka = p.get("kernaussage") or {}
        for k in ("zielkunde", "problem", "folge", "loesung", "nutzen"):
            if not ka.get(k): fehler.append(f'{p["tag"]}: Kernaussage ohne „{k}“ (wer, welches Problem, was es kostet, Lösung, konkreter Nutzen)')
        if p.get("quelle_typ") and p["quelle_typ"] not in QUELL_TYPEN: fehler.append(f'{p["tag"]}: quelle_typ „{p["quelle_typ"]}“ unbekannt ({", ".join(QUELL_TYPEN)})')
        if p.get("quelle_typ") in ("news", "mitbewerber") and not p.get("quellen"): fehler.append(f'{p["tag"]}: News/Mitbewerber-Post ohne Quellen-Link')
        for z in ([p["persona_ziel"]] if isinstance(p.get("persona_ziel"), str) else p.get("persona_ziel") or []):
            if z not in PERSONAS: fehler.append(f'{p["tag"]}: persona_ziel „{z}“ unbekannt ({", ".join(PERSONAS)})')
    typen = [p.get("quelle_typ") for p in posts]
    if typen.count("news") > 1: fehler.append(f"{typen.count('news')} News-Posts, erlaubt höchstens 1")
    if "einwand" not in typen: fehler.append("kein Post aus einem Einwand (mindestens 1)")
    themen = [woerter(p.get("thema", "")) for p in posts]
    for i in range(len(posts)):
        for j in range(i + 1, len(posts)):
            if themen[i] and len(themen[i] & themen[j]) / len(themen[i] | themen[j]) >= .5:
                fehler.append(f'Thema doppelt: {posts[i]["tag"]} und {posts[j]["tag"]}')
    for ref in wochen_branches(4, w.name):
        alt = git("show", f'{ref}:content/{ref.rsplit("-", 1)[-1]}/plan.json')
        try: alt = json.loads(alt) if alt else {"posts": []}
        except ValueError: continue
        for a in alt["posts"]:
            aw = woerter(a.get("thema", ""))
            for p, t in zip(posts, themen):
                if aw and t and len(aw & t) / len(aw | t) >= .5:
                    fehler.append(f'{p["tag"]}: Thema schon in {ref.rsplit("-", 1)[-1]} ({a.get("thema")})')
    for f in fehler: print("✗", f)
    print("Plan ok" if not fehler else f"{len(fehler)} Punkte im Plan korrigieren")
    return 1 if fehler else 0


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "sammeln": sammeln(sys.argv[2])
    elif len(sys.argv) == 3 and sys.argv[1] == "pruefen": sys.exit(pruefen(sys.argv[2]))
    else: sys.exit(__doc__)
