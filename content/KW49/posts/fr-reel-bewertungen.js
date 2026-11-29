// Fr 04.12. · Reel (Drohnenflug, flight.py Modus split) · Säule 2 Vorher/Nachher · Mist mit dunkler Schrift, Icons und abgesetzten Kacheln (contrast)
// Neue Szene „sterne“ (Station 1). zuerst abgewandelt mit reach: deine Freigabe schickt die Bitte, sie kommt beim Kunden an (nichts gestrichen).
// Eigene Icons: Kunde (Sterne-Karte), Bitte mit Stern, Stern (zuerst), Messuhr (comment)
window.POST = {
  name: 'kw49-fr-bewertungen', theme: 'mist', contrast: true, depth: .04, label: 'VORHER / NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'bottom', size: 150, outline: 'Der Kunde ist zufrieden.', title: 'Keiner', script: 'fragt.',
      scene: 'sterne', props: { say: 'Passt super, danke!',
        icon: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c.8-4 3.6-6.2 7.5-6.2s6.7 2.2 7.5 6.2"/><path d="M10.3 8.9c.9.8 2.5.8 3.4 0"/>' } },
    { layout: 'side', title: 'Ein paar Tage später ist der Moment', script: 'vorbei.',
      scene: 'clock', props: { coin: '★' }, sceneScale: .85, dy: -40 },
    { layout: 'bottom', title: 'Die Bitte liegt bereit. Du schickst sie', script: 'selbst.',
      scene: 'zuerst', props: { a: 'Du', b: 'Kunde', reach: true,
        icon: '<path d="M3 4h18v13H10l-5 4v-4H3Z"/><path d="m12 6.6 1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4Z"/>',
        iconB: '<path d="M12 2.6l2.85 5.95 6.55.9-4.8 4.55 1.2 6.5L12 17.4l-5.8 3.1 1.2-6.5L2.6 9.45l6.55-.9Z"/>' }, dy: -440 },
    { layout: 'top', size: 120, title: 'Ehrlich bewerten, ohne Geschenk und ohne', script: 'Vorgabe.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'comment', props: { word: 'ROI', title: 'KI-ROI-Check', sub: 'Link per DM',
        icon: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><path d="M4 21h16"/>' }, dy: 40 },
  ],
};
