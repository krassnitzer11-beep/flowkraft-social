// Fr 01.01. · Reel · Säule 2 · Navy, ruhiger Neujahrs-Ton · Texte wörtlich aus texte.md „## Fr 01.01.“ (Runde 4)
// Produziert auf Daniels Entscheidung (28.12.2026). 4 gerade Slides 9:16 (tall), 4:5: top + dy. Letzte Slide Nutzen ohne Button.
window.POST = {
  name: 'kw53-fr-bestellungen', theme: 'navy', label: 'VORHER/NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'top', dy: 250, sceneScale: .75, tall: { layout: 'top', dy: 0, sceneScale: .9 }, size: 104, outline: 'Bäckerei:', title: 'Tortenbestellung im WhatsApp, Backstube weiß', script: 'nichts.',
      scene: 'datenweg', props: { stations: [['chat', 'Bestellung'], ['home', 'Laden'], [null, 'Backstube']] } },
    { layout: 'top', dy: 220, sceneScale: .75, tall: { layout: 'top', dy: -150, sceneScale: 1 }, size: 112, title: 'Abends schreibst du alles für die Backstube', script: 'ab.',
      scene: 'retype', props: { left: 'Bestellungen', right: 'Backstuben-Liste', messy: true } },
    { layout: 'top', dy: 140, sceneScale: .75, tall: { layout: 'top', dy: 0, sceneScale: .9 }, size: 112, title: 'KI liest jede Bestellung und trägt sie', script: 'ein.',
      scene: 'roiform', props: { title: 'Backstuben-Liste', fields: ['Produkt', 'Menge', 'Abholtag'], result: 'Eingetragen', value: '✓' } },
    { layout: 'center', middle: true, size: 124, title: 'Morgens liegt die Liste für die Backstube', script: 'bereit.', scene: 'none' },
  ],
};
