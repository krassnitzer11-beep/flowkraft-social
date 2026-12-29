// Di 29.12. · ZUSÄTZLICHES Drohnen-Reel (flight.py split), Design wie KW 48–50 (Daniel, 21.12.2026), Stillstand an jeder Station bis lesbar (ohne tempo: 'fluss', 28.12.: fluss war zu schnell zum Lesen).
// Kurze Stationen ohne Fließtext, Hook mittig mit Szene, sonst top/bottom mit dy; kein middle, row, hitPad, tall.
// Texte wörtlich wie das Slide-Reel (texte.md „## Di 29.12.“). Letzte Station Nutzen groß, kein Button.
window.POST = {
  name: 'kw53-di-flug', theme: 'mist', contrast: true, depth: .04, label: 'VORHER / NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'center', size: 130, outline: 'Reinigungsfirma, 6 Uhr:', title: 'Mitarbeiterin fällt heute', script: 'aus.',
      scene: 'calendar', props: { items: ['Fällt heute aus', 'Büro Huber offen', 'Kanzlei offen'], itemIcon: 'chat' }, dy: -40 },
    { layout: 'bottom', title: 'Du telefonierst herum, bis jemand', script: 'zusagt.',
      scene: 'team', dy: 140 },
    { layout: 'top', title: 'KI schlägt Ersatz vor, du', script: 'entscheidest.',
      scene: 'flowpanel', sceneScale: .68, dy: -20, heroPad: 260, props: { status: 'Wartet auf deine Entscheidung', labInk: true, nodes: [
        ['<path d="M4 5.5h16v10H9l-4 3.5v-3.5H4Z"/>', 'Ausfall'],
        [null, 'KI'],
        ['<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>', 'Einsatzplan'],
        ['<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>', 'Vorschlag'] ] } },
    { layout: 'center', size: 130, title: 'Beim ersten Kaffee prüfst du einen', script: 'Vorschlag.', scene: 'none' },
  ],
};
