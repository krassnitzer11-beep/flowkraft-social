# Szenen

Alle Szenen laufen in Navy, Dunkel und Mist. `Layout` ist das Layout, für das die Szene positioniert ist; mit `dy` und `sceneScale` lässt sie sich anpassen. Alle `props` sind optional.

| Szene | Passt zu | Layout | props (Standard) |
|---|---|---|---|
| `chaos` | Überlastung, viele Anfragen: Nachrichten schießen hoch, Zähler bis 99+, dann Ruhe | top | `a` '@', `aLabel` 'E-Mail', `b` 'WA', `bLabel` 'WhatsApp', `count` (false = ohne Zähler, nur Haken) |
| `calculator` | Rechnen, ROI, Schritte: Tasten, dann drei Bausteine | bottom | `steps` ['Finden','Umsetzen','Betreuen'] |
| `clock` | Zeit, Zeitfresser: Zeiger rasen, Stück wird gefressen, Münzen | side | `coin` '€' |
| `flowpanel` | Prozess, Workflow: Homepage-Panel mit Kacheln und Linien (2 bis 5 Knoten) | stack | `nodes` [[icon, label], …]; der F-Hub ist immer der zweite Knoten, dort `null` als Icon (an anderer Stelle bricht das Rendern ab); `status` 'Läuft automatisch' |
| `pin` | Regional, persönlich: Pin mit F auf Punktraster | center | `tag` 'Kärnten', `icon` 'user' |
| `comment` | CTA mit Kommentar-Wort: wird getippt, DM kommt zurück (auch: Weiterleiten) | stack | `word`, `title` 'Kurzguide', `sub` 'KMU.DIGITAL', `icon` 'invoice' |
| `hourglass` | Zeitverlust als Hook: Sanduhr und Zähler | bottom | `value` 40, `unit` 'h', `text` (statt Zähler, z. B. 'Offen') |
| `yeargrid` | Hochrechnung: 240 Kästchen füllen sich | bottom | `title`, `value`, `unit`, `note`; `split` (Anteil Farbe 1, Rest Farbe 2) + `legend` [2 Texte] |
| `retype` | Doppelte Arbeit: links steht es, rechts wird es getippt | stack | `left` 'Anfrage', `right` 'System', `messy` (links schief/verwischt), `checks` (rechts Haken) |
| `calendar` | Termine, Handarbeit: Kalender und drei Mails | center | `items` (3 Texte), `itemIcon` 'mail', `hot` [6,12,17] (Felder 0–19) |
| `pile` | Unordnung, Suche: Papierstapel, Lupe, Ordner | side | `folder` 'Projekt' |
| `ranking` | Top 3, Vergleich: drei Balken wachsen | stack | `title`, `right`, `bars` [92, 66, 44] |
| `dochub` | Dokument geht an den Agenten; Slide-Feld `chips` nutzen (bis 4) | bottom | keine |
| `beforeafter` | Vorher/Nachher: Aufgaben werden gestrichen | stack | `before` (3), `leftTitle`, `rightTitle` |
| `mailscan` | Eingang erkannt: Umschlag, Scan, Schild | side | `tag` 'Rechnung ✓', `scans` 1 |
| `extract` | Daten auslesen: Scan, Felder, Dateiname tippt sich | stack | `fields` (3), `file` |
| `folders` | Ablage, Weitergabe: Dokument fällt in den Ordner | center | `out` 'Buchhaltung' |
| `roiform` | Rechner als CTA: drei Felder, Ergebnis; mit `value` auch als Formular ohne Euro (z. B. Meldung) | stack | `title`, `fields` (3), `result`, `value` |
| `feierabend` (KW 48) | Abendbüro, Feierabend: Schreibtischlampe brennt, Uhr läuft; Ball hält die Uhr an, Schalter macht das Licht aus | side | keine |
| `team` (KW 48) | Mitsprache, Team: sechs Figuren am Tisch, Zettel kommt in die Mitte, Linien zu allen, Haken | bottom | `icon` (Figur), `seats` [[x,y], …] |
| `waechter` (KW 48) | Überwachung, Stillstand: Ablauf-Linie, ein Punkt bleibt grau, Auge öffnet sich und schaut hin | top | `steps` 5, `gap` 3 (Index des grauen Punkts) |
| `zuerst` (KW 48) | Wer erfährt es zuerst: Zeitachse, Meldung mit Glocke kommt bei dir an, zweite Station bleibt leer/gestrichen | stack | `a` 'Du', `b` 'Kunde', `icon` (Glocke) |
| `datenweg` (KW 49) | Datenweg, Datenschutz: ein Blatt wandert von Station zu Station, an der letzten steht ein Fragezeichen, das Blatt bleibt davor stehen | top | `stations` [[icon, label], [icon, label], [null, label]] (null = gestrichelte Station mit „?“) |
| `sterne` (KW 49) | Bewertungen, Feedback: Karte mit Kundenaussage, fünf leere Sterne, leeres Eingabefeld mit Cursor | bottom | `say` 'Passt super, danke!', `icon` (Kunde), `field` 'Bewertung schreiben …' |
| `waage` (KW 49) | Abwägen, Kosten gegen Nutzen: Balkenwaage, der Ball stößt beide Schalen an, sie pendelt weiter (keine Zahl) | center | `left` 'Kosten', `right` 'Zeit' |
| `faecher` (KW 50) | Vorsortieren, Eingang aufteilen: Eingang oben rechts, drei Briefe fliegen in drei beschriftete Fächer, das Fach `hot` hebt sich und leuchtet (kein Haken: sortiert ist nicht erledigt) | side | `trays` ['Heute','Diese Woche','Kann warten'], `hot` 0, `inbox` 'Eingang' |
| `pflichtliste` (KW 51) | Feste Liste, Pflichtangaben: Karte mit bis zu drei Zeilen (eigenes Icon + Wort), der Ball trifft Zeile für Zeile, sie bekommen einen Haken; die Zeile `gap` bleibt gestrichelt grau mit Pille „Fehlt noch“, die pulsiert | stack (im Flug: bottom mit dy -330) | `items` [[icon, label] ×3], `gap` (Index, Standard letzte), `missing` 'Fehlt noch', `title` (optional, Kopfzeile) |
| `abgleich` (KW 52) | Vergleich, Prüfen gegen Vorgabe (Rechnung gegen Bestellung): Karte mit bis zu drei Zeilen (eigenes Icon + Wort), je zwei Wertfelder ohne Zahlen; der Ball trifft Zeile für Zeile, gleiche Felder bekommen „=“ und Haken, die Zeile `gap` bekommt „≠“, ein anders langes gestricheltes Feld und die Pille `missing`, die pulsiert | top (Standbild KW 52: `dy: 70`) | `items` [[icon, label] ×3], `gap` (Index, Standard letzte), `missing` 'Weicht ab', `title` (optional, Kopfzeile) |
| `none` | Reine Textslide | beliebig | keine |

Erweiterungen KW 49 (alle optional, alte Posts unverändert): `hourglass` mit längerem `text` (> 7 Zeichen) wird kleiner und zweizeilig · `calculator` `blank: true` (Display ohne Zahlen, am Ende nur Haken) · `ranking` `labels` [3 Texte] im Balken · `zuerst` `reach: true` + `iconB` (deine Freigabe schickt es, es kommt beim Zweiten an, nichts gestrichen) · `chaos` `badge: false` (ganz ohne Zähler/Haken). · `dochub` `sources` [3 Texte] (Programme als Chips in der Szene, jeder mit eigener Linie zum selben Blatt; statt Slide-`chips` mit Pfeilen) · `beforeafter` `before` mit 2 Punkten, `fade` (Standard .78, kleiner = gestrichene Punkte bleiben lesbar) · `calendar` `months: true` (Monatsraster 1–12 statt Mo–Fr, `head` Überschrift; `hot` dann Monatsindex 0–11) · `roiform` Feldnamen über 12 Zeichen werden kleiner gesetzt · Slide-Feld `heroPad` (px, nur Drohnenflug): Szenenbereich seitlich erweitern, damit breite Szenen mittig im Blick stehen (KW 49 Di, flowpanel mit `sceneScale: .68`).

Erweiterungen KW 50 (alle optional, alte Posts unverändert): `waage` `leftIcon`/`rightIcon` (eigenes SVG im 24er-Raster in runder Schale statt Münzen/Uhren), `still: true` (pendelt nicht nach, steht am Ende waagrecht; ohne Drehung um die Hochachse, damit der Balken im Standbild nicht schief wirkt) · `yeargrid` `cells` + `cols` (eigene Kästchenzahl, z. B. 33 = 3 Fahrten × 11 Monate; Kästchen werden größer) · `folders` `labels` [3 Texte] (Beschriftung auf den Ordnern) · `retype` `erase: true` (rechts wird getippt und wieder gelöscht, ein Rest und der Cursor bleiben; bei `clean` steht der Cursor fest) · Drohnenflug-Fix: `extract`, `ranking`, `roiform`, `beforeafter`, `zuerst` zeigen ihr Panel jetzt auch dann, wenn die Szene vor der Schrift kommt (Ebene „hero“ im Flug; vorher blieb die Station leer). Karussell-Zeitablauf unverändert. · Hinweis Flug: `ranking` wird nur um die Balken-Treffer gerahmt und links angeschnitten, im Reel besser meiden · `chaos` `a`/`b` und `clock` `coin` nehmen auch SVG-Markup statt Text (z. B. `'<svg viewBox="0 0 24 24" width="132" …>…</svg>'`, bei `coin` `width="1em"`).

Erweiterung KW 53: `yeargrid` `value` darf Text sein (z. B. `'1.440'`): gezählt wird mit der Zahl ohne Tausenderpunkt, angezeigt mit Tausenderpunkt. Zahl als `value` bleibt wie bisher.

Erweiterungen KW 51: neue Szene `pflichtliste` · Drohnenflug: Slide-Feld `heroPad` weitet jetzt auch den Rahmen um die Ball-Treffer (vorher nur den Szenenbereich); nötig, wenn die Treffer eng beieinander liegen (pflichtliste, comment), sonst steht die Szene im Flug links angeschnitten · Drohnenflug: Knopf (`cta`) und flowkraft.at zählen zur Schrift-Station, damit sie rechts nicht angeschnitten sind · Hinweis Flug: Bei `stack` mit `p` umschließt der Text die Szene, der Flug findet keinen Szenenrahmen (Station leer bzw. abgeschnitten); für Reel-Stationen mit `p` lieber `bottom` oder `top`, wenn der Text als ein Block steht.

Erweiterungen KW 52: neue Szene `abgleich` · `folders` mit langem `out` (über 14 Zeichen, z. B. „Tagesordnung-Entwurf“) bekommt automatisch eine breitere, einzeilige Pille.

Erweiterungen KW 52 (Di/Mi, alle optional, alte Posts unverändert): `clock` `coins: false` (Uhr ohne Münzen) · `zuerst` `msg` (nur mit `reach: true`: Sprechblase über der zweiten Kachel, z. B. 'Dein Auto ist fertig') · Drohnenflug: Outline-Wörter werden auf die Engine-Breite gestaucht (vorher klebten sie am nächsten Wort, „Hausverwaltungim“) · Drohnenflug: endet das Reel auf einer Schrift-Station (letzte Station ohne Szene), weicht der Ball nach unten aus statt in die Zeile darüber.

Korrekturrunde KW 52 (alle optional, alte Posts unverändert): `chaos` mit `count: false` zeigt am Ende einen Haken; auf Problem-Slides `badge: false` dazu setzen (kein „erledigt“) · `flowpanel` `labInk: true` (Beschriftung dunkel und kräftig, am Handy lesbar) · Slide-Feld `lh` (Zeilenabstand der Headline, Standard .98; z. B. 1.1, wenn Unterlängen die nächste Zeile berühren) · Slide-Feld `scriptBreak: true` (Zeilenumbruch statt Leerzeichen vor dem Schmuckwort; erlaubt eine Trennung wie title „… Strähnen-“, script „Preisen.“, Zeichenfolge bleibt gleich) · Slide-Feld `tall: {…}` (Layout-Felder wie `middle`, `dy`, `sceneScale` nur für 9:16 bzw. den Drohnenflug; die 4:5-Fassung bleibt unberührt) · Drohnenflug: Slide-Feld `row: false` (breites Panel bleibt eine Station statt in Einzelstationen zerlegt zu werden, darf dann größer skaliert sein) und `hitPad` (Rand um die Ball-Treffer, Standard 310; kleiner = Szene füllt das Bild mehr) · Karussell: letzte Slide ohne `cta` zeigt „n / n“ ohne Wisch-Pfeil.

Hinweis Layout: `stack` ohne `p` setzt die Headline in die Mitte (Flex-Verteilung). Für Reel-Stationen ohne Fließtext lieber `top`, `bottom`, `side` oder `center`.

Ist die Headline lang (3 Zeilen und mehr), bei `stack` Szenen mit `dy` nach unten schieben oder `size` senken, und im Kontrollbild prüfen.

## Icons (Namen für `nodes` und `icon`)

mail, chat, crm, bot, calc, invoice, user, send, check, clock, calendar, phone, search, file, folder, zap, database, chart, euro, globe, shield, wrench, home.

Eigenes Icon: SVG-Inhalt im 24er-Raster als String. Fremde Marken nicht als Logo nachzeichnen, sondern Kürzel-Chips wie „WA“ verwenden.
