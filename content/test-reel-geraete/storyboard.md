# Test-Reel „Handy und Tablet im Drohnenflug“ · Storyboard

**Status:** Vorschlag, noch nichts gebaut oder gerendert. Nur ein Test, kein Post der Woche.

## Idee

Der Drohnenflug folgt den Lichtlinien wie im Header von flowkraft.at. An jeder Station steht ein echtes Gerät: links ein Handy mit dem WhatsApp-Chat der Kundin, rechts ein Tablet mit der Backstuben-Liste. Man sieht, wie die Bestellung vom Handy aufs Tablet wandert. Das ist derselbe Gedanke wie „Reifenwechsel? Gebucht.“ im Header, nur für einen anderen Betrieb.

- **Thema aus KW 53:** Freitag, die Bäckerei mit der Tortenbestellung im WhatsApp. Es passt am besten zu Handy plus Tablet, und die Texte sind schon freigegeben (Fr-Reel).
- **Format:** 9:16, 1080 × 1920, Theme navy wie der Header. Drohnenflug mit `flight.py`, Stillstand an jeder Station, bis man lesen kann.
- **Geräte:** gerade, nicht schief, und nie angeschnitten. Die Tiefe kommt nur vom Flug selbst.

## Feste Zonen gegen Überlappungen (9:16)

| Zone | Höhe (px) | Inhalt |
|---|---|---|
| A | 0–220 | frei (Instagram-Kopfzeile) |
| B | 260–720 | Text der Station, höchstens 3 Zeilen |
| C | 800–1600 | Geräte, mindestens 80 px Abstand zum Text |
| D | 1600–1920 | frei (Instagram-Bedienleiste, F-Ball in Ruhe) |

- Text und Gerät berühren sich nie.
- Handy und Tablet stehen nebeneinander mit mindestens 40 px Lücke und überdecken sich nicht.
- Hinweiskarten (wie „Neue WhatsApp-Nachricht“) liegen **innerhalb** des Tablets, nie halb darüber.

## Stationen

### 0 · Anflug (ca. 1,5 s, ohne Text)
Die Kamera fliegt den Lichtlinien entlang auf das Handy zu. Der F-Ball führt.

### 1 · Problem (Hook, ca. 4,5 s)
- **Text (Zone B):** „Bäckerei: Tortenbestellung im WhatsApp, Backstube weiß nichts.“
- **Bild (Zone C), nur das Handy, mittig:**
  - Kopfzeile „Bäckerei · WhatsApp“, 07:12.
  - Die Nachricht der Kundin erscheint: „Hallo! 1 Sachertorte, 12 Stück, Abholung Samstag 10 Uhr?“
  - Daneben ein kleines Fragezeichen-Feld „Backstube“, abgesetzt und mit Lücke zum Handy.

### 2 · Folge (ca. 4,5 s)
- **Text:** „Abends schreibst du alles für die Backstube ab.“
- **Bild:** links das Handy mit 3 Chats untereinander, rechts das Tablet „Backstuben-Liste“.
  - Auf dem Tablet füllt sich eine Zeile langsam von Hand, Buchstabe für Buchstabe.
  - Eine kleine Uhr zeigt 21:40.

### 3 · Lösung (ca. 5 s)
- **Text:** „KI liest jede Bestellung und trägt sie ein.“
- **Bild:** dieselben zwei Geräte.
  - Der F-Ball holt die Nachricht vom Handy und legt sie aufs Tablet.
  - Die Zeile „Sachertorte · 1 · Sa 10:00“ erscheint mit dem Haken „eingetragen“.
  - Danach kommen zwei weitere Zeilen schneller dazu.

### 4 · Nutzen (ca. 4 s)
- **Text, groß:** „Morgens liegt die Liste für die Backstube bereit.“
- **Bild:** nur das Tablet, mittig.
  - Kopfzeile „Backstuben-Liste · Freitag 06:00“, 4 Zeilen, alle mit Haken.
- Kein ROI-Knopf, der ROI-Schritt steht in der Caption.

**Länge:** gesamt etwa 20–22 Sekunden. Ton nur aus Code: ein Plopp pro neuer Nachricht, ein Klick pro eingetragener Zeile.

## Beispieldaten
Alle Daten sind erfunden und klar als Beispiel gedacht: keine echten Namen, keine Preise, keine Kundenstimme. Die Kundin heißt im Chat nur „Kundin“.

## Ablauf ab hier
1. Du gibst das Storyboard frei oder änderst es.
2. Ich baue die Szene „Handy + Tablet“ in der Engine.
3. Du bekommst Testbilder: pro Station ein Standbild, jedes mit eingezeichneten Zonen geprüft.
4. Erst nach deinem Ok rendere ich das Reel.
