#!/usr/bin/env python3
"""Lädt die gerenderte Woche zu Zernio hoch und legt jeden Post als ENTWURF an (nichts wird eingeplant).

  python3 tools/woche/drafts.py content/KW48
  python3 tools/woche/drafts.py content/KW48 --behalten   nach einer Überarbeitung: schon eingeplante Posts (Daniel hat sie
      freigegeben) bleiben unverändert stehen, nur die übrigen werden neu angelegt. Die alten Entwürfe löscht man vorher selbst.

Schreibt out/KWnn/drafts.json: pro Eintrag Tag, Kanal, geplante Zeit, Zernio-ID, Medien-URLs, Text.
Eingeplant wird erst über die Freigabeseite (Make-Webhook setzt isDraft=false + scheduledFor).
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import LINKEDIN_FIRMA, accounts, call, fehler, text, upload, week

w, plan, out = week(sys.argv[1])
man = json.loads((out / "manifest.json").read_text()); acc = accounts(); res = []
URL = {}
# --behalten (21.12.2026): eingeplante Posts aus dem letzten drafts.json nicht doppelt anlegen
KEEP = {}
if "--behalten" in sys.argv and (out / "drafts.json").exists():
    for x in json.loads((out / "drafts.json").read_text()):
        if not x.get("id"): continue
        st, r = call("GET", f"/posts/{x['id']}")
        if st == 200 and (r.get("post", r)).get("status") == "scheduled":
            KEEP[(x["tag"], x["kanal"], x.get("typ", ""))] = {**x, "eingeplant": True}
    print(len(KEEP), "schon eingeplante Posts bleiben stehen")
# --alte-behalten Mi Sa (28.12.2026): bei einer Nachproduktion einzelner Tage bleiben die Entwürfe der genannten Tage
# aus dem letzten drafts.json unverändert (nicht neu hochgeladen, nicht doppelt angelegt), solange sie in Zernio noch existieren
if "--alte-behalten" in sys.argv and (out / "drafts.json").exists():
    i = sys.argv.index("--alte-behalten"); tage = [x for x in sys.argv[i + 1:] if not x.startswith("--")]
    for x in json.loads((out / "drafts.json").read_text()):
        if x.get("tag") not in tage or not x.get("id"): continue
        st, r = call("GET", f"/posts/{x['id']}")
        if st == 200 and (r.get("post", r)).get("status") in ("draft", "scheduled"):
            KEEP[(x["tag"], x["kanal"], x.get("typ", ""))] = x
    print(len(KEEP), "Entwürfe der Tage", " ".join(tage), "bleiben stehen")
def up(p):
    if p not in URL: URL[p] = upload(p); print("  hochgeladen", Path(p).name)
    return URL[p]
TYPE = lambda p: "video" if p.endswith(".mp4") else "image"


def firma_erreichbar():
    """Darf die LinkedIn-Verbindung auf die Firmenseite posten? (v2: Ziele des Kontos)"""
    if "linkedin" not in acc: return False
    st, r = call("GET", f"/accounts/{acc['linkedin']}/destinations")
    return st == 200 and any(z.get("kind") == "organization" and z.get("urn") == LINKEDIN_FIRMA for z in r.get("data", []))


def draft(tag, kanal, when, content, media, extra=None, typ=''):
    # kanal "linkedin" = privates Profil, "linkedin_firma" = Firmenseite flowkraft: gleiche Zernio-Verbindung, anderes Ziel
    api_kanal = "linkedin" if kanal == "linkedin_firma" else kanal
    org = ((extra or {}).get("platformOptions") or {}).get("organizationUrn")
    if kanal == "linkedin_firma" and org != LINKEDIN_FIRMA:
        print(f"  {tag} LinkedIn Firma: Ziel ist nicht die Firmenseite ({org}), kein Entwurf"); return
    if kanal == "linkedin" and org:
        print(f"  {tag} LinkedIn privat: würde auf {org} gehen statt aufs private Profil, kein Entwurf"); return
    if (tag, kanal, typ) in KEEP:
        res.append(KEEP[(tag, kanal, typ)]); print(f"{tag} {kanal} {typ}: schon eingeplant, bleibt"); return
    kanal, kanal_name = api_kanal, kanal
    if kanal not in acc:
        # Instagram ist (bis zum Firmen-Bankkonto) nicht verbunden: Medien trotzdem hochladen und als Vorschau auf die Freigabeseite
        if kanal == "instagram":
            res.append({"tag": tag, "kanal": kanal, "typ": typ, "zeit": when, "id": "", "vorschau": True, "text": content, "medien": [x["url"] for x in media]})
            print(f"{tag} instagram: nicht verbunden, nur Vorschau")
        else: print(f"  {kanal} nicht verbunden, übersprungen")
        return
    plat = {"platform": kanal, "accountId": acc[kanal], **(extra or {})}
    body = {"isDraft": True, "mediaItems": media, "platforms": [plat]}
    if content: body["content"] = content   # Storys ohne Text: v2 will das Feld dann gar nicht
    st, r = call("POST", "/posts", body, idem=True); pid = r.get("id") if st in (200, 201) else None
    print(f"{tag} {kanal_name}: HTTP {st} {'Entwurf' if pid else fehler(r)}")
    if pid: res.append({"tag": tag, "kanal": kanal_name, "typ": typ, "zeit": when, "id": pid, "text": content, "medien": [x["url"] for x in media]})


for p in plan["posts"]:
    m = man.get(p["tag"])
    if not m or m.get("nicht_produziert"):
        print(f"{p['tag']}: nicht produziert ({(m or {}).get('nicht_produziert', 'fehlt im Manifest')}), kein Entwurf"); continue
    m = man[p["tag"]]; when = f"{p['datum']}T{p['zeit']}:00"; cap = text(w, p["texte"], "Caption Instagram")  # passt auch auf den alten Block „Caption Instagram und Facebook“
    cap_fb = text(w, p["texte"], "Caption Facebook") or cap  # eigene Facebook-Caption (Link zum KI-ROI-Check), sonst dieselbe
    ig = [{"type": TYPE(x), "url": up(x)} for x in m["instagram"]]
    fb = [{"type": TYPE(x), "url": up(x)} for x in m["facebook"]]
    ig_extra = {}
    if m.get("cover"):
        cu = up(m["cover"]); ig_extra = {"platformOptions": {"thumbnailUrl": cu}}; fb[0]["thumbnail"] = cu
    T_IG = {"reel": "Reel", "karussell": "Karussell", "post": "Standbild-Post"}[p["format"]]
    T_FB = {"reel": "Reel", "karussell": "Bildergalerie", "post": "Standbild-Post"}[p["format"]]
    draft(p["tag"], "instagram", when, cap, ig, ig_extra, T_IG)
    draft(p["tag"], "facebook", when, cap_fb, fb, None, T_FB)
    li = p.get("linkedin")
    if li and m.get("linkedin_text_ok") is False:
        print(f"{p['tag']} linkedin: Text nicht freigegeben ({m.get('linkedin_grund')}), kein Entwurf"); li = None
    if li and (man.get(li["quelle"]) or {}).get("nicht_produziert"):
        print(f"{p['tag']} linkedin: Quelle {li['quelle']} nicht produziert, kein Entwurf"); li = None
    if li:
        q = man[li["quelle"]]; src = q["linkedin_video"] if li["typ"] == "video" else q["linkedin_bild"]
        item = {"type": TYPE(src), "url": up(src)}
        if li["typ"] == "video" and q.get("cover"): item["thumbnail"] = up(q["cover"])
        draft(p["tag"], "linkedin", f"{li['datum']}T{li['zeit']}:00", text(w, li["texte"], "LinkedIn"), [item], None, "Video" if li["typ"] == "video" else "Standbild")

# LinkedIn-Firmenseite „flowkraft“ (Daniel, 10.12.2026): einmal pro Woche, eigener Text, Bilder aus dem Karussell der Woche
FIRMA_OK = None
for p in plan["posts"]:
    lf = p.get("linkedin_firma")
    if not lf: continue
    m = man.get(p["tag"]) or {}
    if m.get("linkedin_firma_text_ok") is False:
        print(f"{p['tag']} LinkedIn Firma: Text nicht freigegeben ({m.get('linkedin_firma_grund')}), kein Entwurf"); continue
    q = man.get(lf["quelle"]) or {}
    if not q or q.get("nicht_produziert"):
        print(f"{p['tag']} LinkedIn Firma: Quelle {lf['quelle']} nicht produziert, kein Entwurf"); continue
    if FIRMA_OK is None: FIRMA_OK = firma_erreichbar()
    if not FIRMA_OK:
        print(f"{p['tag']} LinkedIn Firma: Firmenseite über Zernio nicht erreichbar, kein Entwurf"); continue
    if q.get("format") == "karussell": quellen, typ = q["facebook"], "Bildergalerie"          # Karussell als Bilder (4:5)
    elif q.get("linkedin_bild"): quellen, typ = [q["linkedin_bild"]], "Standbild"
    else: quellen, typ = [q["linkedin_video"]], "Video"
    items = [{"type": TYPE(x), "url": up(x)} for x in quellen]
    if typ == "Video" and q.get("cover"): items[0]["thumbnail"] = up(q["cover"])
    ftext = text(w, lf["texte"], "Firmenseite LinkedIn")
    if not ftext:
        print(f"{p['tag']} LinkedIn Firma: Block „Firmenseite LinkedIn“ fehlt in texte.md, kein Entwurf"); continue
    draft(p["tag"], "linkedin_firma", f"{lf['datum']}T{lf['zeit']}:00", ftext, items,
          {"platformOptions": {"organizationUrn": LINKEDIN_FIRMA}}, typ)

# Storys: werden automatisch gepostet, ohne Sticker (Instagram und Facebook), gleiche Freigabe wie die Posts
for p in plan["posts"]:
    k = p.get("story"); st = man.get("storys") or {}
    pfad = st.get(str(k)) if isinstance(st, dict) else (st[k - 1] if k and k <= len(st) else None)   # alt: Liste
    if k and pfad:
        sv = {"type": "video", "url": up(pfad)}; when = f"{p['datum']}T{p['zeit']}:00"
        draft(p["tag"], "instagram", when, "", [sv], {"platformOptions": {"contentType": "story"}}, "Story")
        draft(p["tag"], "facebook", when, "", [sv], {"platformOptions": {"contentType": "story"}}, "Story")
# Drohnen-Reels (Daniel 21.12.2026): zusätzlich, ohne Zernio-Entwurf, als Vergleichskarte auf der Freigabeseite (content/KWnn/vergleich.json)
vf = w / "vergleich.json"; VG = json.loads(vf.read_text(encoding="utf-8")) if vf.exists() else {}
for p in plan["posts"]:
    fl = (man.get(p["tag"]) or {}).get("flug")
    if not fl: continue
    VG[p["tag"]] = [v for v in VG.get(p["tag"], []) if not v.get("drohne")] + [{"drohne": True, "titel": "Drohnen-Reel (zusätzlich)", "url": up(fl),
        "text": "Gleiche Texte wie das Slide-Reel, als Drohnenflug. Nur zum Ansehen, kein Entwurf in Zernio. Willst du lieber dieses posten, sag Bescheid."}]
for k, x in KEEP.items():   # behaltene Einträge von Tagen, die diesmal nicht produziert wurden
    if x not in res: res.append(x)
res.sort(key=lambda x: (x.get("zeit", ""), x.get("tag", "")))
if VG: vf.write_text(json.dumps(VG, indent=1, ensure_ascii=False))
(out / "drafts.json").write_text(json.dumps(res, indent=1, ensure_ascii=False))
(w / "drafts.json").write_text(json.dumps(res, indent=1, ensure_ascii=False))
print(len(res), "Entwürfe angelegt ->", out / "drafts.json")
