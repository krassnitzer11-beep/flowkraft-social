# Status KW 50 (07.–12.12.2026), Produktion So 06.12.2026

## Fertig
- Plan, Gegenposition, Recherche, Texte, Persona-Check (2 Runden, 5 Personas), Entscheidung Manager, Post-Dateien, Prüfbericht und Ampel (2 Runden + Entscheidung Manager).
- Analyse KW 49 übernommen (Branch claude/analyse-KW49): keine veröffentlichten Posts, zu wenig Daten.
- Gerendert in der Cloud: Di-Reel Drohnenflug 25,5 s (mist, dunkle Schrift) + LinkedIn 4:5 (34 s, 1080×1350), Sa-Reel Drohnenflug 25,9 s (dark), Mo und Do Karussell je 7 Slides (+ Facebook-Galerie), Mi und Fr Standbilder (clean), 6 Storys als reine Textstorys ohne Sticker. Stichprobe angesehen: „Kommentiere ROI“ in Instagram-Fassungen, Beispielrechnung am Do sichtbar gekennzeichnet.
- Zernio: 14 Entwürfe (isDraft: true, nichts eingeplant): Facebook 6 Posts + 6 Storys, LinkedIn 2 (Di Video, Do Standbild aus dem Mi-Post). Instagram: 12 Vorschauen (6 Posts + 6 Storys), nur hochgeladen, absichtlich nicht verbunden.
- Freigabeseite auf Netlify hochgeladen, Link in freigabe-link.txt (ohne Netlify-Anmeldung HTTP 401, wie in KW 47–49).

## Ampel
- Mo gelb, Mi gelb (Kunden-Urteil „überarbeiten“).
- Di, Do, Fr, Sa rot **nur wegen Kunden-Urteil „verwerfen“**, kein Regelverstoß. Storys laut Personas ebenfalls „verwerfen“ (fester ROI-Satz, Branchenbezug).
- Der Manager hat entschieden: kein Ersatz (4-Wochen-Regel sperrt die Alternativen), bauen und Daniel entscheiden lassen. Details: persona-entscheidung.md, pruefbericht.md.

## Geändert am System (bitte wissen)
- Engine und drafts.py aus Branch claude/woche-KW49 übernommen (waren nicht in main), dazu in diesem Lauf: neue Szene `faecher`; neue Optionen waage (leftIcon, rightIcon, still), yeargrid (cells, cols), folders (labels), retype (erase).
- **Fehler in der Engine behoben:** extract, ranking, roiform, beforeafter und zuerst blieben im Drohnenflug leer, wenn die Szene vor dem Schmuckwort kam (neue Hilfsfunktion panelAt). Betraf vermutlich das KW-49-Di-Reel. Mac-Kopie des Skills (~/.claude/skills/flowkraft-motion-skill) abgleichen.

## Offen / zur Entscheidung für Daniel
- **Persona-Check zum ersten Mal im Einsatz:** fast alles „verwerfen“. Die Regel „keine Persona unter 5“ bei fünf Branchen und der feste Satz „Schreib mir ROI“ drücken die Werte systematisch. Bitte entscheiden, ob Schwellen oder Story-Satz angepasst werden sollen.
- Sa-Reel (Säule 5): bitte bestätigen, dass „gebaut für einen Betrieb mit vielen Unterlagen“ und der Ablauf (Widersprüche prüfen, Prüffragen vor dem Start, heikle Fragen an einen Menschen) zum Musterprojekt passen. docs/praxisbeispiele.md fehlt weiter.
- Di-Reel: am Ende ist „flowkraft.at“ angeschnitten, im letzten Bild ist der Knopf schon weg; das Cover (letztes Bild) zeigt „Die Prüfung vereinbarst du.“ ohne Hook. Flug-Verhalten der Engine, nicht neu gerendert.
- Reels allgemein: CTA-Knopf liegt am Ende tief (Instagram-Captionbereich).
- Ist KW 50 ein echter Lauf oder wieder Testlauf? „flowkraft Freigabe“ in Make ist laut CLAUDE.md aus; Einschalten nur auf dein Ja und nach dem Leeren der Warteschlange.
- KI-ROI-Check-Seite sagt „zwölf kurze Fragen“, im Formular sind es elf plus Kontaktdaten.
- Link zum Check noch im LinkedIn-Profil und in der Instagram-Bio eintragen (sonst läuft „Link in meinem Profil“ ins Leere).
- Storys wieder reine Textstorys; als festes Format bestätigen.
