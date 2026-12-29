// Mo 28.12. · Karussell · Säule 1 Zeitfresser · Dunkel · Texte wörtlich aus texte.md „## Mo 28.12.“ (Runde 4)
// Szenen wie in texte.md: chaos (count/badge false), none, mailscan, extract, faecher, beforeafter, none.
// Keine davon läuft sonst in KW 53 (Mi: none, clock, pin, pflichtliste, zuerst, folders, feierabend; Sa: yeargrid; Do: dochub).
// Hinweis: chaos, mailscan, faecher liefen auch in KW 52 (Mo). Für Mail-Flut, Erkennen und Vorsortieren gibt es keine passendere
// freie Szene; texte.md legt sie fest.
// Eigenes Icon (24er-Raster): Büroklammer für „Anhang“ in chaos (zweite Kachel), statt eines Kürzel-Chips.
// Hook: first: 'text', die Schrift steht vor der Szene (Karussell-Videos starten leer, SKILL.md „Kein Loop“).
// Slide 2: Die Begriffe stehen als Fließtext; ein Eintippen einzelner Wörter kann `none` nicht, der Text baut sich normal auf.
const I_ANHANG = '<svg viewBox="0 0 24 24" width="132" height="132" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/></svg>';
window.POST = {
  name: 'kw53-mo-postfach', theme: 'dark', label: 'ZEITFRESSER',
  slides: [
    { hook: true, first: 'text', layout: 'top', size: 130, outline: 'KFZ-Werkstatt:', title: 'Reklamation erst am Nachmittag', script: 'gefunden.',
      scene: 'chaos', props: { a: '@', aLabel: 'E-Mail', b: I_ANHANG, bLabel: 'Anhang', count: false, badge: false } },
    { layout: 'center', middle: true, title: 'Nach dem Betriebsurlaub sortierst du den ganzen', script: 'Vormittag.',
      p: 'Im Postfach: Terminanfragen, Lieferantenangebote, Werbung, irgendwo die Reklamation.', scene: 'none' },
    { layout: 'side', num: '01', size: 104, dy: -40, sceneScale: .85, title: 'Die KI liest jede Mail und erkennt die', script: 'Reklamation.',
      p: 'Einmal für dein Postfach eingerichtet. Raus geht nichts ohne dich.', scene: 'mailscan', props: { tag: 'Reklamation', scans: 1 } },
    { layout: 'stack', num: '02', size: 100, dy: 70, title: 'Sie ordnet Kunde und Kennzeichen zu, ein Satz pro', script: 'Mail.',
      p: 'Fehlt das Kennzeichen, bleibt das Feld leer.', scene: 'extract', props: { fields: ['Kunde', 'Kennzeichen', 'Anliegen'], file: 'Liste' } },
    { layout: 'bottom', num: '03', size: 100, dy: -330, title: 'Alles landet auf einer Liste, das Dringende ganz', script: 'oben.',
      scene: 'ranking', props: { title: 'Deine Liste', right: 'heute zuerst', bars: [96, 62, 28], labels: ['Reklamation', 'Termine', 'Werbung'] } },   // Prüfer 28.12.: statt Fächer (wie KW 52) die Liste mit dem Dringenden oben, kein leerer Postfach-Kasten
    { layout: 'top', size: 92, dy: 120, title: 'Beim ersten Kaffee steht fest, was zuerst kommt. Du arbeitest eine Liste ab statt einen', script: 'Stapel.',
      scene: 'beforeafter', props: { before: ['Mails sortieren', 'Reklamation suchen', 'Kunden zuordnen'], rightTitle: 'Nachher: Liste abarbeiten' } },
    { layout: 'center', middle: true, title: 'Wie viel Vormittag kostet dich dein', script: 'Postfach?',
      p: 'Der KI-ROI-Check rechnet mit deinen Zahlen.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
