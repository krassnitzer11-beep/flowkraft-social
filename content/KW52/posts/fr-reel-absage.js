// Fr 25.12. · Reel NEU (21.12.2026) nach den neuen Reel-Regeln: 4 gerade Slides 9:16 (render.py --format reel),
// Text UND Motion Graphic zusammen, F-Ball als Übergang. Texte wörtlich aus texte.md „## Fr 25.12.“. Dunkel. Letzte Slide ohne Button.
window.POST = {
  name: 'kw52-fr-absage', theme: 'dark', label: 'HALTUNG',
  slides: [
    { hook: true, first: 'text', layout: 'top', dy: 430, sceneScale: .8, tall: { layout: 'top', dy: 760 }, size: 96, outline: 'Physiopraxis, 7:40 Uhr:', title: 'Absage per', script: 'WhatsApp.',
      scene: 'calendar', props: { items: ['Absage 9:00', 'Warteliste?', 'Behandlung läuft'] } },
    { layout: 'top', dy: 370, sceneScale: .8, tall: { layout: 'top', dy: 800 }, size: 110, title: 'Du behandelst gerade. Die Stunde bleibt', script: 'leer.',
      scene: 'hourglass', props: { text: 'Leere Stunde' } },
    { layout: 'top', dy: 140, sceneScale: .8, tall: { layout: 'top', dy: 250 }, size: 120, title: 'KI fragt deine Warteliste, nur mit', script: 'Zustimmung.',
      scene: 'comment', props: { word: 'Termin 9:00 frei?', title: 'Warteliste', sub: 'per WhatsApp', icon: 'chat' } },
    { layout: 'center', middle: true, size: 124, title: 'Du behandelst weiter und telefonierst niemandem', script: 'hinterher.',
      scene: 'none' },
  ],
};
