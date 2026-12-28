// Test-Reel D (28.12.2026): Aufbau wie Daniels Vorbild (x.com/ajith_io), im flowkraft-Stil, Engine showreel.html.
// Thema Mo 28.12. aus KW 53 (KFZ-Werkstatt, Postfach nach dem Urlaub), Texte aus dem freigegebenen Karussell, höchstens 8 Wörter pro Satz.
// Lesepausen pro Szene: (1,2 s + 0,38 s pro Wort, mindestens 3 s) × 1,25 minus die Laufzeit der Szene. [Vorbild-Sekunde, Pause in s]
window.REEL = {
  name: 'dyn-d-kfz-werkstatt',
  label: 'Postfach nach dem Urlaub',
  texts: [
    {segs: [{t: 'KFZ-Werkstatt:', st: 'ol'}, {t: '\n'}, {t: 'Reklamation erst am Nachmittag', st: 'b'}, {t: 'gefunden.', st: 'sc'}]},   // 1 Problem
    null,                                                                                                                      // 2 Satz auf der Fläche
    {segs: [{t: 'KI liest jede Mail und erkennt die', st: 'b'}, {t: 'Reklamation.', st: 'sc'}]},                                // 3 Lösung
    {segs: [{t: 'Eine Liste, das Dringende ganz', st: 'b'}, {t: 'oben.', st: 'sc'}]},                                          // 4
    {segs: [{t: 'Raus geht nichts ohne', st: 'b'}, {t: 'dich.', st: 'sc'}], out: 9.08},                                        // 5 Grenze
    {segs: [{t: 'Kein Sortier-Vormittag', st: 'b'}, {t: 'mehr.', st: 'sc'}]},                                                  // 6 Nutzen
    {segs: [{t: 'Beim ersten Kaffee steht fest, was zuerst', st: 'b'}, {t: 'kommt.', st: 'sc'}], size: 100, out: 12.62},        // 7 Nutzen groß
  ],
  statement: [{t: 'Nach dem', st: 'b'}, {t: 'Betriebsurlaub', st: 'br'}, {t: 'sortierst du den ganzen', st: 'mask'}, {t: 'Vormittag.', st: 'sc'}],
  scanTop: 'DIE KI LIEST MIT',
  scan: ['Neue Mail', 'Terminanfrage', 'Werbung', 'Reklamation'],
  gridLabel: 'DRINGEND ZUERST',
  rings: ['REKLAMATION · KUNDE · KENNZEICHEN · ', 'TERMINANFRAGEN · ANGEBOTE · ', 'LESEN · ERKENNEN · ZUORDNEN · ', 'DAS DRINGENDE ZUERST · '],
  outro: ['FLOWKRAFT.AT', 'BÜROAUTOMATISIERUNG MIT KI'],
  holds: [[1.5, 2.0], [3.42, 3.0], [5.3, 2.8], [6.92, 2.2], [8.95, 1.5], [10.35, 1.7], [12.3, 2.9], [14.3, 1.0]],
};
