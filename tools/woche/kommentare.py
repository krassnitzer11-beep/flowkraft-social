#!/usr/bin/env python3
"""Kommentar-Agent (Agenten-Ausbau Punkt 5): Kommentare holen, Seite mit Antwortvorschlägen bauen. Antwortet NIE selbst.

  python3 tools/woche/kommentare.py abrufen [tage=30]
      holt über Zernio (Inbox) die Kommentare auf Instagram-, Facebook- und LinkedIn-Posts der letzten Tage,
      nur offene (Daniel hat noch nicht geantwortet) → out/kommentare-roh.json (nicht im Repository)
      Exit 2, wenn es keine offenen Kommentare gibt (dann ist nichts weiter zu tun)
  python3 tools/woche/kommentare.py seite [--lokal]
      liest out/kommentare-auswertung.json (vom Agenten `community`), prüft jeden Vorschlag mit dem Brand-Voice-Gate,
      lädt die Seite „Kommentare“ zu Netlify (ersetzt die vorige, Freigabeseiten bleiben) und schickt bei Fragen,
      Kritik oder Kaufsignalen eine kurze Mail über MAKE_NOTIFY_URL. Ins Repository kommt nur eine Zählung ohne Namen
      und Texte: content/kommentare/JJJJ-MM-TT.json

Datenschutz: gespeichert werden nur Kommentar-Text, Kommentar-ID, Post-ID und Benutzername, und nur in out/ (flüchtig) und
auf der geschützten Netlify-Seite (online immer nur die neueste; frühere Fassungen hebt Netlify als Deploys auf, die nach
90 Tagen automatisch gelöscht werden, siehe common.netlify_seite). Im Repository stehen keine Namen und keine Kommentartexte.
"""
import datetime as dt, html as H, json, os, sys, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import CTX, REPO, call, netlify_seite
import brandvoice

OUT = REPO / "out"; ROH = OUT / "kommentare-roh.json"; AUS = OUT / "kommentare-auswertung.json"
KAN = {"instagram": "Instagram", "facebook": "Facebook", "linkedin": "LinkedIn"}
FARBE = {"positiv": "#2e9e6a", "neutral": "#9aa7b4", "negativ": "#d9a21b", "kritisch": "#d0453a"}


def abrufen(tage):
    seit = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=tage)).isoformat()[:19] + "Z"
    posts, cursor = [], None
    while True:
        st, r = call("GET", f"/inbox/comments?since={seit}&minComments=1&limit=50" + (f"&cursor={cursor}" if cursor else ""))
        if st != 200: sys.exit(f"Zernio Inbox HTTP {st}: {r}")
        posts += r.get("data", []); cursor = (r.get("pagination") or {}).get("nextCursor")
        if not cursor: break
    roh = []
    for p in posts:
        if p.get("platform") not in KAN: continue
        st, r = call("GET", f"/inbox/comments/{p['id']}?accountId={p['accountId']}&limit=100")
        if st != 200: print(f"  Post {p['id']}: HTTP {st}"); continue
        for c in r.get("comments", []):
            von = c.get("from") or {}
            if von.get("isOwner"): continue
            beantwortet = any((x.get("from") or {}).get("isOwner") for x in c.get("replies") or [])
            if beantwortet or c.get("isHidden"): continue
            roh.append({"id": c["id"], "post_id": p["id"], "account_id": p["accountId"], "kanal": p["platform"],
                        "post_text": (p.get("content") or "")[:80], "post_link": p.get("permalink") or c.get("url") or "",
                        "benutzer": von.get("username") or von.get("name") or "", "text": c.get("message") or "",
                        "zeit": c.get("createdTime", ""), "kann_antworten": c.get("canReply", True)})
    OUT.mkdir(exist_ok=True); ROH.write_text(json.dumps(roh, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(posts)} Posts mit Kommentaren, {len(roh)} offene Kommentare → {ROH}")
    return 0 if roh else 2


def seite(lokal=False):
    roh = {c["id"]: c for c in json.loads(ROH.read_text(encoding="utf-8"))}
    aus = json.loads(AUS.read_text(encoding="utf-8")) if AUS.exists() else []
    gueltig = {"stimmung": set(FARBE), "absicht": {"lob", "frage", "einwand", "kaufsignal", "kritik", "spam", "sonstiges"}}
    rows, fehler = [], []
    for a in aus:
        if a.get("id") not in roh: fehler.append(f"unbekannte id {a.get('id')}"); continue
        if a.get("stimmung") not in gueltig["stimmung"] or a.get("absicht") not in gueltig["absicht"]:
            fehler.append(f"{a['id']}: stimmung/absicht ungültig"); continue
        v = (a.get("vorschlag") or "").strip()
        harte = brandvoice.pruefe_text(v, "story")[0] if v else []
        rows.append({**roh[a["id"]], **a, "vorschlag": v, "ton_fehler": [f"{h['regel']} „{h['fund']}“" for h in harte],
                     "dringend": a.get("absicht") in ("frage", "kaufsignal", "kritik") or a.get("stimmung") == "kritisch"})
    if fehler: print("Auswertung unvollständig:", "; ".join(fehler[:5]))
    rows.sort(key=lambda x: (not x["dringend"], x.get("zeit", "")), reverse=False)
    karten = []
    for x in rows:
        c = FARBE.get(x["stimmung"], "#9aa7b4"); lead = x["absicht"] == "kaufsignal"
        karten.append(f'''<article class="k" style="border-left:5px solid {c}">
<header><b>{KAN[x["kanal"]]}</b> · {H.escape(x["benutzer"])} · <span class="sub">{x["zeit"][:16].replace("T", " ")}</span>
<span class="tag" style="background:{c}">{x["absicht"]}{" · dringend" if x["dringend"] else ""}</span></header>
<p class="sub">zu: {H.escape(x["post_text"])}</p>
<blockquote>{H.escape(x["text"])}</blockquote>
{f'<p><b>Kaufsignal:</b> {H.escape(x.get("kaufsignal_grund") or "")}</p>' if lead else ""}
{f'<textarea rows="3">{H.escape(x["vorschlag"])}</textarea>' if x["vorschlag"] else '<p class="sub">Kein Vorschlag (Spam oder Lob).</p>'}
{('<p class="warn">Ton prüfen: ' + H.escape("; ".join(x["ton_fehler"])) + '</p>') if x["ton_fehler"] else ""}
<div class="btns">{'<button onclick="kopie(this)">Antwort kopieren</button>' if x["vorschlag"] else ""}
{f'<a href="{H.escape(x["post_link"])}" target="_blank" rel="noopener">Zum Kommentar</a>' if x["post_link"] else ""}
{f'<button onclick="lead(this)" data-lead="{H.escape(json.dumps({"quelle": "Kommentar", "kanal": KAN[x["kanal"]], "benutzer": x["benutzer"], "post": x["post_link"], "grund": x.get("kaufsignal_grund", "")}, ensure_ascii=False))}">Als Lead kopieren</button>' if lead else ""}</div>
</article>''')
    n_kauf = sum(x["absicht"] == "kaufsignal" for x in rows)
    page = f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Kommentare</title><style>
:root{{--bg:#f4f7fa;--card:#fff;--ink:#14324f;--sub:#4f6478;--line:#dce4ec}}
@media (prefers-color-scheme:dark){{:root{{--bg:#0b1622;--card:#122334;--ink:#e7eef5;--sub:#9db0c2;--line:#21374c}}}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 -apple-system,system-ui,sans-serif}}
.wrap{{max-width:760px;margin:0 auto;padding:24px 16px 60px}} .k{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 14px}}
.sub{{color:var(--sub);font-size:14px}} .tag{{color:#fff;border-radius:999px;padding:2px 9px;font-size:12px;margin-left:6px}}
blockquote{{margin:8px 0;padding:6px 10px;border-left:3px solid var(--line)}} textarea{{width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}}
.btns{{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px}} button,a{{font:inherit;font-size:14px;padding:7px 12px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;text-decoration:none}}
.warn{{color:#d0453a;font-size:14px}}
</style></head><body><div class="wrap"><h1>Kommentare</h1>
<p class="sub">{len(rows)} offen, davon {n_kauf} Kaufsignal{"e" if n_kauf != 1 else ""}. Stand {dt.datetime.now().strftime("%d.%m.%Y %H:%M")}.
Nichts wird automatisch beantwortet: Vorschlag anpassen, kopieren und im Kommentar selbst antworten.</p>
{"".join(karten) or "<p>Keine offenen Kommentare.</p>"}
</div><script>
function kopie(b){{const t=b.closest('.k').querySelector('textarea');navigator.clipboard.writeText(t.value).then(()=>b.textContent='kopiert ✓');}}
function lead(b){{navigator.clipboard.writeText(b.dataset.lead).then(()=>b.textContent='Lead kopiert ✓');}}
</script></body></html>'''
    if lokal:
        f = OUT / "kommentare.html"; f.write_text(page, encoding="utf-8"); print("lokal:", f); return 0
    link = netlify_seite("kommentare", page, behalten_von_prefix=0)
    print("Kommentar-Seite:", link)
    heute = dt.date.today().isoformat(); zd = REPO / "content" / "kommentare"; zd.mkdir(parents=True, exist_ok=True)
    zaehl = {"datum": heute, "offen": len(rows), "nach_absicht": {}, "nach_stimmung": {}, "nach_post": {},
             "fragen_themen": [a.get("thema_anonym") for a in aus if a.get("absicht") in ("frage", "einwand") and a.get("thema_anonym")]}
    for x in rows:
        zaehl["nach_absicht"][x["absicht"]] = zaehl["nach_absicht"].get(x["absicht"], 0) + 1
        zaehl["nach_stimmung"][x["stimmung"]] = zaehl["nach_stimmung"].get(x["stimmung"], 0) + 1
        e = zaehl["nach_post"].setdefault(x["post_id"], {"kanal": x["kanal"], "fragen": 0, "kaufsignale": 0, "kommentare": 0})
        e["kommentare"] += 1; e["fragen"] += x["absicht"] == "frage"; e["kaufsignale"] += x["absicht"] == "kaufsignal"
    (zd / f"{heute}.json").write_text(json.dumps(zaehl, ensure_ascii=False, indent=1), encoding="utf-8")
    dringend = [x for x in rows if x["dringend"]]
    hook = os.environ.get("MAKE_NOTIFY_URL")
    if dringend and hook:
        body = {"betreff": f"flowkraft: {len(dringend)} Kommentar{'e' if len(dringend) != 1 else ''} warten auf dich" + (f" ({n_kauf} Kaufsignal)" if n_kauf else ""),
                "link": link, "hooks": "<br>".join(f"{KAN[x['kanal']]} · {H.escape(x['absicht'])}: {H.escape(x['text'][:90])}" for x in dringend[:8]),
                "offene_einwaende": "Antwortvorschläge stehen auf der Seite.", "kw": 0,
                "einleitung": "Neue Kommentare warten auf dich:", "zwischentitel": "Diese brauchen eine Antwort:",
                "schluss": "Nichts wird automatisch beantwortet. Antworten schickst nur du ab."}
        req = urllib.request.Request(hook, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"}, method="POST")
        with urllib.request.urlopen(req, timeout=60, context=CTX) as r: print("Mail:", r.status)
    return 0


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "abrufen": sys.exit(abrufen(int(sys.argv[2]) if len(sys.argv) > 2 else 30))
    elif len(sys.argv) >= 2 and sys.argv[1] == "seite": sys.exit(seite("--lokal" in sys.argv))
    else: sys.exit(__doc__)
