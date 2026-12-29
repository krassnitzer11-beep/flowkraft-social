// Di 29.12. · Reel · Säule 2 · Mist (Schrift dunkel) · Texte wörtlich aus texte.md „## Di 29.12.“ (Runde 4)
// Produziert auf Daniels Entscheidung (28.12.2026). 4 gerade Slides 9:16 (tall), 4:5 für LinkedIn: top + dy. Letzte Slide Nutzen ohne Button.
window.POST = {
  name: 'kw53-di-ausfall', theme: 'mist', label: 'VORHER/NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'top', dy: 380, sceneScale: .75, tall: { layout: 'top', dy: 430, sceneScale: .9 }, size: 112, outline: 'Reinigungsfirma, 6 Uhr:', title: 'Mitarbeiterin fällt heute', script: 'aus.',
      scene: 'calendar', props: { items: ['Fällt heute aus', 'Büro Huber offen', 'Kanzlei offen'], itemIcon: 'chat' } },
    { layout: 'top', dy: 260, sceneScale: .7, tall: { layout: 'top', dy: 260, sceneScale: .72 }, size: 112, title: 'Du telefonierst herum, bis jemand', script: 'zusagt.',
      scene: 'team' },
    { layout: 'top', dy: 110, sceneScale: .8, tall: { layout: 'top', dy: -130 }, size: 112, title: 'KI schlägt Ersatz vor, du', script: 'entscheidest.',
      scene: 'flowpanel', props: { status: 'Wartet auf deine Entscheidung', labInk: true, nodes: [
        ['<path d="M4 5.5h16v10H9l-4 3.5v-3.5H4Z"/>', 'Ausfall'],
        [null, 'KI'],
        ['<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>', 'Einsatzplan'],
        ['<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>', 'Vorschlag'] ] } },
    { layout: 'center', middle: true, size: 130, title: 'Beim ersten Kaffee prüfst du einen', script: 'Vorschlag.', scene: 'none' },
  ],
};
