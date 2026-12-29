// TESTREEL 02 (29.12.2026): Showreel wie eine Profi-Produktion, gleiches Thema wie Testreel 01 (Mo 28.12., KFZ-Werkstatt), keine Musik.
// Engine: skill/flowkraft-motion-skill/engine/testreel-02.html. Texte aus dem freigegebenen Montags-Karussell, höchstens 8 Wörter pro Satz.
// Rendern: python skill/flowkraft-motion-skill/engine/dynamic.py content/test-reel-dynamisch/testreel-02/testreel-02-kfz-werkstatt.js --page testreel-02.html --out <ordner>
// Zeiten in Sekunden vor dem Lesefaktor TS (1,06). sc = Szene (siehe SC in der Engine).
window.REEL = {
  name: 'testreel-02-kfz-werkstatt',
  label: 'Zeitfresser',
  texts: [
    {sc: 1, a: 2.75, z: 7.6, size: 112, segs: [{t: 'KFZ-Werkstatt:', st: 'ol'}, {t: '\n'}, {t: 'Reklamation erst am Nachmittag', st: 'b'}, {t: 'gefunden.', st: 'sc'}]},
    {sc: 3, a: 13.25, z: 18.1, size: 104, num: '01', segs: [{t: 'Die KI liest jede Mail und erkennt die', st: 'b'}, {t: 'Reklamation.', st: 'sc'}]},
    {sc: 4, a: 18.5, z: 22.5, size: 110, num: '02', segs: [{t: 'Sie ordnet Kunde und Kennzeichen', st: 'b'}, {t: 'zu.', st: 'sc'}]},
    {sc: 5, a: 22.8, z: 26.8, size: 110, num: '03', segs: [{t: 'Eine Liste, das Dringende ganz', st: 'b'}, {t: 'oben.', st: 'sc'}]},
    {sc: 6, a: 27.25, z: 30.9, size: 118, segs: [{t: 'Raus geht nichts ohne', st: 'b'}, {t: 'dich.', st: 'sc'}]},
  ],
  folge: [{t: 'Nach dem', st: 'b'}, {t: 'Betriebsurlaub', st: 'b'}, {t: 'sortierst du den ganzen', st: 'b'}, {t: 'Vormittag.', st: 'sc'}],
  nutzen: [{t: 'Beim ersten Kaffee', st: 'b'}, {t: 'steht fest,', st: 'b'}, {t: 'was zuerst', st: 'b'}, {t: 'kommt.', st: 'sc'}],
  tags: ['Terminanfrage', 'Werbung', 'Reklamation'],
  fields: ['Kunde', 'Kennzeichen', 'Anliegen'], file: 'Liste',
  listTitle: ['Deine Liste', 'heute zuerst'], listStart: ['Termine', 'Werbung', 'Reklamation'], listEnd: ['Reklamation', 'Termine', 'Werbung'],
  draft: 'Antwort-Entwurf', button: 'Freigeben',
  end: 37.0,
};
