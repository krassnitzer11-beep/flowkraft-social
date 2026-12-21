// 21.12.2026 (Daniel: Slide 1 nicht aussagekräftig): Hook nennt jetzt Betrieb, Uhrzeit, Kanal und Problem.
// Mo 21.12. · Karussell · Säule 1 Zeitfresser · Navy · Texte wörtlich aus texte.md „## Mo 21.12.“
// Szenen wie in texte.md: chaos, none, mailscan, faecher, feierabend, none.
// Hinweis: chaos, mailscan, faecher und feierabend liefen auch in KW 51; für Nachrichten-Flut, Erkennen, Vorsortieren und Feierabend
// gibt es keine passendere Szene (die freien pin, ranking, team, datenweg, sterne zeigen etwas anderes).
// Hook: first: 'text', damit die Schrift vor der Szene steht (ganz ab Bild 1 geht nicht: Karussell-Videos starten leer, SKILL.md „Kein Loop“).
// Slide 2: Die Fragen stehen als Fließtext; ein Ein- und Wieder-Eintippen kann die Szene `none` nicht, der Text baut sich normal auf.
window.POST = {
  name: 'kw52-mo-salonfragen', theme: 'navy', label: 'ZEITFRESSER',
  slides: [
    { hook: true, first: 'text', layout: 'top', size: 140, outline: '22 Uhr:', title: 'Salonkundinnen fragen per WhatsApp', script: 'Preise.',
      scene: 'chaos', props: { a: 'WA', aLabel: 'WhatsApp', b: 'IG', bLabel: 'Instagram', count: false, badge: false } },
    { layout: 'center', middle: true, title: 'Du sitzt bis 22 Uhr am Handy und tippst dieselben', script: 'Antworten.',
      p: 'Was kosten Strähnen? Vor Silvester noch was frei?', scene: 'none' },
    { layout: 'side', num: '01', size: 104, dy: -40, sceneScale: .85, title: 'Die KI liest jede Nachricht und antwortet aus deiner', script: 'Preisliste.',
      p: 'Was sie antworten darf, legst du fest.', scene: 'mailscan', props: { tag: 'Preisfrage', scans: 1 } },
    { layout: 'bottom', num: '02', size: 94, dy: -115, sceneScale: .72, title: 'Terminwünsche sammelt die KI mit Leistung und', script: 'Wunschzeit.',
      p: 'Vergeben wird nichts. Bestätigen tust du.', scene: 'faecher',
      props: { trays: ['Beantwortet', 'Terminwunsch', 'Für dich'], hot: 1, inbox: 'Eingang' } },
    { layout: 'side', title: 'Am Abend bleibt das Handy liegen. Du hast', script: 'Feierabend.',
      p: 'Morgens bestätigst du alle Terminwünsche in einem Durchgang.', scene: 'feierabend' },
    { layout: 'center', middle: true, title: 'Lohnt sich das für deinen', script: 'Salon?',
      p: 'Der KI-ROI-Check fragt deine eigenen Zahlen ab.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
