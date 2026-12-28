#!/usr/bin/env python3
"""Baut die Freigabeseite der Woche und lädt sie hoch. Link landet in out/KWnn/freigabe-link.txt.

  python3 tools/woche/freigabe.py content/KW48 [--lokal] [--gleicher-link]   (--gleicher-link: nach einer Nachbesserung derselbe Link wie in freigabe-link.txt)

Jeder Post hat „Freigeben“ / „Nicht posten“. Ein Klick ruft den Make-Webhook MAKE_APPROVE_URL auf:
  ?id=<Zernio-ID>&zeit=<YYYY-MM-DDTHH:MM:SS>&aktion=ok|stop
Make setzt bei ok den Zernio-Entwurf auf eingeplant (Zernio API v2: PATCH /v2/posts/{id} mit isDraft=false, scheduledFor, timezone).
"""
import html, json, os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import CTX, lernschleife_html, netlify_seite, FARBE, ampel, letzte_zahlen, md_html, persona_ideen_html, tag_feedback_html, week, zahlen_html
import io, secrets, urllib.request, zipfile

w, plan, out = week(sys.argv[1]); lokal = "--lokal" in sys.argv
drafts = json.loads((out / "drafts.json").read_text())
hook = os.environ.get("MAKE_APPROVE_URL", "")
if not hook and not lokal: sys.exit("MAKE_APPROVE_URL fehlt.")
bericht = (w / "pruefbericht.md").read_text() if (w / "pruefbericht.md").exists() else ""
def netlify_deploy(f, kw):
    """Lädt die Seite zu Netlify (NETLIFY_TOKEN, NETLIFY_SITE_ID). Pfad mit Zufallsteil: nicht erratbar, nicht in Suchmaschinen."""
    tok, site = os.environ.get("NETLIFY_TOKEN"), os.environ.get("NETLIFY_SITE_ID")
    if not (tok and site): sys.exit("NETLIFY_TOKEN oder NETLIFY_SITE_ID fehlt.")
    alt = (w / "freigabe-link.txt").read_text().strip().rstrip("/").rsplit("/", 1)[-1] if "--gleicher-link" in sys.argv and (w / "freigabe-link.txt").exists() else ""
    slug = alt if alt.startswith(f"kw{kw}-") else f"kw{kw}-{secrets.token_urlsafe(9)}"; buf = io.BytesIO()   # --gleicher-link (28.12.2026): Nachbesserung unter dem Link aus der Montags-Mail
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(f"{slug}/index.html", f.read_text()); z.writestr("robots.txt", "User-agent: *\nDisallow: /\n")
        z.writestr("index.html", "<!doctype html><meta name=robots content=noindex><title>flowkraft</title>")
        z.writestr("_headers", "/*\n  X-Robots-Tag: noindex\n  Referrer-Policy: no-referrer\n")
    req = urllib.request.Request(f"https://api.netlify.com/api/v1/sites/{site}/deploys", data=buf.getvalue(), method="POST",
                                 headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/zip"})
    with urllib.request.urlopen(req, timeout=120, context=CTX) as r: d = json.loads(r.read())
    base = d.get("ssl_url") or d.get("url"); return f"{base.rstrip('/')}/{slug}/"


KAN = {"instagram": "Instagram", "facebook": "Facebook", "linkedin": "LinkedIn privat", "linkedin_firma": "LinkedIn Firma (flowkraft)"}


def media(urls):
    h = []
    for u in urls[:8]:
        el = f'<video src="{u}" controls muted playsinline preload="metadata"></video>' if u.endswith(".mp4") else f'<img src="{u}" alt="" loading="lazy">'
        h.append(f'<div class="mi">{el}<button class="zoom" type="button" aria-label="Groß ansehen" title="Groß ansehen">⤢</button></div>')   # Daniel, 28.12.2026: Bild pro Post vergrößern
    return "".join(h)


cards = {}
for d in drafts:
    z = d["zeit"].replace("T", " ")[:16]
    cards.setdefault(d['tag'], []).append(f'''<article class="card{' vorschau' if d.get('vorschau') else ''}" data-id="{d['id']}" data-zeit="{d['zeit']}">
<header><b>{d['tag']} · {KAN.get(d['kanal'], d['kanal'])}</b><span>{z}</span></header>
<p class="typ">{html.escape(d.get('typ', ''))}</p>
<div class="media">{media(d['medien'])}</div>
<details><summary>Text</summary><pre>{html.escape(d['text'])}</pre></details>
{('<p class="st">Korrigierte Fassung, noch nicht eingeplant (oben ist die eingeplante):</p><div class="media">' + media(d['neue_fassung']) + '</div>') if d.get('neue_fassung') else ''}
{'<p class="st">Schon eingeplant (von dir freigegeben). Mit „Nicht posten“ nimmst du ihn wieder raus.</p>' if d.get('eingeplant') else ''}{'<p class="st vorschau">Nur Vorschau: Instagram ist in Zernio noch nicht verbunden, dieser Post wird nicht gepostet.</p>' if d.get('vorschau') else '<p class="st">Kein Knopf: Story mit Sticker postest du selbst in der App.</p>' if d.get('manuell') else '<div class="btns"><button class="ok">Freigeben</button><button class="stop">Nicht posten</button><span class="st"></span></div>'}</article>''')

vf = w / 'vergleich.json'
VERGL = json.loads(vf.read_text(encoding='utf-8')) if vf.exists() else {}
tabs, tage = [], []
for r, p in zip(ampel(w, plan), plan["posts"]):
    t = r["tag"]; c, lab = FARBE.get(r["ampel"], ("#9aa7b4", ""))
    tabs.append(f'<button class="tab" data-t="{t}"><span class="dot" style="background:{c}"></span>{t}<small>{r["format"]}</small></button>')
    k = cards.get(t) or ['<p class="sub">Für diesen Tag wurde nichts produziert (Text nicht freigegeben).</p>']
    # Vergleich alt/neu (Daniel 22.12.2026): content/KWnn/vergleich.json {"Di": [{"titel": "...", "url": "...", "text": "..."}]}, nur zum Ansehen, ohne Knöpfe
    for v in VERGL.get(t, []):
        k = k + [f'<article class="card vorschau"><header><b>Vergleich: {html.escape(v["titel"])}</b></header><div class="media">{media([v["url"]])}</div>'
                 f'<p class="st">{html.escape(v.get("text", "Nur zum Vergleich, wird nicht gepostet."))}</p></article>']
    tage.append(f'''<section class="tagsec" id="t-{t}"><h2 class="tagh">{t} · {r["format"]}{" + LinkedIn privat" if r["linkedin"] else ""}{" + LinkedIn Firma" if r.get("linkedin_firma") else ""}: {html.escape(r["hook"] or r["thema"])}</h2>
<div class="tagbox"><aside class="fb">{tag_feedback_html(w, plan, t)}</aside><div class="row">{"".join(k)}</div></div></section>''')

page = f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Freigabe KW {plan['kw']}</title><script>document.documentElement.classList.add('js')</script><style>
:root{{--bg:#f4f7fa;--card:#fff;--ink:#14324f;--sub:#4f6478;--acc:#2878b5;--line:#dce4ec}}
@media (prefers-color-scheme:dark){{:root{{--bg:#0b1622;--card:#122334;--ink:#e7eef5;--sub:#9db0c2;--acc:#4a9bd8;--line:#21374c}}}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 -apple-system,system-ui,sans-serif}}
.wrap{{max-width:1100px;margin:0 auto;padding:24px 16px 80px}} h1{{margin:0 0 6px}} .lead{{color:var(--sub);margin:0 0 18px}}
.all{{position:sticky;top:0;background:var(--bg);padding:10px 0;z-index:2;display:flex;gap:10px;align-items:center}}
.grid{{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr))}}
.card{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}}
.card header{{display:flex;justify-content:space-between;margin-bottom:10px}} .card header span{{color:var(--sub)}} .typ{{display:inline-block;margin:0 0 10px;padding:3px 10px;border-radius:999px;background:var(--acc);color:#fff;font-size:13px;font-weight:600}}
.media{{display:flex;gap:6px;overflow-x:auto}} .media video,.media img{{height:260px;border-radius:8px;background:#000}}
pre{{white-space:pre-wrap;font:14px/1.4 inherit;color:var(--sub)}}
button{{font:inherit;padding:9px 14px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}}
button.ok{{background:var(--acc);color:#fff;border-color:var(--acc)}} .btns{{display:flex;gap:8px;align-items:center;margin-top:10px}}
.card.done-ok{{outline:3px solid #2e9e6a}} .card.done-stop{{opacity:.5}} .st{{color:var(--sub);font-size:14px}} .card.vorschau{{border-style:dashed}} .card.vorschau .typ{{background:var(--sub)}}
details.rep{{margin:24px 0}} details.rep pre{{color:var(--ink)}}
.prob{{padding:8px 12px;margin:0 0 10px;background:var(--bg);border-radius:8px}} .prob p{{margin:4px 0}} .prob ul{{margin:4px 0 0;padding-left:18px}} .sub{{color:var(--sub)}}
.md{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px 18px 14px}} .md h3,.md h4{{margin:18px 0 6px}} .md p,.md li{{color:var(--ink)}}
.tw{{overflow-x:auto}} .zt{{border-collapse:collapse;font-size:14px;margin:10px 0 4px}} .zt th,.zt td{{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}} .zt th{{color:var(--sub);font-weight:600}} .md table{{border-collapse:collapse;font-size:14px;margin:8px 0}} .md th,.md td{{border:1px solid var(--line);padding:6px 8px;vertical-align:top;text-align:left}} .md th{{background:var(--bg)}}
.tabs{{position:sticky;top:0;z-index:3;background:var(--bg);display:flex;gap:6px;overflow-x:auto;padding:8px 0}}
.tab{{display:flex;flex-direction:column;align-items:center;min-width:64px;padding:6px 10px;font-weight:700}} .tab small{{font-weight:400;color:var(--sub);font-size:12px}}
.tab.on{{border-color:var(--acc);box-shadow:inset 0 -3px 0 var(--acc)}} .dot{{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:middle}}
.tab .dot{{margin:0 0 3px}} .all{{position:static;padding:4px 0 10px}}
.tagh{{font-size:18px;margin:6px 0 10px}} .tagbox{{display:grid;grid-template-columns:330px 1fr;gap:14px;align-items:start}}
@media (max-width:860px){{.tagbox{{grid-template-columns:1fr}}}}
.fb{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:14px}} .fb p{{margin:0 0 6px}}
.fb-h{{font-weight:700;margin:10px 0 4px!important}} .fb-h2{{font-weight:600;margin:6px 0 2px!important}} .fb-l{{margin:2px 0 6px;padding-left:18px}} .fb-l li{{margin:2px 0}}
.fb-p{{padding:6px 10px;margin:0 0 8px;background:var(--bg);border-radius:8px}} .fb details{{margin-top:4px}} .fb summary{{cursor:pointer;color:var(--acc)}}
.row{{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}} .row .media video,.row .media img{{height:220px}}
.js .tagsec{{display:none}} .js .tagsec.on{{display:block}}
.uebersicht{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:0 0 18px}} .uebersicht h2{{margin:0 0 8px;font-size:18px}} .uebersicht td{{color:var(--ink)}}
.mi{{position:relative;flex:none}} .mi img{{cursor:zoom-in}} .zoom{{position:absolute;top:6px;right:6px;padding:4px 9px;font-size:18px;line-height:1;background:rgba(0,0,0,.55);color:#fff;border:0;border-radius:8px}}
#lb{{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.92);display:none;align-items:center;justify-content:center}} #lb.on{{display:flex}}
#lb img,#lb video{{max-width:96vw;max-height:92vh;width:auto;height:auto;object-fit:contain;border-radius:6px;background:#000}}
#lb button{{position:absolute;background:rgba(255,255,255,.15);color:#fff;border:0;font-size:28px;line-height:1;padding:10px 16px;border-radius:10px}}
#lb .x{{top:12px;right:12px}} #lb .prev{{left:10px;top:50%;transform:translateY(-50%)}} #lb .next{{right:10px;top:50%;transform:translateY(-50%)}} #lb .n{{position:absolute;bottom:12px;left:0;right:0;text-align:center;color:#ddd;font-size:14px}}
</style></head><body><div id="lb"><button class="x" aria-label="Schließen">✕</button><button class="prev" aria-label="Zurück">‹</button><div id="lbin"></div><button class="next" aria-label="Weiter">›</button><div class="n"></div></div><div class="wrap">
<h1>Freigabe KW {plan['kw']}</h1>
<p class="lead">Tag antippen: links die Bewertung, rechts die Posts. Nur was du freigibst, wird eingeplant. Instagram-Karten sind nur Vorschau, solange Instagram in Zernio nicht verbunden ist.</p>
<nav class="tabs">{"".join(tabs)}<button class="tab" data-t="mehr">Mehr</button></nav>
<div class="all"><button class="ok" id="allok">Ganze Woche freigeben</button><span class="st" id="allst"></span></div>
{"".join(tage)}
<section class="tagsec" id="t-mehr"><div class="uebersicht"><h2>Letzte Woche in Zahlen</h2>{zahlen_html(letzte_zahlen(w), voll=True)}</div>
<div class="uebersicht"><h2>Persona-Trefferquote</h2>{lernschleife_html()}</div>
<div class="uebersicht"><h2>Einwände der Kunden als Post-Ideen</h2>{persona_ideen_html(w)}</div>
<details class="rep"><summary>Ausführlicher Prüfbericht</summary><div class="md">{md_html(bericht)}</div></details></section>
</div><script>
function zeige(t) {{ document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  document.querySelectorAll('.tagsec').forEach(s => s.classList.toggle('on', s.id === 't-' + t));
  document.querySelector('.all').style.display = t === 'mehr' ? 'none' : ''; try {{ localStorage.setItem('fk-tab', t); }} catch (e) {{}} }}
document.querySelectorAll('.tab').forEach(b => b.onclick = () => zeige(b.dataset.t));
let start = document.querySelector('.tab').dataset.t; try {{ const s = localStorage.getItem('fk-tab'); if (s && document.getElementById('t-' + s)) start = s; }} catch (e) {{}}
zeige(start);
const HOOK = {json.dumps(hook)};
function send(card, aktion) {{
  const st = card.querySelector('.st'); st.textContent = 'sendet …';
  const u = HOOK + (HOOK.includes('?') ? '&' : '?') + new URLSearchParams({{id: card.dataset.id, zeit: card.dataset.zeit, aktion}});
  return fetch(u, {{mode: 'no-cors'}}).then(() => {{ card.classList.add('done-' + aktion); st.textContent = aktion === 'ok' ? 'freigegeben ✓' : 'wird nicht gepostet';
    try {{ localStorage.setItem('fk-' + card.dataset.id, aktion); }} catch (e) {{}} }}).catch(() => st.textContent = 'Fehler, bitte nochmal');
}}
document.querySelectorAll('.card').forEach(c => {{ if (!c.querySelector('.ok')) return;
  c.querySelector('.ok').onclick = () => send(c, 'ok'); c.querySelector('.stop').onclick = () => send(c, 'stop');
  try {{ const v = localStorage.getItem('fk-' + c.dataset.id); if (v) {{ c.classList.add('done-' + v); c.querySelector('.st').textContent = v === 'ok' ? 'freigegeben ✓' : 'wird nicht gepostet'; }} }} catch (e) {{}}
}});
document.getElementById('allok').onclick = async () => {{ for (const c of [...document.querySelectorAll('.card:not(.done-ok):not(.done-stop)')].filter(c => c.querySelector('.ok'))) await send(c, 'ok'); document.getElementById('allst').textContent = 'alles freigegeben ✓'; }};
// Großansicht: Bild antippen oder ⤢, Pfeile/Wischen blättern durch die Medien desselben Posts, Esc oder ✕ schließt
const LB = document.getElementById('lb'), LBIN = document.getElementById('lbin'); let LBL = [], LBI = 0;
function lbShow() {{ const m = LBL[LBI]; LBIN.innerHTML = ''; const e = document.createElement(m.tagName === 'VIDEO' ? 'video' : 'img'); e.src = m.currentSrc || m.src;
  if (e.tagName === 'VIDEO') {{ e.controls = true; e.playsInline = true; e.autoplay = true; }} LBIN.appendChild(e);
  LB.querySelector('.n').textContent = LBL.length > 1 ? (LBI + 1) + ' / ' + LBL.length : ''; LB.querySelector('.prev').style.display = LB.querySelector('.next').style.display = LBL.length > 1 ? '' : 'none'; }}
function lbOpen(m) {{ const box = m.closest('.media') || m.parentElement.parentElement; LBL = [...box.querySelectorAll('.mi > img, .mi > video')]; LBI = Math.max(0, LBL.indexOf(m));
  document.querySelectorAll('.wrap video').forEach(v => v.pause()); LB.classList.add('on'); lbShow(); }}
function lbClose() {{ LB.classList.remove('on'); LBIN.innerHTML = ''; }}
function lbGo(d) {{ LBI = (LBI + d + LBL.length) % LBL.length; lbShow(); }}
document.querySelectorAll('.mi').forEach(mi => {{ const m = mi.querySelector('img,video'); mi.querySelector('.zoom').onclick = () => lbOpen(m); if (m.tagName === 'IMG') m.onclick = () => lbOpen(m); }});
LB.querySelector('.x').onclick = lbClose; LB.querySelector('.prev').onclick = e => {{ e.stopPropagation(); lbGo(-1); }}; LB.querySelector('.next').onclick = e => {{ e.stopPropagation(); lbGo(1); }};
LB.onclick = e => {{ if (e.target === LB || e.target === LBIN) lbClose(); }};
document.addEventListener('keydown', e => {{ if (!LB.classList.contains('on')) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowLeft') lbGo(-1); if (e.key === 'ArrowRight') lbGo(1); }});
let lbX = null; LB.addEventListener('touchstart', e => lbX = e.touches[0].clientX, {{passive: true}}); LB.addEventListener('touchend', e => {{ if (lbX === null) return; const dx = e.changedTouches[0].clientX - lbX; lbX = null; if (Math.abs(dx) > 50 && LBL.length > 1) lbGo(dx < 0 ? 1 : -1); }});
</script></body></html>'''

f = out / "freigabe.html"; f.write_text(page)
if lokal: print("lokal:", f); sys.exit()
# Kommentar-Seite bleibt erhalten; alte Freigabeseiten (kw…) werden entfernt, damit ihre Knöpfe nichts mehr einplanen
alt = (w / "freigabe-link.txt").read_text().strip().rstrip("/").rsplit("/", 1)[-1] if "--gleicher-link" in sys.argv and (w / "freigabe-link.txt").exists() else None   # 28.12.2026: Nachbesserung unter dem Link aus der Montags-Mail
link = netlify_seite(f"kw{plan['kw']}", f.read_text(), behalten_von_prefix=0, auch_entfernen=("kw",), slug=alt); (out / "freigabe-link.txt").write_text(link + "\n"); (w / "freigabe-link.txt").write_text(link + "\n"); print("Freigabeseite:", link)
