# Status KW 49 (30.11.–05.12.2026), Produktion So 29.11.2026

## Fertig
- Plan, Gegenposition, Recherche, Texte, Post-Dateien, Prüfbericht und Ampel (2 Runden + Entscheidung Manager).
- Ampel: Mo, Mi, Do, Fr grün; Di gelb (kleiner Rest der Sanduhr hinter „Eine“ im Reel, Station 2); Sa gelb (Monate auf Slide 4 doppelt angezeigt). Kein Post rot.
- Gerendert in der Cloud: Di-Reel Drohnenflug 31,0 s (dark), Fr-Reel Drohnenflug 26,0 s (mist, dunkle Schrift, contrast), LinkedIn-Video 4:5 aus dem Di-Reel (34 s, 1080×1350), Mi Karussell 7 Slides, Sa Karussell 7 Slides (+ Facebook-Galerien), Mo/Do Standbilder (clean), 6 Storys als reine Textstorys. Stichprobe: „Kommentiere ROI“ in den Instagram-Fassungen, „KI-ROI-Check auf flowkraft.at“ in Galerie/LinkedIn.
- Zernio: 14 Entwürfe (isDraft: true, nichts eingeplant): Facebook 6 Posts + 6 Storys, LinkedIn 2 (Di Video, Do Standbild). Instagram: 12 Vorschauen (6 Posts + 6 Storys), nur hochgeladen, absichtlich nicht verbunden.
- Freigabeseite auf Netlify hochgeladen, Link in freigabe-link.txt (ohne Netlify-Anmeldung HTTP 401, wie in KW 47/48).

## Geändert am System (bitte wissen)
- tools/woche/drafts.py: Instagram und Facebook bekommen jetzt getrennte Captions (texte.md-Blöcke „Caption Instagram“ und „Caption Facebook“). Vorher ging dieselbe Caption an beide, damit hätte Facebook den Instagram-Satz „Kommentiere ROI“ statt des Links bekommen. Alte texte.md mit „Caption Instagram und Facebook“ funktionieren weiter.
- Engine: Die KW-48-Szenen (feierabend, team, waechter, zuerst, middle/contrast) waren nur auf dem Branch claude/woche-KW48, nicht in main. Sie sind hier eingespielt. Neu dazu: Szenen datenweg, sterne, waage; neue Optionen in dochub (sources), hourglass, calculator (blank), ranking (labels), zuerst (reach), chaos (badge), roiform (lange Feldnamen), calendar (months), beforeafter (zwei Punkte), Slide-Feld heroPad. Mac-Kopie des Skills abgleichen.

## Offen / zur Entscheidung für Daniel
- Ist KW 49 ein echter Lauf oder wieder Testlauf? In CLAUDE.md steht nichts dazu. „flowkraft Freigabe“ ist laut Stand aus; Einschalten nur auf dein Ja und nach dem Leeren der Make-Warteschlange.
- KMU.DIGITAL ist laut kmudigital.at ausgeschöpft und wird 2027 nicht fortgeführt (WKO-FAQ 12.11.2026). Das geplante Förder-PDF in den Lead-Magneten ist damit überholt.
- Seite des KI-ROI-Checks spricht von „zwölf Fragen“, im Formular sind es elf plus Kontaktschritt.
- Keine freigegebene Preisspanne: der Sa-Post zu „zu teuer“ zeigt deshalb nur, woraus Kosten bestehen, ohne Zahl.
- Storys wieder reine Textstorys (Regel: jede Szene einmal pro Woche reicht nicht für Posts und Storys). Als festes Format bestätigen oder mehr Szenen bauen lassen.
- docs/praxisbeispiele.md fehlt weiter; für Säule 5 am Sa 12.12. braucht es neues Material oder eine Lockerung der 4-Wochen-Regel.
- Schmuckwort in Dunkelblau auf dunklem Grund (Sa Slides 4 und 7) ist eher kontrastarm; Standardfarbe der Variante, nicht geändert.
