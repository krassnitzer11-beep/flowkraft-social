#!/usr/bin/env python3
"""Lädt die gerenderte Woche zu Zernio hoch und legt jeden Post als ENTWURF an (nichts wird eingeplant).

  python3 tools/woche/drafts.py content/KW48

Schreibt out/KWnn/drafts.json: pro Eintrag Tag, Kanal, geplante Zeit, Zernio-ID, Medien-URLs, Text.
Eingeplant wird erst über die Freigabeseite (Make-Webhook setzt isDraft=false + scheduledFor).
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import accounts, call, fehler, text, upload, week

w, plan, out = week(sys.argv[1])
man = json.loads((out / "manifest.json").read_text()); acc = accounts(); res = []
URL = {}
def up(p):
    if p not in URL: URL[p] = upload(p); print("  hochgeladen", Path(p).name)
    return URL[p]
TYPE = lambda p: "video" if p.endswith(".mp4") else "image"


def draft(tag, kanal, when, content, media, extra=None, typ=''):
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
    print(f"{tag} {kanal}: HTTP {st} {'Entwurf' if pid else fehler(r)}")
    if pid: res.append({"tag": tag, "kanal": kanal, "typ": typ, "zeit": when, "id": pid, "text": content, "medien": [x["url"] for x in media]})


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

# Storys: werden automatisch gepostet, ohne Sticker (Instagram und Facebook), gleiche Freigabe wie die Posts
for p in plan["posts"]:
    k = p.get("story"); st = man.get("storys") or {}
    pfad = st.get(str(k)) if isinstance(st, dict) else (st[k - 1] if k and k <= len(st) else None)   # alt: Liste
    if k and pfad:
        sv = {"type": "video", "url": up(pfad)}; when = f"{p['datum']}T{p['zeit']}:00"
        draft(p["tag"], "instagram", when, "", [sv], {"platformOptions": {"contentType": "story"}}, "Story")
        draft(p["tag"], "facebook", when, "", [sv], {"platformOptions": {"contentType": "story"}}, "Story")
(out / "drafts.json").write_text(json.dumps(res, indent=1, ensure_ascii=False))
(w / "drafts.json").write_text(json.dumps(res, indent=1, ensure_ascii=False))
print(len(res), "Entwürfe angelegt ->", out / "drafts.json")
