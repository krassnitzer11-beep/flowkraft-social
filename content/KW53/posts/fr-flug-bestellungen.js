// Fr 01.01. · ZUSÄTZLICHES Drohnen-Reel (flight.py split), Design wie KW 48–50, weicher Flug (tempo: 'fluss'), ruhiger Neujahrs-Ton.
// Texte wörtlich wie das Slide-Reel (texte.md „## Fr 01.01.“). Letzte Station Nutzen groß, kein Button.
window.POST = {
  name: 'kw53-fr-flug', theme: 'navy', depth: .04, label: 'VORHER / NACHHER', tempo: 'fluss',
  slides: [
    { hook: true, first: 'text', layout: 'center', size: 120, outline: 'Bäckerei:', title: 'Tortenbestellung im WhatsApp, Backstube weiß', script: 'nichts.',
      scene: 'datenweg', props: { stations: [['chat', 'Bestellung'], ['home', 'Laden'], [null, 'Backstube']] }, dy: -40 },
    { layout: 'bottom', title: 'Abends schreibst du alles für die Backstube', script: 'ab.',
      scene: 'retype', props: { left: 'Bestellungen', right: 'Backstuben-Liste', messy: true }, dy: 140 },
    { layout: 'top', title: 'KI liest jede Bestellung und trägt sie', script: 'ein.',
      scene: 'roiform', props: { title: 'Backstuben-Liste', fields: ['Produkt', 'Menge', 'Abholtag'], result: 'Eingetragen', value: '✓' }, dy: -20 },
    { layout: 'center', size: 124, title: 'Morgens liegt die Liste für die Backstube', script: 'bereit.', scene: 'none' },
  ],
};
