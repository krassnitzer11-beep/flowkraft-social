# Status KW 51 (14.–19.12.2026), Produktion So 13.12.2026

## Fertig
- Analyse KW 50 übernommen (Branch claude/analyse-KW50): 0 veröffentlichte Posts, zu wenig Daten.
- Themen (themen.py + Recherche), Plan (Prüfung ok: 1 News-Post, 2 Einwand-Posts), Recherche, Texte.
- Textfreigabe in 3 Runden (Prüfer, ein Persona-Agent, Brand-Voice-Gate, persona.py).
- Design und Rendern nur für das Freigegebene: Do-Reel (Drohnenflug, Navy, 25,7 s) und Storys Di, Mi, Do, Fr (reine Textstorys, ohne Sticker).
- Zernio: 5 Entwürfe (isDraft: true, nichts eingeplant): Facebook Do-Reel + 4 Storys. Instagram: 5 Vorschauen (1 Reel + 4 Storys), absichtlich nicht verbunden. LinkedIn privat und Firmenseite: 0.
- Freigabeseite auf Netlify hochgeladen, Link in freigabe-link.txt (ohne Netlify-Anmeldung HTTP 401, wie in KW 47–50).

## Textfreigabe (Ergebnis)
| Tag | Post | Story | LinkedIn |
|---|---|---|---|
| Mo Karussell „Vor dem Urlaub: Wen rufst du zurück?“ | manuell prüfen (Ø 5,4 → 5,4) | manuell prüfen | – |
| Di Reel „Wo ist der Beleg vom März?“ | manuell prüfen (Ø 5,8 → 5,8) | **frei** (7,4) | privat verworfen (Ø 3,0) |
| Mi Standbild „Jeder Auftrag anders. Der Papierkram gleich.“ | manuell prüfen (Ø 5,4 → 5,6) | **frei** (7,0) | Firmenseite verworfen (Ø 3,0) |
| Do Reel „Die Meldung kam. Das Foto nicht.“ | **frei** (Ø 7,0, Runde 3) | **frei** (7,4) | privat verworfen (Ø 2,8) |
| Fr Standbild „Würde deine Kundin die Fälschung erkennen?“ | manuell prüfen (Ø 5,6 → 5,4) | **frei** (7,0) | – |
| Sa Karussell „Dein nervigster Handgriff, aufs Jahr gerechnet.“ | manuell prüfen (Ø 6,0 → 5,8) | manuell prüfen | – |

„Manuell prüfen“ und „verworfen“ werden laut Regel nicht gerendert. Die Texte stehen vollständig in texte.md, falls du einzelne selbst freigeben willst (dann müssen sie noch gestaltet und gerendert werden).

## Offen / zur Entscheidung für Daniel
- **Persona-Werte bleiben systematisch unter 7**, wie in KW 50. Die Personas begründen niedrige Noten oft mit „andere Branche“, obwohl ihr Bewertungsprompt sagt: übertragbar = mindestens 7. Die LinkedIn-Texte wurden mit „LinkedIn ist nicht mein Kanal“ verworfen (Wolfgang, Sabine, Andrea). Bitte entscheiden: LinkedIn nur von Katrin (und ggf. Harald) bewerten lassen, die Kalibrierung schärfen oder die Schwelle anpassen. So wie jetzt kommt pro Woche kaum etwas durch.
- Storys Di, Mi, Fr sind frei, ihre Feed-Posts nicht. Die Storys funktionieren allein (eigene Frage + ROI), beziehen sich aber thematisch auf den Post des Tages. Bitte beim Freigeben entscheiden.
- Do-Reel (gelb): Station 3 Fließtext nah am rechten Rand, eine Leuchtlinie läuft durch den Text; Titelbild (letztes Bild) zeigt „Mehr ist von Anfang an dabei.“ statt des Hooks. Szenen Sanduhr, Tippen, Kommentarfeld liefen schon in KW 50 (abgewandelt).
- Mo-Post und Sa-Story hatten beim Brand-Voice-Gate „korrigieren“ (Ton 6); nicht mehr korrigiert, weil sie ohnehin auf „manuell prüfen“ stehen.
- Engine geändert (Designer): neue Szene `pflichtliste`; Button und flowkraft.at gehören im Flug zur Schrift-Station (flowkraft.at war rechts angeschnitten); `heroPad` weitet im Flug auch den Rahmen. Mac-Kopie des Skills abgleichen.
- RSS-Quellen in docs/themen/quellen.json sind noch BEISPIEL-Einträge (heise), Mitbewerber-Liste leer, Eventkalender nur Platzhalter.
- Weiter offen aus KW 50: Ist das ein echter Lauf? „flowkraft Freigabe“ in Make ist laut CLAUDE.md aus; Einschalten nur auf dein Ja nach dem Leeren der Warteschlange.
