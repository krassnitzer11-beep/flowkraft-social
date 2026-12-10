#!/usr/bin/env python3
"""Lernschleife (Agenten-Ausbau Punkt 2): Persona-Prognose gegen echte Zahlen.

  python3 tools/woche/lernschleife.py auswerten [--nur-monatsanfang]
      sammelt aus allen Wochen-Branches die Persona-Werte (persona-check.json) und Zernio-IDs (drafts.json),
      holt für veröffentlichte Posts (mindestens 7 Tage alt) die Zahlen aus Zernio, rechnet den Erfolgswert
      und die Rangkorrelation (Spearman) im Code → content/analysen/lernschleife-JJJJ-MM.json
      Mit --nur-monatsanfang läuft es nur am ersten Samstag im Monat (Tag 1–7), sonst Ende ohne Fehler.
  python3 tools/woche/lernschleife.py uebernehmen content/analysen/persona-vorschlaege-JJJJ-MM.json 1,3
      übernimmt die genannten Vorschläge in docs/personas/flowkraft_personas.json, vorher Sicherung
      docs/personas/personas_backup_JJJJ-MM-TT.json. NUR auf Daniels ausdrückliches Ja.

Die Änderungsvorschläge schreibt der Agent `analyst` (starkes Modell) nach content/analysen/persona-vorschlaege-JJJJ-MM.json:
  [{"nr": 1, "persona": "wolfgang", "feld": "einwaende", "alt": "…", "neu": "…", "begruendung": "welche Zahlen das belegen"}]
"""
import datetime as dt, json, shutil, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import REPO, call

CFG = json.loads((REPO / "docs" / "lernschleife.json").read_text(encoding="utf-8"))
PFILE = REPO / "docs" / "personas" / "flowkraft_personas.json"
ART = {"Story": "story", "Video": "linkedin", "Standbild": "linkedin"}


def git(*a):
    r = subprocess.run(["git", "-C", str(REPO), *a], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ""


def json_aus(ref, pfad):
    t = git("show", f"{ref}:{pfad}")
    try: return json.loads(t) if t else None
    except ValueError: return None


def raenge(xs):
    o = sorted(range(len(xs)), key=lambda i: xs[i]); r = [0.0] * len(xs); i = 0
    while i < len(o):
        j = i
        while j + 1 < len(o) and xs[o[j + 1]] == xs[o[i]]: j += 1
        for k in range(i, j + 1): r[o[k]] = (i + j) / 2 + 1
        i = j + 1
    return r


def spearman(a, b):
    ra, rb = raenge(a), raenge(b); n = len(a); ma, mb = sum(ra) / n, sum(rb) / n
    cov = sum((x - ma) * (y - mb) for x, y in zip(ra, rb)); va = sum((x - ma) ** 2 for x in ra) ** .5; vb = sum((y - mb) ** 2 for y in rb) ** .5
    return round(cov / (va * vb), 2) if va and vb else None


def auswerten():
    refs = [l.strip() for l in git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/claude/").splitlines() if "/woche-KW" in l]
    jetzt = dt.datetime.now(dt.timezone.utc); G = CFG["gewichte"]; posts = []
    for ref in refs:
        kw = ref.rsplit("-", 1)[-1]
        pc = json_aus(ref, f"content/{kw}/persona-check.json"); dr = json_aus(ref, f"content/{kw}/drafts.json")
        if not pc or not dr: continue
        score = {(p["tag"], p["art"]): p["schnitt_handlung"] for p in pc.get("posts", [])}
        for d in dr:
            if not d.get("id") or d.get("vorschau"): continue
            art = "linkedin_firma" if d.get("kanal") == "linkedin_firma" else ART.get(d.get("typ"), "instagram_post") if d.get("kanal") == "linkedin" or d.get("typ") == "Story" else "instagram_post"
            if (d["tag"], art) not in score: continue
            st, a = call("GET", f"/metrics/posts?postId={d['id']}")   # API v2: eine Zeile pro Publikation
            zs = [z for z in a.get("data", []) if z.get("syncStatus") not in ("pending", "unavailable")] if st == 200 else []
            if not zs: continue
            pub = zs[0].get("publishedAt")
            if not pub or (jetzt - dt.datetime.fromisoformat(pub.replace("Z", "+00:00"))).days < CFG["mindestalter_tage"]: continue
            an = {}
            for z in zs:
                for k, v in (z.get("metrics") or {}).items():
                    if isinstance(v, (int, float)): an[k] = an.get(k, 0) + v
            reich = an.get("reach") or an.get("impressions") or 0
            if not reich: continue
            wert = sum(G[k] * (an.get(k) or 0) for k in G) / reich * 1000
            posts.append({"woche": kw, "tag": d["tag"], "kanal": d["kanal"], "art": art, "id": d["id"], "persona_score": score[(d["tag"], art)],
                          "erfolg": round(wert, 1), "reichweite": reich, **{k: an.get(k) or 0 for k in G}})
    monat = jetzt.strftime("%Y-%m"); n = len(posts)
    res = {"monat": monat, "erstellt": jetzt.date().isoformat(), "posts_ausgewertet": n, "gewichte": G}
    if n < CFG["mindestanzahl_posts"]:
        res.update({"spearman": None, "ampel": "zu wenig Daten",
                    "hinweis": f"Erst {n} veröffentlichte Posts mit Zahlen (mindestens {CFG['mindestalter_tage']} Tage alt). Ab {CFG['mindestanzahl_posts']} wird verglichen."})
    else:
        rho = spearman([p["persona_score"] for p in posts], [p["erfolg"] for p in posts])
        A = CFG["ampel"]; ampel = "gruen" if rho is not None and rho >= A["gruen_ab"] else "gelb" if rho is not None and rho >= A["gelb_ab"] else "rot"
        rp, re_ = raenge([p["persona_score"] for p in posts]), raenge([p["erfolg"] for p in posts])
        for p, a, b in zip(posts, rp, re_): p["rang_diff"] = a - b
        res.update({"spearman": rho, "ampel": ampel,
                    "persona_hoch_erfolg_niedrig": sorted(posts, key=lambda p: -p["rang_diff"])[:3],
                    "persona_niedrig_erfolg_hoch": sorted(posts, key=lambda p: p["rang_diff"])[:3]})
    res["posts"] = posts
    # Verlauf der Vormonate (Dateien auf den Analyse-Branches)
    verlauf = {}
    for ref in [l.strip() for l in git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/claude/").splitlines() if "/analyse-KW" in l]:
        for f in git("ls-tree", "--name-only", ref, "content/analysen/").split():
            if "lernschleife-" in f and (d := json_aus(ref, f)) and d.get("spearman") is not None: verlauf[d["monat"]] = d["spearman"]
    verlauf[monat] = res["spearman"]; res["verlauf"] = dict(sorted(verlauf.items()))
    z = REPO / "content" / "analysen" / f"lernschleife-{monat}.json"; z.parent.mkdir(parents=True, exist_ok=True)
    z.write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Lernschleife {monat}: {n} Posts, Spearman {res['spearman']}, {res['ampel']} → {z}")


def uebernehmen(datei, nummern):
    vor = json.loads(Path(datei).read_text(encoding="utf-8")); cfg = json.loads(PFILE.read_text(encoding="utf-8"))
    sicher = PFILE.parent / f"personas_backup_{dt.date.today().isoformat()}.json"; shutil.copy(PFILE, sicher)
    for v in vor:
        if v["nr"] not in nummern: continue
        p = next(x for x in cfg["personas"] if x["id"] == v["persona"]); feld = v["feld"]
        if isinstance(p.get(feld), list):
            if v.get("alt") in p[feld]: p[feld][p[feld].index(v["alt"])] = v["neu"]
            else: p[feld].append(v["neu"])
        else: p[feld] = v["neu"]
        print(f"übernommen: Nr. {v['nr']} {v['persona']}.{feld}")
    cfg["version"] = dt.date.today().isoformat()
    PFILE.write_text(json.dumps(cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"); print("Sicherung:", sicher)


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "auswerten":
        if "--nur-monatsanfang" in sys.argv and dt.date.today().day > 7: print("nicht der erste Samstag im Monat, keine Lernschleife"); sys.exit(0)
        auswerten()
    elif len(sys.argv) == 4 and sys.argv[1] == "uebernehmen":
        uebernehmen(sys.argv[2], {int(x) for x in sys.argv[3].split(",")})
    else: sys.exit(__doc__)
