# Test-Reels „dynamisch“ (28.12.2026)

Daniel: „Mir passen die Reels so nicht mehr. Halte dich am aktuellen Stil, nur mach es viel dynamischer. Elemente können von oben, links, rechts, unten eingeblendet werden … es soll interaktiver werden. Du belässt mein Design, Schriften, Hintergründe … du nutzt nur den Aufbau, die Übergänge. Mach mir 3 neue Reelbeispiele!“

Vorbilder: 8 Videos von X (Launch- und Showreel-Videos). Übernommen wurde nur der Aufbau: kurze Takte, Text Wort für Wort (aus der Maske, mit Unschärfe, fallend), Karten und Geräte aus allen Richtungen, ein Finger tippt (Anruf, Abspielen, Schalter, Senden), Zähler und Tippen in Echtzeit, Listen sortieren sich, Übergänge per Wischen, F-Ball, Zoom und Blatt von unten, Schluss mit Logo.

Unverändert: Farben, Hintergründe (navy, mist, dark), Wasserzeichen, Open Sans Condensed mit Outline-Wort und Aesthetic-Romance-Schmuckwort, Karten-Look, F-Ball, Töne nur aus Code, keine Musik, kein Voiceover. 4 Takte (Problem, Folge, Lösung, Nutzen), höchstens 8 Wörter, Text steht so lange wie bisher (1,2 s + 0,38 s pro Wort, mal 1,25). Kein ROI-Knopf im Reel.

Technik: neue Engine `skill/flowkraft-motion-skill/engine/dynamic.html` + `dynamic.py` (Reel-Datei mit `window.REEL.build`). Die bisherige `engine.html` bleibt unverändert.

| Reel | Thema (KW 53) | Variante | Übergänge |
|---|---|---|---|
| A `a-baeckerei.js` | Fr: Bäckerei, Bestellungen | navy | Block von rechts, F-Ball, Würfel kippt nach unten |
| B `b-reinigung.js` | Di: Reinigungsfirma, Ausfall | mist | Würfel dreht zur Seite, Block von links, F-Ball |
| C `c-kosmetik.js` | Mi: Kosmetikerin, Mailbox | dark | F-Ball, Block von unten, Zoom ins Schmuckwort |

## A Bäckerei
1. „Bäckerei: Tortenbestellung im WhatsApp, Backstube weiß nichts.“ Handy fährt von rechts herein, Kundin tippt (Punkte), zwei Nachrichten poppen auf; Backstube-Karte kommt von links, bleibt leer, Fragezeichen wackelt.
2. „Abends schreibst du alles für die Backstube ab.“ Chip „Abends“ fällt von oben, drei Bestellzettel fliegen schief herein, Finger tippt jeden an, rechts tippt sich die Backstuben-Liste Zeile für Zeile.
3. „KI liest jede Bestellung und trägt sie ein.“ F-Ball saugt drei Bestellungen von links, rechts und unten ein, Liste fährt von unten hoch, Zeilen kommen von rechts mit Haken, die unklare mit „Du prüfst“.
4. „Morgens liegt die Liste für die Backstube bereit.“ Groß und mittig, Sonne geht auf, Finger schaltet „Liste Backstube“ ein. Schluss: F-Ball rollt herein, Logo.

## B Reinigungsfirma
1. „Reinigungsfirma, 6 Uhr: Mitarbeiterin fällt heute aus.“ Firmenhandy fährt von unten hoch, Uhr springt 05:57 → 06:00, SMS „Fällt heute aus“ fällt von oben; Einsatzplan kommt von rechts, zwei Felder blinken; „Büro Huber offen“, „Kanzlei offen“.
2. „Du telefonierst herum, bis jemand zusagt.“ Blatt von unten, Liste „Wer kann einspringen?“, Finger ruft drei Kolleginnen an, klingelt, „keine Antwort“, „besetzt“, „sagt zu“, Zähler „Anrufe“.
3. „KI schlägt Ersatz vor, du entscheidest.“ Ausfall → F-Ball → Einsatzplan, Vorschlag fährt hoch, „Wartet auf deine Entscheidung“, Finger zögert über „Senden“.
4. „Beim ersten Kaffee prüfst du einen Vorschlag.“ Kaffeetasse mit Dampf, Finger tippt „Senden“ → „Gesendet“. Schluss mit Logo.

## C Kosmetikerin
1. „Kosmetikerin behandelt, Kundinnen sprechen auf die Mailbox.“ Chip „In Behandlung“, Telefon klingelt dreimal, auf dem Handy fallen drei Sprachnachrichten herein, Zähler 1–3.
2. „Abends hörst du jede Nachricht einzeln ab.“ Text fällt Wort für Wort, Finger spielt jede Nachricht ab, Welle läuft voll, Uhr dreht.
3. „Die KI hört ab und schreibt die Eckdaten.“ (gekürzt aus dem Karussell, höchstens 8 Wörter) Wellen fliegen in den F-Ball, Tabelle fährt hoch, Name und Anliegen tippen sich, Unklares gelb markiert.
4. „Am Abend wartet eine Rückrufliste, Terminwünsche ganz vorne.“ Liste sortiert sich: Terminwünsche rutschen nach oben, Finger tippt den ersten Rückruf. Schluss mit Logo.

Offen für Daniel: Länge 30–32 s (durch die Lesezeit-Regel), gefällt die Richtung, welche Übergänge bleiben.

## Block-Übergänge (28.12.2026, zweite Fassung)

Daniel: „kannst du in diesen reels auch übergänge blockartig einbauen. zum Beispiel ist slide 1 ein block der in 3d block slided und slide 2 öffnet“, Vorbild ajith_io („EVERY FRAME ON PURPOSE“).

- `TR.cube(A, B, t, 'y'|'x', dir)`: Würfel. Takt 1 und Takt 2 sind zwei Seiten eines 3D-Blocks, der Block zoomt kurz heraus und dreht zur Seite (`y`) oder kippt nach unten (`x`). Die abgewandte Seite wird dunkler (in mist nur leicht).
- `TR.block(A, B, t, 'right'|'left'|'bottom'|'top')`: Takt 2 fährt als Fläche mit runden Ecken leicht gedreht über Takt 1, wird bildfüllend und eckig, erst dann öffnet sich der Inhalt.
- `TR.zoomWord(A, B, t, wort)`: Die Kamera fährt ins Schmuckwort, dahinter öffnet sich der nächste Takt (wie „ON PURPOSE“ → „OSE.“ im Vorbild).

## D: Aufbau wie das Vorbild, im flowkraft-Stil (28.12.2026)

Daniel: „Du sollst mir so ein Reel genau gleicher Aufbau bauen!“, dann „Bitte schon im Flowkraft stil und gleich ein thema auswählen und einfügen!“
Vorbild x.com/ajith_io: 15 s, 8 Szenen, Schnitte auf 120 BPM. Engine `engine/showreel.html`, Inhalt `d-kfz-werkstatt.js`,
Rendern: `dynamic.py content/test-reel-dynamisch/d-kfz-werkstatt.js --page showreel.html`.
Thema Mo 28.12. (KFZ-Werkstatt, Postfach nach dem Urlaub), Texte aus dem freigegebenen Karussell, höchstens 8 Wörter.
Logo und Etikett oben, Text oben, Grafik darunter. Jede Szene steht so lange, wie die Leseregel verlangt (Bewegung läuft langsam weiter). Rund 35 s.

1. Dunkel: „KFZ-Werkstatt: Reklamation erst am Nachmittag gefunden.“ Mails teilen sich zum Ring, fallen zu einem Punkt zusammen.
2. Der Punkt wird zur blauen Fläche: „NACH DEM [BETRIEBSURLAUB] SORTIERST DU DEN GANZEN Vormittag.“ Kamera schwenkt, Zoom ins Schmuckwort.
3. Dunkel: „KI liest jede Mail und erkennt die Reklamation.“ Auswahlrahmen: Neue Mail → Terminanfrage → Werbung → Reklamation.
4. Mist: „Eine Liste, das Dringende ganz oben.“ Punktkugel wird Raster, die dringenden Punkte wandern in die oberste Reihe, Raster kippt.
5. Navy: „Raus geht nichts ohne dich.“ Punkte werden Kugel, Ring, Wolke, Würfel mit F-Ball, Kamera fliegt durch.
6. Hellblau: „Kein Sortier-Vormittag mehr.“ Gestreifter Schlauch schlingt sich und läuft weiter.
7. Dunkel: „Beim ersten Kaffee steht fest, was zuerst kommt.“ Laufbänder biegen sich zu Ringen um den F-Ball.
8. Mist öffnet sich als Kreis, der F-Ball wird zum F im Logo, flowkraft.at. Kein ROI-Knopf (steht in der Caption).
