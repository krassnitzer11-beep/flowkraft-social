#!/usr/bin/env python3
"""Rendert eine ganze Woche nach plan.json und schreibt out/KWnn/manifest.json.

  python3 tools/woche/build.py content/KW48 [--nur Mo Di]

Reel      -> gerade 9:16-Slides mit F-Ball-Übergang (Instagram, Facebook) + Titelbild (seit 21.12.2026, vorher Drohnenflug); für LinkedIn zusätzlich 4:5 aus den Karussell-Slides
Karussell -> Video-Slides (Instagram) + Endbilder als Galerie (Facebook)
Post      -> Standbild (Instagram, Facebook 1080) + HD-Standbild 2160 (LinkedIn)
Storys    -> je ein Video pro Slide

Gerendert wird nur, was tools/woche/gate.py freigibt (Textfreigabe durch Prüfer und Personas, Bildschirmtext
wörtlich wie in texte.md). Gesperrtes steht im Manifest als "nicht_produziert" mit Grund.

Instagram-Fassungen (Reel, Karussell-Videos) rendern mit --kanal instagram: letzte Slide zeigt cta_instagram
(„Kommentiere ROI“). Facebook-Galerie und LinkedIn bleiben kanalneutral (cta). Das Reel teilen sich Instagram und Facebook.
"""
import argparse, json, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from common import PY, SKILL, week
from gate import pruefen

ap = argparse.ArgumentParser(); ap.add_argument("woche"); ap.add_argument("--nur", nargs="*")
ap.add_argument("--ohne-flug", action="store_true", help="Drohnen-Reels auslassen"); ap.add_argument("--nur-flug", action="store_true", help="nur die Drohnen-Reels rendern")
a = ap.parse_args()
w, plan, out = week(a.woche)
man = json.loads((out / "manifest.json").read_text()) if (out / "manifest.json").exists() else {}
GATE = pruefen(w, plan)


def run(*args):
    print("»", " ".join(map(str, args[1:3])), flush=True); subprocess.run([PY, *map(str, args)], check=True)


def last(folder, prefix):
    s = sorted(Path(folder).glob(f"{prefix}*.png")); return s[-1] if s else None


for p in plan["posts"]:
    if a.nur and p["tag"] not in a.nur: continue
    ok, grund = GATE["posts"][p["tag"]]
    if not ok:
        print(f"» {p['tag']} NICHT gerendert: {grund}", flush=True)
        man[p["tag"]] = {"format": p["format"], "nicht_produziert": grund}
        (out / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False)); continue
    src = w / p["post"]; d = out / p["tag"]; d.mkdir(exist_ok=True); m = {"format": p["format"]}
    if p["format"] == "reel" and p.get("flug") and not a.ohne_flug:
        # Drohnen-Reel zusätzlich (Daniel 21.12.2026, Design wie KW 48–50): flight.py split, Instagram-Fassung, nur als Vergleich auf der Freigabeseite
        fok, fgrund = GATE["flug"].get(p["tag"], (False, "kein Eintrag"))
        if fok:
            fd = d / "flug"; fd.mkdir(exist_ok=True)
            run(SKILL / "flight.py", w / p["flug"], "--out", fd, "--kanal", "instagram", "--keep", fd / "keep")
            fv = next(fd.glob("*-flug.mp4")); man.setdefault(p["tag"], {})["flug"] = str(fv)
        else:
            print(f"» {p['tag']} Drohnen-Reel NICHT gerendert: {fgrund}", flush=True); man.setdefault(p["tag"], {})["flug_nicht"] = fgrund
        (out / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
    if a.nur_flug: continue
    for k in ("flug", "flug_nicht"):
        if k in (man.get(p["tag"]) or {}): m[k] = man[p["tag"]][k]
    if p.get("linkedin"): m["linkedin_text_ok"], m["linkedin_grund"] = GATE["linkedin"][p["tag"]]
    if p.get("linkedin_firma"): m["linkedin_firma_text_ok"], m["linkedin_firma_grund"] = GATE["linkedin_firma"][p["tag"]]
    if p["format"] == "reel":
        # Daniel 21.12.2026: kein Drohnenflug mehr (schief, angeschnitten, Text und Grafik getrennt). Reel = gerade 9:16-Slides,
        # Text und Motion Graphic zusammen, F-Ball als Übergang (render.py --format reel). flight.py bleibt im Skill, wird aber nicht mehr benutzt.
        for alt in d.glob("*-flug.mp4"): alt.unlink()
        run(SKILL / "render.py", src, "--out", d, "--format", "reel", "--kanal", "instagram")
        v = next(d.glob("*-reel.mp4")); cover = d / "cover.jpg"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-sseof", "-0.1", "-i", str(v), "-frames:v", "1", "-q:v", "2", str(cover)], check=True)
        # LinkedIn-Fassung 4:5: Slides als Karussell-Videos, aneinandergehängt
        li = d / "linkedin"; li.mkdir(exist_ok=True)
        run(SKILL / "render.py", src, "--out", li, "--format", "carousel", "--slow", "1.25")   # gleich langsam wie das Reel
        parts = sorted(x for x in li.glob("*.mp4") if not x.name.endswith("-4x5.mp4"))
        lst = li / "_l.txt"; lst.write_text("".join(f"file '{x}'\n" for x in parts))
        v45 = li / "reel-4x5.mp4"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", "-movflags", "+faststart", str(v45)], check=True)
        m.update(instagram=[str(v)], facebook=[str(v)], cover=str(cover), linkedin_video=str(v45))
    elif p["format"] == "karussell":
        run(SKILL / "render.py", src, "--out", d, "--format", "carousel", "--kanal", "instagram")
        run(SKILL / "render.py", src, "--out", d / "stills", "--format", "carousel", "--stills", "--hd")
        vids = sorted(d.glob("*.mp4")); names = [x.stem for x in vids]
        gal = [str(last(d / "stills", n + "_")) for n in names]
        m.update(instagram=[str(x) for x in vids], facebook=gal)
    else:
        run(SKILL / "render.py", src, "--out", d / "stills", "--format", "carousel", "--stills", "--hd")
        hd = last(d / "stills", ""); sd = d / "standbild.png"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(hd), "-vf", "scale=1080:-1:flags=lanczos", str(sd)], check=True)
        m.update(instagram=[str(sd)], facebook=[str(sd)], linkedin_bild=str(hd))
    man[p["tag"]] = m
    (out / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))

if plan.get("storys") and not a.nur and not a.nur_flug:
    sd = out / "storys"; frei = [k for k, (ok, g) in GATE["storys"].items() if ok]
    for k, (ok, g) in GATE["storys"].items():
        if not ok: print(f"» Story {k} NICHT gerendert: {g}", flush=True)
    if frei: run(SKILL / "render.py", w / plan["storys"], "--out", sd, "--format", "story", "--slides", *frei)
    # Story-Nummer -> Datei (Dateiname enthält „-<Nummer>-“)
    man["storys"] = {str(k): str(next(sd.glob(f"*-{k}-*.mp4"))) for k in frei}
    (out / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
print("fertig:", out / "manifest.json")
