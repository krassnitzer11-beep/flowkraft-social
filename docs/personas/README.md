# Persona-Check (nur Social Media)

Drei simulierte Zielkunden lesen die Wochentexte, bevor sie gerendert werden, und geben ihren Senf dazu.
Daniel hat das am 02.12.2026 eingeführt. Hier wird es nur für Social Media genutzt, nicht für Cold Mails, Angebote oder die Landingpage.

| | Werkstatt-Wolfgang | Salon-Sabine | Handwerks-Harald |
|---|---|---|---|
| Betrieb | KFZ-Werkstatt, 12 MA, Villach | Friseursalon, 6 MA, Klagenfurt | Elektro/Installateur, 25 MA, Wolfsberg |
| Größter Schmerz | Telefon, Terminchaos, Abende im Büro | WhatsApp-Anfragen um 22 Uhr, No-Shows | Angebote am Wochenende, Regieberichte |
| Überzeugt durch | Zahl in Euro/Stunden, live sehen | echte Beispiele, Vorher-Nachher | Rechnung, Branchen-Referenz, Förderung |
| Kanal | Facebook, WhatsApp, WKO | Instagram | Facebook, WKO, Messen |

Details, Einwände und Sprache: `flowkraft_personas.json`.

## Ablauf in der Sonntags-Produktion (WOCHE.md, Schritt 3b)

1. **Bewerten:** drei Agenten `persona-check` laufen parallel, je einer pro Persona (`wolfgang`, `sabine`, `harald`).
   Jeder liest `texte.md` und schreibt `content/KWnn/persona/<id>.json`. Pro Persona gibt es fünf Werte von 1 bis 10
   (Aufmerksamkeit, Verständnis, Relevanz, Vertrauen, Handlung), dazu erste Reaktion, Ausstiegspunkt, Bedenken, was fehlt und einen Verbesserungsvorschlag.
2. **Hooks:** Jede Persona wählt aus den drei Hook-Varianten. Der Sieger wird übernommen, außer er verstößt gegen die Voice (dann entscheidet der Manager und schreibt warum).
3. **Auswerten:** `python3 tools/woche/persona.py auswerten content/KWnn` rechnet das Urteil pro Post nach festen Regeln:
   - **freigeben:** Schnitt „Handlung“ mindestens 7 und keine Persona unter 5
   - **überarbeiten:** dazwischen. Der Copywriter überarbeitet **einmal** nach den Vorschlägen, die Personas prüfen ein zweites Mal (Runde 2). Ist der Post danach noch nicht frei, geht er markiert an Daniel.
   - **verwerfen:** Schnitt unter 4. Der Post wird so nicht gebaut: Der Manager ersetzt ihn durch ein anderes Thema, oder er steht rot in der Ampel.
4. **Content-Ideen:** Die Einwände der Personas landen in `content/ideen.md`. Einwände sind die besten Post-Themen.
5. **Für Daniel:** Die Freigabeseite zeigt „Was die Kunden sagen“, mit dem Urteil und je einem Satz pro Persona. Der Prüfer übernimmt das Persona-Urteil in die Ampel.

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

Alle drei Personas sitzen in Kärnten. Die Zielgruppe ist aber der ganze DACH-Raum mit 1 bis 50 Mitarbeitern.
Ein Ein-Personen-Betrieb und ein Betrieb aus Deutschland oder der Schweiz fehlen noch.
