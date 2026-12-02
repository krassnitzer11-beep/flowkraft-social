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

## Ablauf in der Sonntags-Produktion (WOCHE.md, Schritt 3b)

1. **Bewerten:** fünf Agenten `persona-check` laufen parallel, je einer pro Persona (`wolfgang`, `sabine`, `harald`, `andrea`, `katrin`).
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

Drei der fünf Personas sitzen in Kärnten, die Schweiz fehlt noch. Alle fünf sind erfundene Typen, keine echten Personen:
Bis echte ROI-Check-Antworten da sind, sind ihre Urteile begründete Vermutungen.
Mit fünf Personas ist „keine Persona unter 5“ strenger als mit drei. Posts, die nur Betriebe mit Team ansprechen, landen deshalb öfter auf „überarbeiten“. Das ist so gewollt.
