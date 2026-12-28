// Fr 01.01. · ZUSÄTZLICHES Drohnen-Reel (flight.py split), Design wie KW 48–50, Stillstand an jeder Station bis lesbar (ohne tempo: 'fluss', 28.12.: fluss war zu schnell zum Lesen), ruhiger Neujahrs-Ton.
// Texte wörtlich wie das Slide-Reel (texte.md „## Fr 01.01.“). Letzte Station Nutzen groß, kein Button.
window.POST = {
  name: 'kw53-fr-flug', theme: 'navy', depth: .04, label: 'VORHER / NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'center', size: 120, outline: 'Bäckerei:', title: 'Tortenbestellung im WhatsApp, Backstube weiß', script: 'nichts.',
      scene: 'datenweg', props: { stations: [['chat', 'Bestellung'], ['home', 'Laden'], [null, 'Backstube']] }, sceneScale: .68, heroPad: 260, dy: -40 },   // 28.12.: breite Tafel kleiner, sonst seitlich angeschnitten
    { layout: 'bottom', title: 'Abends schreibst du alles für die Backstube', script: 'ab.',
      scene: 'retype', props: { left: 'Bestellungen', right: 'Backstuben-Liste', messy: true }, dy: 140 },
    { layout: 'top', title: 'KI liest jede Bestellung und trägt sie', script: 'ein.',
      scene: 'roiform', props: { title: 'Backstuben-Liste', fields: ['Produkt', 'Menge', 'Abholtag'], result: 'Eingetragen', value: '✓' }, sceneScale: .68, heroPad: 260, dy: -20 },
    { layout: 'center', size: 124, title: 'Morgens liegt die Liste für die Backstube', script: 'bereit.', scene: 'none' },
  ],
};
