// Di 22.12. · Reel NEU (21.12.2026, Daniel: „Reels komplett überarbeiten“, Flug war schief, angeschnitten, Text und Grafik getrennt)
// 4:5 (LinkedIn): layout top + dy oben, 9:16 in tall.
// Jetzt: 4 gerade Slides 9:16 (render.py --format reel), Text UND Motion Graphic zusammen auf jeder Slide, F-Ball als Übergang.
// Texte wörtlich aus texte.md „## Di 22.12.“. Mist: Schrift und Icons dunkel. Letzte Slide: Nutzen, kein Button.
window.POST = {
  name: 'kw52-di-mieterfrage', theme: 'mist', label: 'VORHER/NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'top', dy: 430, sceneScale: .8, tall: { layout: 'top', dy: 750 }, size: 120, outline: 'Hausverwaltung:', title: 'Alle Mieter fragen nach dem', script: 'Notdienst.',
      scene: 'dochub', props: { sources: ['Mieter-Mail', 'Mieter-Mail', 'Mieter-Mail'] } },
    { layout: 'top', dy: 250, sceneScale: .7, tall: { layout: 'top', dy: 560, sceneScale: .8 }, size: 104, title: 'Dein Team tippt dieselbe Antwort. Dringendes bleibt', script: 'liegen.',
      scene: 'clock', props: { coins: false } },
    { layout: 'top', dy: 110, sceneScale: .8, tall: { layout: 'top', dy: 230 }, size: 104, title: 'KI schreibt die Antwort, dein Team klickt', script: 'Senden.',
      scene: 'flowpanel', props: { status: 'Wartet auf Prüfung', labInk: true, nodes: [
        ['<path d="M3.5 10.5 12 4l8.5 6.5V20h-17Z"/><path d="m3.5 10.5 8.5 6 8.5-6"/>', 'Mieter-Mail'],
        [null, 'KI'],
        ['<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 7h2M13.5 7h2M8.5 11h2M13.5 11h2M8.5 15h2M13.5 15h2"/><path d="M10.5 21v-2.5h3V21"/>', 'Software'],
        ['<path d="M13.5 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21H11"/><path d="M13.5 3 18 7.5h-4.5Z"/><path d="M8 11h6M8 14.5h4"/><path d="m13.5 19.5 5.5-5.5 2 2-5.5 5.5h-2Z"/>', 'Entwurf'] ] } },
    { layout: 'center', middle: true, size: 130, title: 'Dein Team hat wieder Zeit fürs', script: 'Dringende.',
      scene: 'none' },
  ],
};
