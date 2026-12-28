// Test-Reel D (28.12.2026): Aufbau wie Daniels Vorbild (x.com/ajith_io), im flowkraft-Stil, Engine showreel.html.
// Zweite Fassung nach Daniel („das hellblaue ist nicht mein stil, die icons auch nicht, der schlauch auch nicht“): Grafiken aus dem
// Montags-Karussell (Kacheln E-Mail/Anhang, Umschlag mit Scan und Schild, Feldkarte, Rangliste, Vorher/Nachher), nur Daniels Hintergründe.
// Thema Mo 28.12. aus KW 53 (KFZ-Werkstatt), Texte aus dem freigegebenen Karussell, höchstens 8 Wörter pro Satz.
// Lesepausen: (1,2 s + 0,38 s pro Wort, mindestens 3 s) × 1,25 minus Laufzeit der Szene. [Vorbild-Sekunde, Pause in s]
window.REEL = {
  name: 'dyn-d-kfz-werkstatt',
  label: 'Zeitfresser',
  texts: [
    {segs: [{t: 'KFZ-Werkstatt:', st: 'ol'}, {t: '\n'}, {t: 'Reklamation erst am Nachmittag', st: 'b'}, {t: 'gefunden.', st: 'sc'}], size: 124},   // Problem
    null,                                                                                                                                   // Folge (Fläche)
    {num: '01', segs: [{t: 'Die KI liest jede Mail und erkennt die', st: 'b'}, {t: 'Reklamation.', st: 'sc'}], size: 100},                   // Lösung
    {num: '02', segs: [{t: 'Sie ordnet Kunde und Kennzeichen', st: 'b'}, {t: 'zu.', st: 'sc'}], size: 100},
    {num: '03', segs: [{t: 'Eine Liste, das Dringende ganz', st: 'b'}, {t: 'oben.', st: 'sc'}], size: 100, out: 9.08},
    {segs: [{t: 'Du arbeitest eine Liste ab statt einen', st: 'b'}, {t: 'Stapel.', st: 'sc'}], size: 100, out: 11.0},                      // Nutzen
    {segs: [{t: 'Beim ersten Kaffee steht fest, was zuerst', st: 'b'}, {t: 'kommt.', st: 'sc'}], size: 104, out: 12.62},                  // Nutzen groß
  ],
  statement: [{t: 'Nach dem', st: 'b'}, {t: 'Betriebsurlaub', st: 'br'}, {t: 'sortierst du den ganzen', st: 'mask'}, {t: 'Vormittag.', st: 'sc'}],
  scan: ['', 'Terminanfrage', 'Werbung', 'Reklamation'],
  fields: ['Kunde', 'Kennzeichen', 'Anliegen'], file: 'Liste',
  listTitle: ['Deine Liste', 'heute zuerst'], listStart: ['Termine', 'Werbung', 'Reklamation'], listEnd: ['Reklamation', 'Termine', 'Werbung'],
  before: ['Vorher', 'Mails sortieren', 'Reklamation suchen', 'Kunden zuordnen'], after: 'Nachher: Liste abarbeiten',
  rings: ['REKLAMATION · KUNDE · KENNZEICHEN · ', 'TERMINANFRAGEN · ANGEBOTE · ', 'LESEN · ERKENNEN · ZUORDNEN · ', 'DAS DRINGENDE ZUERST · '],
  outro: ['FLOWKRAFT.AT', 'BÜROAUTOMATISIERUNG MIT KI'],
  holds: [[1.5, 2.0], [3.42, 3.0], [5.3, 2.8], [6.92, 2.2], [8.95, 1.9], [10.6, 3.2], [12.3, 2.9], [14.3, 1.0]],
};
