"""Gemeinsame Helfer für den Wochenablauf: Pfade, Zernio-API, Texte aus texte.md."""
import json, mimetypes, os, re, ssl, sys, time, urllib.error, urllib.parse, urllib.request, uuid
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SKILL = REPO / "skill" / "flowkraft-motion-skill" / "engine"
PY = os.environ.get("FK_PY") or str(Path.home() / ".flowkraft-motion" / "venv" / "bin" / "python")
# LinkedIn-Firmenseite „flowkraft“ (Daniel, 10.12.2026). Nur Posts mit art „linkedin_firma“ gehen dorthin;
# alle anderen LinkedIn-Posts bleiben auf dem privaten Profil (ohne organizationUrn).
LINKEDIN_FIRMA = "urn:li:organization:145478221"
API = "https://api.zernio.com/v2"   # Zernio API v2 (seit 10.12.2026; v1 lief unter zernio.com/api/v1)
CTX = ssl.create_default_context(cafile="/etc/ssl/cert.pem" if Path("/etc/ssl/cert.pem").exists() else None)


def week(path):
    w = Path(path).resolve(); plan = json.loads((w / "plan.json").read_text())
    out = REPO / "out" / w.name; out.mkdir(parents=True, exist_ok=True)
    return w, plan, out


def key():
    k = os.environ.get("ZERNIO_API_KEY")
    if not k:
        env = Path.home() / ".flowkraft-motion" / "zernio.env"
        if env.exists():
            for line in env.read_text().splitlines():
                if line.startswith("ZERNIO_API_KEY="): k = line.split("=", 1)[1].strip().strip('"')
    if not k: sys.exit("ZERNIO_API_KEY fehlt (Umgebungsvariable).")
    return k


def call(method, path, body=None, idem=False):
    """Ein Zernio-v2-Aufruf. Antwort: (HTTP-Status, JSON). idem=True schickt einen Idempotency-Key
    (Pflicht beim Anlegen von Posts und Uploads; dieselbe Taste bei Wiederholungen verhindert Doppelte).
    Wiederholt bis zu 3-mal, wenn Zernio „retryable“ meldet oder 429 schickt (wartet Retry-After)."""
    h = {"Authorization": f"Bearer {key()}"}
    if body is not None: h["Content-Type"] = "application/json"
    if idem: h["Idempotency-Key"] = str(uuid.uuid4())
    for versuch in range(4):
        req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None, headers=h)
        try:
            with urllib.request.urlopen(req, timeout=120, context=CTX) as r: return r.status, json.loads(r.read() or b"{}")
        except urllib.error.HTTPError as e:
            try: d = json.loads(e.read() or b"{}")
            except ValueError: d = {}
            err = d.get("error") or {}
            if versuch < 3 and (e.code == 429 or err.get("retryable") or (e.code == 409 and err.get("code") == "idempotency_conflict")):
                time.sleep(min(int(e.headers.get("Retry-After") or 2 ** (versuch + 1)), 60)); continue
            return e.code, d


def fehler(r):
    """Kurztext eines v2-Fehlers für die Ausgabe."""
    e = (r or {}).get("error") or {}
    return f"{e.get('code', '')}: {e.get('message', '')}".strip(": ") or str(r)[:200]


def alle(path):
    """Alle Seiten einer v2-Liste (cursor/limit) als eine Liste von data-Einträgen."""
    out, cursor = [], None
    while True:
        sep = "&" if "?" in path else "?"
        st, r = call("GET", path + (f"{sep}cursor={urllib.parse.quote(cursor)}" if cursor else ""))
        if st != 200: sys.exit(f"Zernio {path}: HTTP {st} {fehler(r)}")
        out += r.get("data", []); pg = r.get("pagination") or {}
        cursor = pg.get("nextCursor")
        if not pg.get("hasMore") or not cursor: return out


def upload(path, ctype=None):
    """Lädt eine Datei zu Zernio (v2: Upload anlegen, Datei hochladen, bestätigen) und gibt die öffentliche URL zurück."""
    path = Path(path); ctype = ctype or mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    st, up = call("POST", "/media/uploads", {"filename": path.name, "contentType": ctype, "size": path.stat().st_size}, idem=True)
    if st != 201: sys.exit(f"Upload-Anfrage fehlgeschlagen ({st}): {fehler(up)}")
    put = urllib.request.Request(up["uploadUrl"], method="PUT", data=path.read_bytes(), headers={"Content-Type": ctype})
    with urllib.request.urlopen(put, timeout=600, context=CTX) as r:
        if r.status not in (200, 201): sys.exit(f"Upload fehlgeschlagen: {path.name}")
    st, ok = call("POST", f"/media/uploads/{up['id']}/complete")
    if st != 200: sys.exit(f"Upload nicht bestätigt ({st}): {fehler(ok)}")
    return ok.get("url") or up["url"]


def text(w, day, block):
    t = (w / "texte.md").read_text(); i = t.find(f"## {day}")
    if i < 0: sys.exit(f"Abschnitt '## {day}' fehlt in texte.md")
    sec = t[i:]; sec = sec[:sec.index("\n---")] if "\n---" in sec else sec
    m = re.search(rf"\*\*{re.escape(block)}[^\n]*\n\n(.*?)(?=\n\*\*|\Z)", sec, re.S)
    return m.group(1).strip() if m else ""


def accounts():
    """Verbundene Konten: {plattform: konto-id}. Getrennte Konten zählen nicht (dort entsteht kein Entwurf)."""
    return {a["platform"]: a["id"] for a in alle("/accounts?limit=100") if a.get("status") == "connected"}


def hook(w, day):
    """Bessere Hook-Variante aus texte.md (Zeile mit „(besser)“, sonst die erste Variante)."""
    t = (w / "texte.md").read_text(); i = t.find(f"## {day}")
    if i < 0: return ""
    sec = t[i:]; sec = sec[:sec.index("\n---")] if "\n---" in sec else sec
    m = re.search(r"\*\*(?:Hook|Text im Bild)[^\n]*\n(.*?)(?=\n\n|\n\*\*|\Z)", sec, re.S)
    if not m: return ""
    lines = [l.strip("- ").strip() for l in m.group(1).splitlines() if l.strip()]
    best = next((l for l in lines if "besser" in l), lines[0] if lines else "")
    return re.sub(r"^[A-Z]\s*(\([^)]*\))?\s*:\s*", "", best).strip()


FARBE = {"gruen": ("#2e9e6a", "bereit"), "gelb": ("#d9a21b", "Hinweis"), "rot": ("#d0453a", "blockiert")}
FORMAT = {"reel": "Reel", "karussell": "Karussell", "post": "Standbild"}


def ampel(w, plan):
    """Kurze Übersicht pro Post: Tag, Format, Hook, Ampel, Grund. Quelle: content/KWnn/ampel.json vom Prüfer.
    Fehlt die Datei, gibt es die Liste ohne Ampel."""
    f = w / "ampel.json"; a = {x["tag"]: x for x in json.loads(f.read_text())} if f.exists() else {}
    rows = []
    for p in plan["posts"]:
        x = a.get(p["tag"], {})
        rows.append({"tag": p["tag"], "format": FORMAT.get(p["format"], p["format"]), "thema": x.get("thema", ""),
                     "hook": x.get("hook") or hook(w, p["texte"]), "ampel": x.get("ampel", ""), "grund": x.get("grund", ""),
                     "linkedin": bool(p.get("linkedin")), "linkedin_firma": bool(p.get("linkedin_firma"))})
    return rows


def md_html(md):
    """Prüfbericht lesbar machen: Überschriften, Listen, Tabellen, fett; ohne Code-Zeichen wie `…`."""
    import html as H
    def inline(t):
        t = H.escape(t.replace("`", ""))
        return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    out, rows, lst = [], [], False
    def flush():
        nonlocal rows
        if rows:
            body = [r for r in rows if not re.fullmatch(r"\|?\s*:?-{2,}.*", r)]
            cells = [[c.strip() for c in r.strip().strip("|").split("|")] for r in body]
            head, rest = cells[0], cells[1:]
            out.append('<div class="tw"><table><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr>" +
                       "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rest) + "</table></div>")
            rows = []
    for line in md.splitlines():
        s = line.strip()
        if s.startswith("|"): rows.append(s); continue
        flush()
        if lst and not re.match(r"^([-*]|\d+\.)\s", s): out.append("</ul>"); lst = False
        if not s: continue
        m = re.match(r"^(#{1,4})\s+(.*)", s)
        if m: out.append(f"<h{len(m.group(1)) + 2}>{inline(m.group(2))}</h{len(m.group(1)) + 2}>"); continue
        m = re.match(r"^([-*]|\d+\.)\s+(.*)", s)
        if m:
            if not lst: out.append("<ul>"); lst = True
            out.append(f"<li>{inline(m.group(2))}</li>"); continue
        out.append(f"<p>{inline(s)}</p>")
    flush()
    if lst: out.append("</ul>")
    return "".join(out)


def probleme_html(w, plan):
    """„Was nicht passt“: alle gelben und roten Posts mit Grund und den Punkten des Prüfers (ampel.json: punkte)."""
    import html as H
    f = w / "ampel.json"
    if not f.exists(): return ""
    a = {x["tag"]: x for x in json.loads(f.read_text())}; items = []
    for p in plan["posts"]:
        x = a.get(p["tag"])
        if not x or x.get("ampel") not in ("gelb", "rot"): continue
        c, lab = FARBE[x["ampel"]]
        pk = "".join(f"<li>{H.escape(str(q.get('was', q) if isinstance(q, dict) else q).replace('`', ''))}"
                     f"{'<br><span class=sub>Vorschlag: ' + H.escape(q['vorschlag'].replace('`', '')) + '</span>' if isinstance(q, dict) and q.get('vorschlag') else ''}</li>"
                     for q in x.get("punkte", []))
        items.append(f'<div class="prob" style="border-left:4px solid {c}"><b>{p["tag"]} · {FORMAT.get(p["format"], p["format"])}</b> '
                     f'<span style="color:{c};font-weight:700">{lab}</span><p>{H.escape(x.get("grund", ""))}</p>{"<ul>" + pk + "</ul>" if pk else ""}'
                     + (f'<p style="color:#2e9e6a">Schon korrigiert: {H.escape(" ".join(x["erledigt"]))}</p>' if x.get("erledigt") else '') + '</div>')
    return "".join(items) or '<p>Alles grün, nichts offen.</p>'


def ampel_html(rows):
    """Tabelle für Mail und Freigabeseite: eine Zeile pro Tag, farbiger Punkt, ein kurzer Grund."""
    import html as H
    n = {k: sum(r["ampel"] == k for r in rows) for k in FARBE}
    kopf = " · ".join(f'<span style="color:{FARBE[k][0]};font-weight:700">{n[k]} {FARBE[k][1]}</span>' for k in FARBE if n[k]) if any(n.values()) else ""
    tr = []
    for r in rows:
        c, lab = FARBE.get(r["ampel"], ("#9aa7b4", "–"))
        dot = f'<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:{c}"></span>'
        sub = H.escape(r["grund"]) if r["grund"] else ""
        tr.append(f'<tr><td style="padding:8px 10px;vertical-align:top">{dot}</td>'
                  f'<td style="padding:8px 10px;vertical-align:top;white-space:nowrap"><b>{r["tag"]}</b><br><span style="color:#6b7c8c">{r["format"]}{" + LinkedIn privat" if r["linkedin"] else ""}{" + LinkedIn Firma" if r.get("linkedin_firma") else ""}</span></td>'
                  f'<td style="padding:8px 10px;vertical-align:top"><b>{H.escape(r["hook"] or r["thema"])}</b>'
                  f'{"<br><span style=color:#6b7c8c>" + sub + "</span>" if sub else ""}</td></tr>')
    return (f'<p style="margin:0 0 8px">{kopf}</p>' if kopf else "") + \
        '<table style="border-collapse:collapse;font:15px/1.4 -apple-system,Segoe UI,sans-serif">' + "".join(tr) + "</table>"


KANAL = {"instagram": "Instagram", "facebook": "Facebook", "linkedin": "LinkedIn privat", "linkedin_firma": "LinkedIn Firma"}


def letzte_zahlen(w):
    """Neueste Wochen-Kennzahlen (content/analysen/KWnn-zahlen.json), sonst None."""
    d = REPO / "content" / "analysen"
    # nach Enddatum sortieren (Datei-Zeiten sind nach git checkout alle gleich, KW-Nummern springen zum Jahreswechsel)
    zs = [json.loads(f.read_text()) for f in d.glob("KW*-zahlen.json")] if d.exists() else []
    return max(zs, key=lambda z: z.get("bis", "")) if zs else None


def zahlen_html(z, voll=False):
    """„Letzte Woche“: Kennzahlen-Kacheln, bester/schwächster Post, Lernpunkt; voll=True zusätzlich Tabelle pro Post."""
    import html as H
    if not z: return '<p style="color:#6b7c8c">Noch keine Auswertung vorhanden.</p>'
    f = lambda n: f"{n:,}".replace(",", ".") if isinstance(n, int) else ("–" if n is None else str(n))
    kach = [("Reichweite", f(z["summe"]["reichweite"] or z["summe"]["impressionen"]), ""), ("Interaktionen", f(z["summe"]["interaktionen"]), ""),
            ("Speichern + Teilen", f(z["summe"]["speichern_teilen"]), ""), ("Posts mit Zahlen", f(z["posts"]), "")]
    for a in z.get("follower", []):
        zw = a.get("zuwachs") or 0
        kach.append((f"Follower {KANAL.get(a['kanal'], a['kanal'])}", f(a.get("aktuell")), f"{'+' if zw >= 0 else ''}{zw} diese Woche"))
    box = "".join(f'<div style="display:inline-block;vertical-align:top;min-width:110px;margin:0 14px 10px 0"><div style="font-size:22px;font-weight:700">{v}</div>'
                  f'<div style="color:#6b7c8c;font-size:13px">{k}{"<br>" + e if e else ""}</div></div>' for k, v, e in kach)
    dat = lambda d: f"{d[8:10]}.{d[5:7]}.{d[:4]}" if d and len(d) >= 10 else d
    out = [f'<p style="margin:0 0 6px;color:#6b7c8c">{dat(z["von"])} bis {dat(z["bis"])}</p><div>{box}</div>']
    if z.get("zu_wenig_daten"):
        out.append('<p style="color:#6b7c8c">Noch zu wenig Daten für einen Vergleich. Die Zahlen werden ab mehreren echten Posts aussagekräftig.</p>')
    else:
        for lab, c, p in (("Am besten", "#2e9e6a", z.get("top")), ("Am schwächsten", "#d0453a", z.get("flop"))):
            if p: out.append(f'<p style="margin:6px 0"><span style="color:{c};font-weight:700">{lab}:</span> {H.escape(p["text"])} '
                             f'<span style="color:#6b7c8c">({KANAL.get(p["kanal"], p["kanal"])}, {f(p["reichweite"] or p["impressionen"])} erreicht, {p["interaktionen"]} Interaktionen)</span></p>')
    if z.get("lernpunkt"): out.append(f'<p style="margin:8px 0"><b>Was wir ändern:</b> {H.escape(z["lernpunkt"])}</p>')
    if voll and z.get("zeilen"):
        mx = max((r["interaktionen"] for r in z["zeilen"]), default=0)
        tr = "".join(f'<tr><td>{r["datum"][8:10]}.{r["datum"][5:7]}.</td><td>{KANAL.get(r["kanal"], r["kanal"])}</td><td>{H.escape(r["text"])}</td>'
                     f'<td style="text-align:right">{f(r["reichweite"] or r["impressionen"])}</td><td style="text-align:right">{f(r["aufrufe"])}</td>'
                     f'<td style="text-align:right;{"color:#2e9e6a;font-weight:700" if mx and r["interaktionen"] == mx else ""}">{r["interaktionen"]}</td>'
                     f'<td style="text-align:right">{"–" if r["rate"] is None else str(r["rate"]).replace(".", ",") + " %"}</td></tr>' for r in z["zeilen"])
        out.append('<div class="tw"><table class="zt"><tr><th>Tag</th><th>Kanal</th><th>Post</th><th>Reichweite</th><th>Aufrufe</th><th>Interaktionen</th><th>Rate</th></tr>' + tr + '</table></div>')
    if voll and z.get("ohne_zahlen"):
        out.append(f'<p style="color:#6b7c8c;font-size:14px">{len(z["ohne_zahlen"])} Posts ohne Zahlen (z. B. Kanal nicht verbunden oder noch nicht synchronisiert).</p>')
    return "".join(out)


PERSONA_FARBE = {"freigeben": ("#2e9e6a", "Text freigegeben"), "überarbeiten": ("#d9a21b", "noch in Überarbeitung"),
                 "nicht freigegeben": ("#d0453a", "nicht freigegeben, nicht produziert"), "verwerfen": ("#d0453a", "verwerfen")}
PERSONA_ART = {"instagram_post": "Post", "linkedin": "LinkedIn privat", "linkedin_firma": "LinkedIn Firma", "story": "Story"}


def persona_html(w):
    """„Was die Kunden sagen“: Urteil der Personas pro Post (content/KWnn/persona-check.json), letzte Runde."""
    import html as H
    f = w / "persona-check.json"
    if not f.exists(): return '<p class="sub">Diese Woche ohne Persona-Check.</p>'
    d = json.loads(f.read_text(encoding="utf-8")); items = []
    for x in d["posts"]:
        c, lab = PERSONA_FARBE.get(x["urteil"], ("#9aa7b4", x["urteil"]))
        r = x["runden"][-1]
        zeilen = "".join(
            f'<li><b>{H.escape(p["persona"])}</b> <span class="sub">(Handlung {p.get("handlung")}/10)</span>: „{H.escape(p.get("erste_reaktion") or "")}“'
            + (f'<br><span class="sub">Bedenken: {H.escape(p["hauptbedenken"])}</span>' if x["urteil"] != "freigeben" and p.get("hauptbedenken") else "")
            + "</li>" for p in r["reaktionen"])
        info = f'Ø Handlung {str(x["schnitt_handlung"]).replace(".", ",")}' \
            + (f' · {x["ueberarbeitungen"]}× überarbeitet' if x.get("ueberarbeitungen") else "") \
            + (f' · {x["grund"]}' if x.get("grund") else "")
        aend = "".join(f'<li><b>{H.escape(str(a.get("persona", "")))}</b>: {H.escape(a.get("einwand", ""))} → {H.escape(a.get("aenderung", ""))}</li>'
                       for a in x.get("aenderungen") or [])
        if aend: zeilen += f'<li style="list-style:none;margin-top:6px"><b>Geändert wegen der Kunden:</b><ul>{aend}</ul></li>'
        items.append(f'<div class="prob" style="border-left:4px solid {c}"><b>{x["tag"]} · {PERSONA_ART.get(x["art"], x["art"])}</b> '
                     f'<span style="color:{c};font-weight:700">{lab}</span> <span class="sub">{info}</span><ul>{zeilen}</ul></div>')
    ideen = "".join(f"<li>{H.escape(i)}</li>" for i in d.get("content_ideen", []))
    return "".join(items) + (f'<p style="margin:12px 0 4px"><b>Einwände als Post-Ideen</b></p><ul>{ideen}</ul>' if ideen else "") + \
        '<p class="sub" style="font-size:13px">Simulierte Zielkunden, kein Ersatz für echte Zahlen.</p>'


def tag_feedback_html(w, plan, tag):
    """Feedback eines Tages direkt beim Post: Ampel mit Grund, Punkte des Prüfers, Kunden-Urteil pro Art
    (Post, Story, LinkedIn) mit Noten je Persona, Änderungen wegen der Kunden; Zitate aufklappbar."""
    import html as H
    e = lambda s: H.escape(str(s or "").replace("`", ""))
    f = w / "ampel.json"; a = {x["tag"]: x for x in json.loads(f.read_text())} if f.exists() else {}
    x = a.get(tag, {}); out = []
    if x:
        c, lab = FARBE.get(x.get("ampel"), ("#9aa7b4", "–"))
        out.append(f'<p class="fb-amp"><span class="dot" style="background:{c}"></span><b style="color:{c}">{lab}</b>'
                   f'{" · " + e(x.get("grund")) if x.get("grund") else ""}</p>')
        pk = "".join(f'<li>{e(q.get("was", "") if isinstance(q, dict) else q)}'
                     f'{"<br><span class=sub>Vorschlag: " + e(q["vorschlag"]) + "</span>" if isinstance(q, dict) and q.get("vorschlag") else ""}</li>'
                     for q in x.get("punkte", []))
        if pk: out.append(f'<p class="fb-h">Was nicht passt</p><ul class="fb-l">{pk}</ul>')
        ek = "".join(f'<li>{e(s)}</li>' for s in x.get("erledigt", []))   # 28.12.2026: umgesetzte Prüfer-Vorschläge, das Bild zeigt schon die neue Fassung
        if ek: out.append(f'<p class="fb-h" style="color:#2e9e6a">Schon korrigiert</p><ul class="fb-l">{ek}</ul>')
    f = w / "persona-check.json"
    posts = [p for p in json.loads(f.read_text(encoding="utf-8"))["posts"] if p["tag"] == tag] if f.exists() else []
    if posts: out.append('<p class="fb-h">Was die Kunden sagen</p>')
    for p in posts:
        c, lab = PERSONA_FARBE.get(p["urteil"], ("#9aa7b4", p["urteil"]))
        r = p["runden"][-1]["reaktionen"]
        noten = " · ".join(f'{e(q["persona"].split("-")[-1])} <b>{q.get("handlung")}</b>' for q in r)
        info = (f' · {p["ueberarbeitungen"]}× überarbeitet' if p.get("ueberarbeitungen") else "") + (f' · {e(p["grund"])}' if p.get("grund") and not p["grund"].startswith("Kunden Ø") else "")
        zit = "".join(f'<li><b>{e(q["persona"])}</b> ({q.get("handlung")}/10): „{e(q.get("erste_reaktion"))}“'
                      f'{"<br><span class=sub>Bedenken: " + e(q["hauptbedenken"]) + "</span>" if q.get("hauptbedenken") else ""}</li>' for q in r)
        aend = "".join(f'<li><b>{e(q.get("persona"))}</b>: {e(q.get("einwand"))} → {e(q.get("aenderung"))}</li>' for q in p.get("aenderungen") or [])
        out.append(f'<div class="fb-p" style="border-left:4px solid {c}"><b>{PERSONA_ART.get(p["art"], p["art"])}</b> '
                   f'Ø {str(p["schnitt_handlung"]).replace(".", ",")} <span style="color:{c};font-weight:700">{lab}</span>'
                   f'<span class="sub">{info}</span><br><span class="sub">{noten}</span>'
                   + (f'<p class="fb-h2">Geändert wegen der Kunden</p><ul class="fb-l">{aend}</ul>' if aend else "")
                   + f'<details><summary>Was jede Person sagt</summary><ul class="fb-l">{zit}</ul></details></div>')
    return "".join(out) or '<p class="sub">Keine Prüfung für diesen Tag.</p>'


def persona_ideen_html(w):
    import html as H
    f = w / "persona-check.json"
    ideen = json.loads(f.read_text(encoding="utf-8")).get("content_ideen", []) if f.exists() else []
    return "<ul>" + "".join(f"<li>{H.escape(i)}</li>" for i in ideen) + "</ul>" if ideen else '<p class="sub">Keine.</p>'


def netlify_seite(prefix, html, behalten_von_prefix=1, ext_files=None, auch_entfernen=(), slug=None):
    """Lädt eine Seite nach /<prefix>-<zufall>/ zu Netlify und BEHÄLT die anderen Seiten der Site (Digest-Deploy).
    Von älteren Seiten mit demselben Prefix bleiben nur die letzten `behalten_von_prefix` (Kommentare: 0 = nur die neue).
    Gibt die volle Adresse zurück. Braucht NETLIFY_TOKEN, NETLIFY_SITE_ID."""
    import hashlib, secrets
    tok, site = os.environ.get("NETLIFY_TOKEN"), os.environ.get("NETLIFY_SITE_ID")
    if not (tok and site): sys.exit("NETLIFY_TOKEN oder NETLIFY_SITE_ID fehlt.")
    def api(method, path, body=None, ctype="application/json"):
        data = json.dumps(body).encode() if ctype == "application/json" and body is not None else body
        req = urllib.request.Request("https://api.netlify.com/api/v1" + path, data=data, method=method,
                                     headers={"Authorization": f"Bearer {tok}", "Content-Type": ctype})
        with urllib.request.urlopen(req, timeout=120, context=CTX) as r: t = r.read()
        return json.loads(t) if t else {}
    vorhanden = {f["path"]: f["sha"] for f in api("GET", f"/sites/{site}/files")}
    # ältere Seiten mit demselben Prefix ausdünnen (neueste zuerst nach Pfadname nicht bestimmbar → Reihenfolge der API)
    gleiche = [p for p in vorhanden if p.startswith(f"/{prefix}-") and p.endswith("/index.html")]
    for p in gleiche[:max(0, len(gleiche) - behalten_von_prefix)]: vorhanden.pop(p)
    # weitere Seiten entfernen, z. B. alle alten Freigabeseiten (kw…), damit dort keine Knöpfe mehr funktionieren
    for p in [p for p in vorhanden if any(p.startswith(f"/{x}") for x in auch_entfernen)]: vorhanden.pop(p)
    slug = slug if slug and slug.startswith(f"{prefix}-") else f"{prefix}-{secrets.token_urlsafe(9)}"   # slug: gleicher Link (freigabe.py --gleicher-link)
    neu = ({f"/{slug}/index.html": html.encode()} if html is not None else {}) | {
           "/robots.txt": b"User-agent: *\nDisallow: /\n",
           "/index.html": b"<!doctype html><meta name=robots content=noindex><title>flowkraft</title>",
           "/_headers": b"/*\n  X-Robots-Tag: noindex\n  Referrer-Policy: no-referrer\n"}
    neu.update(ext_files or {})
    dateien = dict(vorhanden); dateien.update({p: hashlib.sha1(b).hexdigest() for p, b in neu.items()})
    d = api("POST", f"/sites/{site}/deploys", {"files": dateien})
    noetig = set(d.get("required", []))
    for p, b in neu.items():
        if hashlib.sha1(b).hexdigest() in noetig:
            api("PUT", f"/deploys/{d['id']}/files{urllib.parse.quote(p)}", b, "application/octet-stream")
    # alte Deploys (älter als 90 Tage) löschen: Netlify hebt sonst jede frühere Fassung auf, auch Kommentar-Seiten mit Namen
    import datetime as _dt
    grenze = (_dt.datetime.now(_dt.timezone.utc) - _dt.timedelta(days=90)).isoformat()
    try:
        for dep in api("GET", f"/sites/{site}/deploys?per_page=100"):
            if dep.get("id") != d.get("id") and (dep.get("created_at") or "9") < grenze and dep.get("state") != "processing":
                try: api("DELETE", f"/deploys/{dep['id']}")
                except Exception: pass
    except Exception as e:
        print("Hinweis: alte Netlify-Deploys nicht aufgeräumt:", type(e).__name__)
    base = d.get("ssl_url") or d.get("url") or ""
    return f"{base.rstrip('/')}/{slug}/" if html is not None else ""


def lernschleife_html():
    """Kachel „Persona-Trefferquote“ (Agenten-Ausbau Punkt 2): neueste content/analysen/lernschleife-JJJJ-MM.json
    plus Änderungsvorschläge (persona-vorschlaege-JJJJ-MM.json). Übernommen wird nur auf Daniels Ja."""
    import html as H
    d = REPO / "content" / "analysen"
    fs = sorted(d.glob("lernschleife-*.json")) if d.exists() else []
    if not fs: return '<p style="color:#6b7c8c">Die erste Auswertung kommt am ersten Samstag im Monat.</p>'
    z = json.loads(fs[-1].read_text(encoding="utf-8")); rho = z.get("spearman")
    farbe = {"gruen": "#2e9e6a", "gelb": "#d9a21b", "rot": "#d0453a"}.get(z.get("ampel"), "#9aa7b4")
    out = [f'<p><span style="font-size:22px;font-weight:700;color:{farbe}">{"–" if rho is None else str(rho).replace(".", ",")}</span> '
           f'<span style="color:#6b7c8c">Treffer der Personas im {z["monat"]} ({z["posts_ausgewertet"]} Posts). Ab 0,5 grün, 0,2–0,5 gelb, darunter rot.</span></p>']
    if z.get("hinweis"): out.append(f'<p style="color:#6b7c8c">{H.escape(z["hinweis"])}</p>')
    vl = [f"{m}: {'–' if v is None else str(v).replace('.', ',')}" for m, v in (z.get("verlauf") or {}).items()]
    if len(vl) > 1: out.append(f'<p style="color:#6b7c8c">Verlauf: {" · ".join(vl)}</p>')
    vf = d / f'persona-vorschlaege-{z["monat"]}.json'
    if vf.exists():
        vs = json.loads(vf.read_text(encoding="utf-8"))
        out.append("<p><b>Vorschläge, die Personas anzupassen</b> (übernommen wird nichts ohne dein Ja, sag in einer Sitzung z. B. „Vorschlag 1 und 3 übernehmen“):</p><ol>" +
                   "".join(f'<li value="{v["nr"]}"><b>{H.escape(v["persona"])}</b>, {H.escape(v["feld"])}: {H.escape(str(v.get("neu", "")))}'
                           f'<br><span style="color:#6b7c8c">{H.escape(v.get("begruendung", ""))}</span></li>' for v in vs) + "</ol>")
    return "".join(out)
