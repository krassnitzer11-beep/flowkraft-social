// Di 01.12. · Reel (Drohnenflug, flight.py Modus split) · Säule 2 Vorher/Nachher · Dunkel · vier Stationen
// LinkedIn-Video = diese Slides als 4:5 (neutrale Fassung mit cta). Instagram/Facebook-Reel mit --kanal instagram.
// Eigene Icons: Gespräch (Pin), Mikrofon, Notiz mit Liste, Person mit Haken (flowpanel)
// Runde 1: Station 4 flowpanel kleiner (sceneScale .68, damit es eine Station statt Panel-Fahrt ist) und heroPad 260 (Blick mittig, nichts angeschnitten).
window.POST = {
  name: 'kw49-di-vereinbarungen', theme: 'dark', depth: .04, label: 'VORHER / NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'center', size: 150, outline: 'Beim Kunden abgemacht.', title: 'Im Auto', script: 'vergessen.',
      scene: 'pin', dy: -20, props: { tag: 'Beim Kunden',
        icon: '<path d="M3 4.5h11v8H8.5L5 15.5v-3H3Z"/><path d="M17 8.5h4v8h-2v3l-3.2-3H11v-2"/>' } },
    { layout: 'bottom', title: 'Eine Woche später weiß es keiner', script: 'genau.',
      scene: 'hourglass', props: { text: 'Wer weiß es noch?' }, dy: 140 },
    { layout: 'top', title: 'Nach dem Gespräch: kurz', script: 'einsprechen.',
      scene: 'extract', props: { fields: ['Was', 'Wer', 'Bis wann'], file: 'Notiz als Entwurf' }, dy: -20 },
    { layout: 'side', title: 'Die Notiz prüfst und bestätigst', script: 'du.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'flowpanel', sceneScale: .68, dy: -300, heroPad: 260, props: { status: 'Entwurf geprüft', nodes: [
        ['<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M8.5 21h7"/>', 'Sprachnotiz'],
        [null, 'flowkraft'],
        ['<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h1M12 8h3.5M8.5 12h1M12 12h3.5M8.5 16h1M12 16h3.5"/>', 'Notiz'],
        ['<circle cx="9" cy="8" r="3.5"/><path d="M3 20c.6-3.4 2.9-5.4 6-5.4 1.7 0 3.1.6 4.1 1.6"/><path d="m14.5 18 2.4 2.4 4.6-4.9"/>', 'Du prüfst'] ] } },
  ],
};
