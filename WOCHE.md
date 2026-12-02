# Wochenablauf flowkraft Social

Läuft automatisch in der Cloud. Daniel gibt nur frei. **Nichts geht live ohne seine Freigabe auf der Freigabeseite.**

| Wann | Routine | Was passiert |
|---|---|---|
| Sa 06:00 | Analyse | `analyse.py` holt Kennzahlen und Follower → `content/analysen/KWnn-zahlen.json`; `analyst` wertet aus → `content/analysen/KWnn.md` und ergänzt den Lernpunkt |
| So 05:00 | Produktion | Plan, Texte, Post-Dateien, Prüfung, Rendern, Zernio-Entwürfe, Freigabeseite |
| Mo 08:00 | Benachrichtigung | E-Mail an Daniel mit Link zur Freigabeseite |
| Mo–Sa | Posten | Zernio postet nur, was freigegeben ist |

## Produktion (Sonntag), Schritt für Schritt

Arbeite im Repository-Wurzelordner. KW = die kommende Woche (Mo–Sa).

1. **Plan:** `social-media-manager` schreibt `content/KWnn/gegenposition.md` und `content/KWnn/plan.json` (Schema: `tools/woche/PLAN.md`). Grundlage: Analyse, Vorwoche, `docs/`.
2. **Recherche:** `recherche` → `content/KWnn/recherche.md`.
3. **Texte:** `copywriter` → `content/KWnn/texte.md`.
3b. **Persona-Check** (`docs/personas/README.md`): fünf `persona-check`-Agenten parallel, je einer für `wolfgang`, `sabine`, `harald`, `andrea` und `katrin`, Runde 1 → `content/KWnn/persona/<id>.json`. Dann `python3 tools/woche/persona.py auswerten content/KWnn`. Hook-Sieger übernehmen. Bei „überarbeiten“ überarbeitet der `copywriter` einmal, dann Runde 2 nur für diese Posts und neu auswerten. Bei „verwerfen“ ersetzt der Manager den Post oder lässt ihn rot. Einwände als Ideen in `content/ideen.md` anhängen.
4. **Design:** `designer` → `content/KWnn/posts/*.js`, Kontrollbilder prüfen.
5. **Prüfung:** `pruefer` → `content/KWnn/pruefbericht.md` und `content/KWnn/ampel.json` (Ampel pro Post für Mail und Freigabeseite, inklusive Persona-Urteil aus `persona-check.json`). Rote Posts vor dem Rendern korrigieren. Höchstens zwei Korrekturrunden, dann entscheidet der Manager.
6. **Rendern:** `python3 tools/woche/build.py content/KWnn` (dauert in der Cloud 1,5–2 h). Ergebnis in `out/KWnn/` plus `out/KWnn/manifest.json`.
7. **Entwürfe:** `python3 tools/woche/drafts.py content/KWnn` lädt alles zu Zernio hoch und legt jeden Post als **Entwurf** an (nicht eingeplant).
8. **Freigabeseite:** `python3 tools/woche/freigabe.py content/KWnn` baut die Seite und lädt sie hoch, Link in `out/KWnn/freigabe-link.txt`.
9. **Sichern:** Texte, Plan, Post-Dateien, Berichte, `persona/` und `persona-check.json`, `drafts.json` und `freigabe-link.txt` in `content/KWnn/` committen (keine Videos) und auf den Branch `claude/woche-KWnn` pushen. Die Montagsroutine liest den Link von dort. Kurz zusammenfassen.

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
- Reels nur als Drohnenflug. Einzel-Posts als Standbild. LinkedIn: Di Video 4:5, Do Standbild, kein PDF.
- Nie selbst veröffentlichen: nur Entwürfe (`isDraft: true`).
