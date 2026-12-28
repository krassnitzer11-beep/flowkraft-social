// TEST 28.12.2026 · Drohnen-Reel mit Handy + Tablet (Storyboard: storyboard.md). Kein Post der Woche.
// Thema KW 53 Fr (Bäckerei), Texte wie das freigegebene Fr-Reel. Beispieldaten, keine echten Kunden.
const MSG3 = ['1 Sachertorte für Samstag 10 Uhr?', '30 Nusskipferl, Freitag früh?', 'Geburtstagstorte für Sa 14 Uhr?'];
window.POST = {
  name: 'test-geraete', theme: 'navy', depth: .04, label: 'VORHER / NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'top', size: 100, outline: 'Bäckerei:', title: 'Tortenbestellung im WhatsApp, Backstube weiß', script: 'nichts.',
      scene: 'geraete', props: { step: 'problem' }, dy: 250, heroPad: 200 },
    { layout: 'top', size: 104, title: 'Abends schreibst du alles für die Backstube', script: 'ab.',
      scene: 'geraete', props: { step: 'folge', msgs: MSG3, time: '21:40', phoneTime: '21:40', tail: 2.2 }, dy: 250, row: false },
    { layout: 'top', size: 104, title: 'KI liest jede Bestellung und trägt sie', script: 'ein.',
      scene: 'geraete', props: { step: 'loesung', msgs: MSG3, time: '', tail: 1 }, dy: 250, heroPad: 200 },
    { layout: 'top', size: 108, title: 'Morgens liegt die Liste für die Backstube', script: 'bereit.',
      scene: 'geraete', props: { step: 'nutzen', time: 'Freitag 06:00', tail: 1.6 }, dy: 230, heroPad: 220 },
  ],
};
