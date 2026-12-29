# Wochenablauf flowkraft Social

Läuft automatisch in der Cloud. Daniel gibt nur frei. **Nichts geht live ohne seine Freigabe auf der Freigabeseite.**

| Wann | Routine | Was passiert |
|---|---|---|
| Sa 01:00 | Analyse | `analyse.py` holt Kennzahlen und Follower → `content/analysen/KWnn-zahlen.json`; `analyst` wertet aus → `content/analysen/KWnn.md` und ergänzt den Lernpunkt |
| So 01:00 | Produktion | Plan, Texte, Post-Dateien, Prüfung, Rendern, Zernio-Entwürfe, Freigabeseite |
| So 06:15, 11:15, 16:15, 21:15 | Produktion Fortsetzung | macht weiter, wenn die Produktion am 5-Stunden-Limit hängen geblieben ist; ist die Woche fertig oder läuft der erste Lauf noch, beendet sie sich sofort |
| Mo 08:00 | Benachrichtigung | E-Mail an Daniel mit Link zur Freigabeseite |
| täglich 12:00 und 20:00 | Kommentare | offene Kommentare holen, einordnen, Antwortvorschläge auf eine Seite, Mail bei Fragen, Kritik, Kaufsignalen. Antwortet nie selbst. |
| Mo–Sa | Posten | Zernio postet nur, was freigegeben ist |

## Produktion (Sonntag), Schritt für Schritt

Arbeite im Repository-Wurzelordner. KW = die kommende Woche (Mo–Sa).

### Zwischenstände und Fortsetzung (Daniel, 21.12.2026)

Die Produktion braucht mehr als ein 5-Stunden-Limit (KW 52 blieb am 20.12. nach dem Rendern stehen, ohne Entwürfe und ohne Freigabeseite). Deshalb:

- **Gleich zu Beginn** `git checkout -b claude/woche-KWnn` (ab `main`). Gibt es `origin/claude/woche-KWnn` schon, nicht neu anfangen, sondern wie die Fortsetzung arbeiten.
- **Nach jedem fertigen Schritt** (Themen, Plan, Recherche, Texte, jede Textfreigabe-Runde, Design, Kontrollbilder, jeder fertig gerenderte Tag) `content/KWnn/fortschritt.md` aktualisieren: letzter fertiger Schritt, gerenderte Tage, nächster Schritt. Dann alles Erlaubte aus Schritt 13 committen und `git push -u origin claude/woche-KWnn`. Rendern **pro Tag** (`build.py content/KWnn --nur <Tag>`), damit zwischen den Tagen gesichert werden kann.
- **Nach `drafts.py` sofort** `content/KWnn/drafts.json` committen und pushen, damit eine Fortsetzung keine Entwürfe doppelt anlegt.
- **Fortsetzung** (eigene Routine, So 06:15, 11:15, 16:15, 21:15):
  1. KW wie die Produktion (`date -d tomorrow`, am Sonntag also die kommende Woche). Branch holen. Fehlt er: nichts tun (die Produktion ist nicht gestartet), kurz melden.
  2. Existiert `content/KWnn/freigabe-link.txt` oder steht in `fortschritt.md` „fertig“: sofort beenden.
  3. Ist der letzte Commit auf dem Branch jünger als 2 Stunden: der erste Lauf arbeitet vermutlich noch, sofort beenden.
  4. Sonst ab dem nächsten offenen Schritt weitermachen. Videos und Bilder (`out/`) sind in einer neuen Sitzung weg:
     - Liegt `content/KWnn/drafts.json` schon vor: **nicht** neu rendern und **kein** `drafts.py`. `mkdir -p out/KWnn && cp content/KWnn/drafts.json out/KWnn/`, dann `freigabe.py`, `freigabe-link.txt` nach `content/KWnn/`, sichern.
     - Sonst: Render-Umgebung einrichten, `gate.py`, alles Freigegebene neu rendern (pro Tag, dazwischen sichern), dann `drafts.py`, `freigabe.py`, sichern.
     - Ist Teil A oder B noch offen, dort weitermachen; fertige Runden nicht wiederholen.
  5. Nie Entwürfe anlegen, die laut `drafts.json` schon existieren. Nichts löschen, was ein früherer Lauf angelegt hat.
- Das Limit gilt für Daniels ganzes Konto: Was er selbst am Sonntag mit Claude macht, zählt mit.

**Reihenfolge (Daniel, 07.12.2026): erst Planung, dann Texte, dann die Freigabe der Texte durch Prüfer und Personas, und erst wenn ein Post Ø 7 erreicht hat, wird er gestaltet und gerendert.** Was nicht freigegeben ist, wird nicht gerendert. Das prüft `tools/woche/gate.py` im Code.

**Teil A: Planung und Texte**
0. **Themen (Agenten-Ausbau 09.12.2026):** `python3 tools/woche/themen.py sammeln content/KWnn` (RSS, Mitbewerber, Eventkalender, Persona-Einwände der letzten 4 Wochen, alles im Code), dann `recherche` als Trend-, Mitbewerber- und Saison-Agent → `content/KWnn/themen.json`.
1. **Plan:** `social-media-manager` schreibt `content/KWnn/gegenposition.md` und `content/KWnn/plan.json` (Schema: `tools/woche/PLAN.md`). Grundlage: `themen.json` (Head of Content), Analyse und Lernschleife, Vorwoche, `content/ideen.md`, `docs/`. Danach `python3 tools/woche/themen.py pruefen content/KWnn` (höchstens 1 News-Post, mindestens 1 Einwand-Post, Pflichtfelder, kein Thema doppelt); bei Fehlern Plan korrigieren.
2. **Recherche:** `recherche` → `content/KWnn/recherche.md`.
3. **Texte:** `copywriter` → `content/KWnn/texte.md`, und zwar **alles, was der Kunde sieht**: Hook-Varianten, jeder Bildschirmtext jeder Slide bzw. Reel-Station wörtlich (title, script, outline, p, Button-Texte), Caption Instagram, Caption Facebook, LinkedIn-Text (privat), am Mittwoch der Text der LinkedIn-Firmenseite, Story-Text.

**Teil B: Textfreigabe (höchstens 3 Überarbeitungen)**
4. **Runde 1:**
   a. `pruefer` prüft die Texte nach Voice und Regeln → `content/KWnn/pruefung-text.json`.
   b. **Ein** `persona-check`-Agent spielt die zuständigen Personas (Zielkunden des Posts aus `persona_ziel`, LinkedIn nur Katrin und Harald) → `content/KWnn/persona/runde-1.json`.
   c. `python3 tools/woche/brandvoice.py pruefen content/KWnn` (Brand-Voice-Gate im Code: verbotene Wörter, Gedankenstriche, Hashtags, Emojis, Sie-Ansprache; Ton-Wert vom Prüfer), dann `python3 tools/woche/persona.py auswerten content/KWnn` rechnet aus, was freigegeben ist (Kunden Ø Handlung ≥ 7 **und** Prüfer ok), und listet, was in die nächste Runde muss. Hook-Sieger übernehmen.
5. **Überarbeiten, Runde 2 bis 4:** Nur die offenen Posts.
   a. Der `copywriter` geht dabei konkret auf die Personas ein und trägt in `content/KWnn/persona/aenderungen.json` ein, welcher Einwand mit welcher Änderung beantwortet ist.
   b. `pruefer` prüft nur diese Texte neu.
   c. `persona-check` bewertet nur diese neu (`runde-N.json`), dann wieder `brandvoice.py pruefen` und auswerten.
   Bis zur letzten Runde wird immer überarbeitet (Daniel 14.12.2026). „Verworfen“ (Ø unter 4) gilt erst nach der letzten Runde, „manuell prüfen“ erst nach zwei Überarbeitungen ohne Fortschritt um 0,5. Beides wird nicht gerendert, der Verlauf steht in `content/KWnn/persona/verlauf/`.
   Meldet das Brand-Voice-Gate „korrigieren“, ändert der Copywriter **nur die markierten Stellen**: zusammen mit der nächsten Persona-Überarbeitung, oder sofort, wenn der Post sonst schon frei ist. Dann `brandvoice.py pruefen` noch einmal. Mehrfaches Prüfen ohne Textänderung schadet nicht; bleibt nach einer echten Änderung ein harter Fehler, ist der Post blockiert.
   Nach Runde 4 (= 3 Überarbeitungen) ist Schluss: Was dann unter 7 liegt, heißt „nicht freigegeben“ und wird **nicht** produziert.
6. Einwände der Personas als Ideen in `content/ideen.md` anhängen.

**Teil C: Produktion (nur freigegebene Posts)**
7. **Design:** `designer` → `content/KWnn/posts/*.js`, nur für freigegebene Posts und Storys. Bildschirmtexte **wörtlich** aus `texte.md`. Muss ein Text für das Layout geändert werden, geht er zurück in Teil B.
8. **Kontrollbilder:** `pruefer` prüft die Kontrollbilder (Anschnitte, Überlappungen, Weiß auf Weiß, Bild passt zum Text, Motiv nicht wie letzte Woche) → `pruefbericht.md` und `ampel.json`. Nicht produzierte Posts stehen dort rot mit Grund.
8a. **Bildkorrektur vor dem Rendern (Daniel, 28.12.2026: „Warum wird mir das nicht so übergeben?“):** Jeden Bild-Vorschlag des Prüfers (Ampel gelb **oder** rot, `"art": "bild"`) setzt der `designer` sofort in der Post-Datei um und rendert neue Kontrollbilder; der `pruefer` schaut nur diese Posts noch einmal an. Höchstens 2 Runden. Umgesetzte Punkte stehen danach in `ampel.json` unter `"erledigt"` (ein Satz, was geändert wurde), offen bleiben nur Punkte, die nicht gingen, und Hinweise für Daniel (`"art": "info"`, z. B. „Story nicht frei“). Daniel sieht auf der Freigabeseite die korrigierte Fassung, nicht den Vorschlag. Ändert die Korrektur eine Szene, wird die Szenen-Beschreibung in `texte.md` mitgezogen (Bildschirmtexte bleiben wörtlich).
9. **Sperre prüfen:** `python3 tools/woche/gate.py content/KWnn` zeigt, was gerendert wird. Meldet sie „Bildschirmtext weicht ab“, korrigiert der Designer die Post-Datei (nicht den Text).
10. **Rendern:** `python3 tools/woche/build.py content/KWnn` rendert nur, was die Sperre freigibt. Ergebnis in `out/KWnn/` plus `out/KWnn/manifest.json`.
11. **Entwürfe:** `python3 tools/woche/drafts.py content/KWnn` legt für jeden produzierten Post einen **Entwurf** an (nicht eingeplant).
12. **Freigabeseite:** `python3 tools/woche/freigabe.py content/KWnn` baut die Seite und lädt sie hoch, Link in `out/KWnn/freigabe-link.txt`.
13. **Sichern:** Texte, Plan, Post-Dateien, Berichte, `themen-input.json`, `themen.json`, `brandvoice.json`, `pruefung-text.json`, `persona/` und `persona-check.json`, `drafts.json` und `freigabe-link.txt` in `content/KWnn/` committen (keine Videos) und auf den Branch `claude/woche-KWnn` pushen. Die Montagsroutine liest den Link von dort. Kurz zusammenfassen.

**Sparsam mit Tokens:** keine langen Entscheidungs- oder Statusberichte. Spätere Runden nur für offene Posts. Keine zusätzlichen Agenten-Aufrufe, die dieser Ablauf nicht nennt.

## Analyse (Samstag 01:00), zusätzlich am ersten Samstag im Monat

`python3 tools/woche/lernschleife.py auswerten --nur-monatsanfang`: Persona-Wert gegen echten Erfolgswert (Spearman), Ausreißer; der `analyst` schreibt daraus höchstens 5 belegte Änderungsvorschläge für die Personas. Übernommen wird nur auf Daniels Ja (`lernschleife.py uebernehmen`). Die Freigabeseite zeigt die Trefferquote.

## Kommentare (täglich 12:00 und 20:00)

`python3 tools/woche/kommentare.py abrufen` (Exit 2 = nichts offen, fertig), `community` ordnet ein und schlägt Antworten vor (`out/kommentare-auswertung.json`), dann `python3 tools/woche/kommentare.py seite`. Nur `content/kommentare/` (Zählung ohne Namen) committen, Branch `claude/kommentare-JJJJ-MM-TT`. Nie selbst antworten.

## Benachrichtigung (Montag 08:00)

Branch `claude/woche-KWnn` holen (`git fetch origin claude/woche-KWnn && git checkout claude/woche-KWnn`), dann `python3 tools/woche/notify.py content/KWnn`: schickt die E-Mail über Make (Webhook `MAKE_NOTIFY_URL`). Fehlt der Branch oder der Link, geht trotzdem eine Mail raus: „Woche ist NICHT fertig“.

## Übergabe zwischen den Routinen

Jede Routine startet in einer frischen Kopie des Repositorys. Was die nächste braucht, liegt deshalb auf einem Branch:

- Samstag → `claude/analyse-KWnn` (`content/analysen/KWnn.md`, KW = die gerade laufende Woche)
- Sonntag holt den neuesten `claude/analyse-*`-Branch und schreibt nach `claude/woche-KWnn` (KW = die kommende Woche)
- Montag liest `claude/woche-KWnn`

Daniel führt die Branches bei Gelegenheit in `main` zusammen.

## Umgebungsvariablen (in der Cloud-Umgebung hinterlegt, nie im Repository)

- `ZERNIO_API_KEY`
- `MAKE_NOTIFY_URL` – Make-Webhook „Woche bereit“ → E-Mail an Daniel
- `MAKE_APPROVE_URL` – Make-Webhook „Freigabe“ → setzt den Zernio-Entwurf auf eingeplant
- `NETLIFY_TOKEN`, `NETLIFY_SITE_ID` – Netlify hostet die Freigabeseite (Pfad mit Zufallsteil, noindex)

## Regeln, die nie verletzt werden

- Keine erfundenen Zahlen, Kundenstimmen, Preise. Beispielrechnungen kennzeichnen.
- Jeder Post endet mit dem KI-ROI-Check, in der Form pro Kanal aus `docs/lead-magnete.md`.
- Alle Posts um 18:00 Uhr (Wien), Mo–Sa, auf allen Kanälen.
- Storys automatisch, ohne Sticker (keine Umfrage, keine Frage-Box): die Frage steht als Text in der Story.
- Reels als Slide-Reel, kein Drohnen-Reel mehr; einmal pro Woche ist eines davon ein dynamisches Reel nach Testreel 01/02 (CLAUDE.md, 29.12.2026). Einzel-Posts als Standbild. LinkedIn privat: Di Video 4:5, Do Standbild, kein PDF. LinkedIn-Firmenseite: Mi, Karussell der Woche als Bilder, eigener Text mit Link. Privat und Firma nie vermischen.
- Nie selbst veröffentlichen: nur Entwürfe (`isDraft: true`).

> **Achtung (28.12.2026):** Löscht man einen Zernio-Entwurf, verschwinden auch seine hochgeladenen Medien (Links geben 404). Medien-Links nie von einem gelöschten Entwurf übernehmen, sondern neu hochladen und danach alle Links auf der Freigabeseite prüfen.
