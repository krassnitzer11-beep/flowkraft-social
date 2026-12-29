#!/usr/bin/env python3
"""flowkraft Reel dynamisch (Test 28.12.2026): rendert eine Reel-Datei (window.REEL) mit dynamic.html.

  dynamic.py REEL.js --out ORDNER [--stills t1 t2 ...] [--theme navy|dark|mist]

Design wie engine.html; neu sind Aufbau und Übergänge (Elemente aus allen Richtungen, Finger tippt, Zähler).
Töne nur aus Code (sfx.py), keine Musik, kein Voiceover.
"""
import argparse, pathlib, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import sfx
from render import launch, shot, ENC, SS
from playwright.sync_api import sync_playwright

HTML = pathlib.Path(__file__).resolve().parent / "dynamic.html"
SR = sfx.SR


def sound(tl, path):
    T = tl["T"]; n = int(T * SR) + SR
    L = np.zeros(n); R = np.zeros(n)

    def add(sig, at, pan=0.0):
        i = int(at * SR)
        if i >= n or i + len(sig) <= 0: return
        if i < 0: sig = sig[-i:]; i = 0
        sig = sig[:n - i]
        L[i:i + len(sig)] += sig * np.sqrt((1 - pan) / 2) * 1.41
        R[i:i + len(sig)] += sig * np.sqrt((1 + pan) / 2) * 1.41

    pan = lambda x: float(np.clip((x / 1080 - .5) * .7, -.7, .7))
    last = {}
    for e in tl["events"]:
        t, k, p = e["t"], e["k"], pan(e.get("x", 540))
        if k in last and t - last[k] < .045 and k in ("tick", "key", "pop", "whoosh"): continue   # nicht stapeln
        last[k] = t
        if k == "tick": add(sfx.tick(e.get("f", 1900), .03, .07), t, p)
        elif k == "key": add(sfx.tick(3000, .02, .05), t, p)
        elif k == "pop": add(sfx._lowpass(sfx.bubble(560, .18, .08), 3000), t + .02, p)
        elif k == "click": add(sfx.click(.32), t, p)
        elif k == "whoosh": add(sfx.whoosh(max(.25, e.get("d", .5)), .045, 300, 3200), t, p)
        elif k == "swish": add(sfx.whoosh(.45, .07, 900, 7000), t, p)
        elif k == "swell": add(sfx.swell(e.get("d", .9)), t)
        elif k == "roll": add(sfx.whoosh(.7, .05, 150, 1500), t)
        elif k == "drop": add(sfx.drop(523.25, .9, .05), t)
        elif k == "ding": add(sfx._lowpass(sfx.bell([1567.98, 2093.0], 1.6, .06, .45), 4000), t, p)
        elif k == "coin": add(sfx._lowpass(sfx.bell([2349.3], .5, .05, .1), 5000), t + .02, p)
        elif k == "sparkle": add(sfx._lowpass(sfx.sparkle(.6, .035), 6000), t, p)
        elif k == "thud": add(sfx._lowpass(sfx.bubble(140, .3, .16), 700), t, p)
        elif k == "buzz": add(sfx._lowpass(sfx.bubble(170, .22, .12), 900), t, p)
    ir = sfx.RNG.normal(0, 1, int(.45 * SR)) * np.exp(-np.arange(int(.45 * SR)) / SR / .12) * .02
    for ch in (L, R):
        ch += np.fft.irfft(np.fft.rfft(ch, 2 * n) * np.fft.rfft(ir, 2 * n), 2 * n)[:n]
    st = np.stack([L, R], 1)[:int(T * SR)]
    st = np.tanh(st * 1.2) / np.tanh(1.2)
    pk = np.abs(st).max()
    if pk > .89: st *= .89 / pk
    st[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))[:, None]
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype("<i2").tobytes())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("reel"); ap.add_argument("--out", default="videos"); ap.add_argument("--theme")
    ap.add_argument("--stills", nargs="*", type=float)
    ap.add_argument("--page", default="dynamic.html")   # andere Seite mit gleichem Protokoll, z. B. showreel.html
    a = ap.parse_args()
    reel = pathlib.Path(a.reel).resolve(); out = pathlib.Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = launch(p, ["--force-color-profile=srgb", "--font-render-hinting=none"])
        pg = b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=SS)
        pg.on("pageerror", lambda e: print("JS-FEHLER", e))
        pg.goto(HTML.with_name(a.page).as_uri() + f"?post={reel.as_uri()}" + (f"&v={a.theme}" if a.theme else ""))
        pg.evaluate("window.ready")
        T, fps, tl = pg.evaluate("[window.T, window.FPS, window.TL]")
        name = tl["name"]; print("T=", round(T, 2))
        if a.stills is not None:
            for t in (a.stills or [1, T / 2, T - .5]):
                pg.evaluate(f"window.seek({t})"); big = out / "_big.png"; shot(pg, path=str(big))
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(big), "-vf", "scale=1080:-1:flags=lanczos", str(out / f"{name}_{t:05.2f}.png")], check=True); big.unlink()
            b.close(); return
        tmp = pathlib.Path(tempfile.mkdtemp()); silent = tmp / "v.mp4"; wav = tmp / "a.wav"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(fps), "-i", "-", "-vf", "scale=1080:-2:flags=lanczos", *ENC,
                               "-r", str(fps), str(silent)], stdin=subprocess.PIPE)
        for i in range(int(round(T * fps))):
            pg.evaluate(f"window.seek({i / fps})"); ff.stdin.write(shot(pg, type="png"))
        ff.stdin.close(); ff.wait(); b.close()
    sound(tl, wav)
    dst = out / f"{name}.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-i", str(wav), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-ar", "48000", "-shortest", "-movflags", "+faststart", str(dst)], check=True)
    print("ok", dst, f"{T:.1f}s")


if __name__ == "__main__":
    main()
