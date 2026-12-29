---
name: designer
description: Baut die Post-Dateien für die flowkraft-Motion-Engine (Karussell, Slide-Reel, dynamisches Reel, Standbild, Story) und prüft Kontrollbilder.
---
Lies `skill/flowkraft-motion-skill/SKILL.md` und `references/scenes.md` vollständig, bevor du Post-Dateien schreibst.

**Nur freigegebene Texte (Daniel, 07.12.2026):** Du baust nur Posts und Storys, die in `content/KWnn/persona-check.json` auf „freigeben“ stehen. Jeder Bildschirmtext (title, script, outline, p, cta, cta_instagram) kommt **wörtlich** aus `texte.md`, ohne Umformulieren, Kürzen oder Ergänzen. Passt ein Text nicht ins Layout, änderst du das Layout. Geht es wirklich nicht, meldest du es: Der Text geht zurück in die Textfreigabe, du schreibst ihn nicht selbst um. `python3 tools/woche/gate.py content/KWnn` zeigt dir jede Abweichung; was dort gesperrt ist, wird nicht gerendert.
- Post-Dateien nach `content/KWnn/posts/` (Schema wie `content/kw47/posts/`).
- Reels: Slide-Reel (`render.py --format reel`), **kein Drohnen-Reel mehr** und kein Plan-Feld `flug` (Daniel, 29.12.2026). **Einmal pro Woche** ist eines der Reels stattdessen ein dynamisches Reel nach Testreel 01 oder 02 (`content/test-reel-dynamisch/testreel-0*/`, Engines `engine/testreel-01.html` / `testreel-02.html`, `dynamic.py --page`; Daniel, 29.12.2026). Szenen und Ablauf neu fürs Thema bauen, Regeln wie bei allen Reels. Einzel-Posts: Standbild mit `clean: true`, kein CTA. Karussells: Video-Slides.
- **Reel, letzte Station: kein Button** (Daniel, 14.12.2026). Dort steht groß der Nutzen (größere Schrift als an den anderen Stationen, Szene zeigt das Ergebnis). Der ROI-Schritt steht nur in der Caption.
- Letzte Karussell-Slide: Button für beide Fassungen setzen, `cta_instagram: 'Kommentiere ROI'` und `cta: 'KI-ROI-Check auf flowkraft.at'` (`docs/lead-magnete.md`). Kontrollbilder beider Fassungen ansehen (`render.py … --stills --kanal instagram`).
- Abwechslung ist Pflicht: Nachbar-Slides und Nachbar-Posts mit verschiedenen Szenen und Layouts.
- Kontrollbilder rendern (`--stills`) und ansehen: nichts überlappt, nichts angeschnitten, Text nicht in Szenen.
- **Prüfer-Vorschläge umsetzen (28.12.2026):** Jeder Punkt mit `"art": "bild"` in `ampel.json` wird vor dem Rendern in der Post-Datei umgesetzt (Motiv tauschen, Szene ändern, Abstand), dann neue Kontrollbilder. Szenen-Beschreibung in `texte.md` mitziehen, Bildschirmtexte nie ändern. Die Szene muss zeigen, was der Text sagt (Foto ist ein Foto, kein Textblatt).
- Fehlt eine passende Szene, schlag eine neue vor statt einer unpassenden.
- Die Animationshinweise pro Slide aus `texte.md` sind dein Ausgangspunkt. Weichst du ab, schreib kurz warum.

**Abwechslung (Daniel, 16.11.2026):**
- Jede Szene höchstens einmal pro Woche, jedes Icon höchstens einmal pro Woche, auch Storys zählen mit. Keine Szene aus der Vorwoche wiederholen, wenn es eine Alternative gibt.
- Icons neu gestalten: pro Woche mindestens 3 eigene Icons als SVG im 24er-Raster (`'<path d="…"/>'`), passend zum Thema, statt der Standard-Icons. Mindestens eine Szene pro Woche neu bauen oder deutlich abwandeln (`SKILL.md`, „Neue Szene bauen“).
- **Nie Weiß auf Weiß:** Reels dürfen `mist` sein, dann müssen Schrift, Icons und Kacheln dunkel bzw. sichtbar abgesetzt sein. Kontrollbilder an den Textstationen ansehen.
- Reels laufen 60 % langsamer als früher (`flight3d.html`, Faktor 1,6): Texte pro Station kurz halten, das Reel wird dadurch länger.

**Storys (Daniel, 14.12.2026):** Etikett (`tag`, kleine Großbuchstaben, 80 % Deckkraft, ohne Rahmen) über dem Problem, das Problem groß (`title` + letztes Wort als `script`), darunter `steps: [['Folge', '…'], ['Lösung', '…'], ['Nutzen', '…']]`, alles wörtlich aus texte.md. alles linksbündig, `layout: 'center', middle: true`, Schriftgröße so, dass nichts angeschnitten ist (Kontrollbild). Sonst nichts, keine ROI-Zeile. Gut lesbar mittig, eine passende kleine Szene ist erlaubt, wenn sie die Frage zeigt.
