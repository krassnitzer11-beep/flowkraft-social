# Persona-Check (nur Social Media)

Fünf simulierte Zielkunden lesen die Wochentexte, bevor sie gerendert werden, und geben ihren Senf dazu.
Daniel hat das am 02.12.2026 eingeführt. Hier wird es nur für Social Media genutzt, nicht für Cold Mails, Angebote oder die Landingpage.

| | Werkstatt-Wolfgang | Salon-Sabine | Handwerks-Harald | Solo-Andrea | Verwaltungs-Katrin |
|---|---|---|---|---|---|
| Betrieb | KFZ-Werkstatt, 12 MA, Villach | Friseursalon, 6 MA, Klagenfurt | Elektro/Installateur, 25 MA, Wolfsberg | Physiotherapie-Einzelpraxis, allein, Linz | Hausverwaltung, 9 MA, Augsburg (DE) |
| Größter Schmerz | Telefon, Terminchaos, Abende im Büro | WhatsApp-Anfragen um 22 Uhr, No-Shows | Angebote am Wochenende, Regieberichte | Handy während der Behandlung, Abrechnung am Wochenende, keine Vertretung | Mieteranfragen, unvollständige Schadensmeldungen, Belege suchen |
| Überzeugt durch | Zahl in Euro/Stunden, live sehen | echte Beispiele, Vorher-Nachher | Rechnung, Branchen-Referenz, Förderung | Monatskosten vorab, an einem Abend eingerichtet | Ablauf aus der Branche, DSGVO/AV-Vertrag, fester Ansprechpartner |
| Kanal | Facebook, WhatsApp, WKO | Instagram | Facebook, WKO, Messen | Instagram, Facebook-Gruppen | LinkedIn, Verband, Messen |

Solo-Andrea prüft, ob ein Text auch Ein-Personen-Betriebe anspricht („deine Leute“ passt bei ihr nicht).
Verwaltungs-Katrin prüft, ob ein Text in Deutschland funktioniert (keine Austriazismen, keine rein österreichischen Förderungen).

Details, Einwände und Sprache: `flowkraft_personas.json`.

## Ablauf in der Sonntags-Produktion (WOCHE.md, Teil B)

Neu seit 07.12.2026 (Daniel): **ca. 7 heißt „passt“, höchstens 3 Überarbeitungen, gerendert wird erst nach der Textfreigabe.**

1. **Bewerten:** **ein** Agent `persona-check` (Modell haiku, spart Tokens) spielt die fünf Personas nacheinander und schreibt
   `content/KWnn/persona/runde-<N>.json`. Pro Persona fünf Werte von 1 bis 10 (Aufmerksamkeit, Verständnis, Relevanz, Vertrauen, Handlung),
   dazu erste Reaktion, Ausstiegspunkt, Bedenken, was fehlt und ein Verbesserungsvorschlag. Bewertet wird der ganze Post, wie ihn der Kunde sieht:
   Hook, Bildschirmtexte und Caption.
2. **Kalibrierung** (im Prompt, `flowkraft_personas.json`): 7 = passt, 8–10 = trifft genau, 5–6 = etwas Konkretes fehlt, unter 5 nur bei Ärger
   oder Unverständnis. Bei branchenfremden Posts sind die Personas großzügig: Ist der Gedanke auf den eigenen Betrieb übertragbar, gibt es mindestens 7. Der feste ROI-Satz und fehlende Preise werden nicht bestraft.
3. **Hooks:** In Runde 1 wählt jede Persona aus den drei Varianten. Der Sieger wird übernommen, außer er verstößt gegen die Voice.
4. **Auswerten:** `python3 tools/woche/persona.py auswerten content/KWnn` rechnet nach festen Regeln (`regeln` in der JSON):
   - **freigeben:** Ø „Handlung“ aller Personas mindestens 7 **und** die Textprüfung des Prüfers ist ok (`pruefung-text.json`). Keine Einzel-Untergrenze.
   - **überarbeiten:** sonst. Der Copywriter überarbeitet nur diese Posts, geht auf jede Persona unter 7 konkret ein und trägt ein,
     was er geändert hat (`persona/aenderungen.json`). Prüfer und Personas prüfen in der nächsten Runde nur diese Posts.
   - **nicht freigegeben:** nach Runde 1 und 3 Überarbeitungen immer noch nicht frei. Der Post wird **nicht** gerendert und steht rot in der Ampel.
5. **Sperre:** `tools/woche/gate.py` lässt beim Rendern nur freigegebene Posts durch, und nur wenn jeder Bildschirmtext wörtlich in `texte.md` steht.
6. **Content-Ideen:** Die Einwände der Personas landen in `content/ideen.md`.
7. **Für Daniel:** Die Freigabeseite zeigt „Was die Kunden sagen“: Urteil, Ø, je ein Satz pro Persona und was wegen der Personas geändert wurde.

Die Personas sind ein Filter, keine Entscheidung. Voice, Belegpflicht und Daniels Regeln gehen vor.
Ein Persona-Vorschlag, der z. B. eine Zahl erfindet oder Druck macht, wird nicht übernommen.

## Abgleich mit der Realität (monatlich, analyst)

In der ersten Samstags-Analyse jedes Monats legt der `analyst` den Persona-Schnitt der veröffentlichten Posts neben die echten Zahlen
(Reichweite, Speichern, Profilbesuche, „ROI“-Kommentare). Passen hohe Persona-Werte zu guten Posts, kann man den Personas vertrauen.
Wenn nicht, gehört das als Lernpunkt in die Analyse, und die Personas müssen nachgeschärft werden.

## Personas aktuell halten (quartalsweise, Daniel)

Anonymisierte Antworten aus dem KI-ROI-Check (ohne Namen, Firmennamen und Kontaktdaten) pro Branche sammeln. Dann in einer Claude-Sitzung
mit dem Prompt `persona_update_system` aus der JSON die Personas überarbeiten lassen und die Änderungen prüfen, bevor sie übernommen werden.
Echte Kundendaten kommen nie ins Repository.

## Bekannte Schwäche

Drei der fünf Personas sitzen in Kärnten, die Schweiz fehlt noch. Alle fünf sind erfundene Typen, keine echten Personen:
Bis echte ROI-Check-Antworten da sind, sind ihre Urteile begründete Vermutungen.
KW 50 war zu streng (Handlung meist 1–5): branchenfremde Personas, ein zu enger Handlungsbegriff und der feste ROI-Satz drückten die Noten. Seit 07.12.2026 gilt die Kalibrierung oben. Bleiben die Noten trotzdem dauerhaft unter 7, wird die Kalibrierung angepasst, nicht der Schwellenwert.
