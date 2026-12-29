// TESTREEL 01 (freigegeben von Daniel 29.12.2026). Engine: skill/flowkraft-motion-skill/engine/testreel-01.html (eingefrorene Kopie von showreel.html).
// Rendern: python skill/flowkraft-motion-skill/engine/dynamic.py content/test-reel-dynamisch/testreel-01/testreel-01-kfz-werkstatt.js --page testreel-01.html --out <ordner>
// Test-Reel D (28.12.2026): Aufbau wie Daniels Vorbild (x.com/ajith_io), im flowkraft-Stil, Engine showreel.html.
// Vierte Fassung (Daniel): Hook mit den Effekten der Folge-Fläche, Schrift breiter als das Bild, Kamera zoomt hinein und schwenkt; Hook schrumpft weich auf die Kachel-Slide; Schluss gerade.
// Dritte Fassung (Daniel): großer Hook wie die Folge-Fläche, dann herauszoomen; ohne Klammern, mehr Schweben; kein Rahmen bei 01; Laptop bei 03; Nutzen groß zum Schluss, ohne Ringe und Logo-Schluss.
// Zweite Fassung nach Daniel („das hellblaue ist nicht mein stil, die icons auch nicht, der schlauch auch nicht“): Grafiken aus dem
// Montags-Karussell (Kacheln E-Mail/Anhang, Umschlag mit Scan und Schild, Feldkarte, Rangliste, Vorher/Nachher), nur Daniels Hintergründe.
// Thema Mo 28.12. aus KW 53 (KFZ-Werkstatt), Texte aus dem freigegebenen Karussell, höchstens 8 Wörter pro Satz.
// Lesepausen: (1,2 s + 0,38 s pro Wort, mindestens 3 s) × 1,25 minus Laufzeit der Szene. [Vorbild-Sekunde, Pause in s]
window.REEL = {
  name: 'testreel-01-kfz-werkstatt',
  label: 'Zeitfresser',
  texts: [
    null,                                                                                                                                   // Problem: der große Hook schrumpft hierher (hookBig)
    null,                                                                                                                                   // Folge (Fläche)
    {num: '01', segs: [{t: 'Die KI liest jede Mail und erkennt die', st: 'b'}, {t: 'Reklamation.', st: 'sc'}], size: 118},                   // Lösung
    {num: '02', segs: [{t: 'Sie ordnet Kunde und Kennzeichen', st: 'b'}, {t: 'zu.', st: 'sc'}], size: 118},
    {num: '03', segs: [{t: 'Eine Liste, das Dringende ganz', st: 'b'}, {t: 'oben.', st: 'sc'}], size: 118, out: 9.08},
    {segs: [{t: 'Du arbeitest eine Liste ab statt einen', st: 'b'}, {t: 'Stapel.', st: 'sc'}], size: 118, out: 11.0},                      // Nutzen
    null,                                                                                                                                   // Nutzen groß (nutzenBig)
  ],
  hookBig: [{t: 'KFZ-Werkstatt:', st: 'ol'}, {t: 'Reklamation erst', st: 'b'}, {t: 'am Nachmittag', st: 'b'}, {t: 'gefunden.', st: 'sc'}],
  nutzenBig: [{t: 'Beim ersten Kaffee', st: 'b'}, {t: 'steht fest,', st: 'b'}, {t: 'was zuerst', st: 'b'}, {t: 'kommt.', st: 'sc'}],
  statement: [{t: 'Nach dem', st: 'b'}, {t: 'Betriebsurlaub', st: 'br'}, {t: 'sortierst du den ganzen', st: 'mask'}, {t: 'Vormittag.', st: 'sc'}],
  scan: ['', 'Terminanfrage', 'Werbung', 'Reklamation'],
  fields: ['Kunde', 'Kennzeichen', 'Anliegen'], file: 'Liste',
  listTitle: ['Deine Liste', 'heute zuerst'], listStart: ['Termine', 'Werbung', 'Reklamation'], listEnd: ['Reklamation', 'Termine', 'Werbung'],
  before: ['Vorher', 'Mails sortieren', 'Reklamation suchen', 'Kunden zuordnen'], after: 'Nachher: Liste abarbeiten',
  holds: [[-.5, 3.4], [1.5, 1.6], [3.42, 3.0], [5.3, 2.8], [6.92, 2.2], [8.95, 1.9], [10.6, 3.2], [12.3, 3.6]],
};
