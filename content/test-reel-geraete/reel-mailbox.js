// Testreel 28.12.2026 (Daniel: „gleich viel Text wie im Karussell … sonst nimm ein anderes Karussell und baue dieses Reel auch so auf“).
// Kein Bäckerei-Karussell in KW 53, daher Aufbau und Texte wörtlich aus dem Mi-Karussell „Mailbox“ (content/KW53/posts/mi-karussell-mailbox.js, freigegeben).
// Jede Station: Text oben und Handy/Tablet darunter in EINEM Bild (together), Flug „gleiten“: schnell zwischen den Stationen, langsam an der Station.
// Namen, Uhrzeiten und Anliegen auf den Geräten sind Beispieldaten.
window.POST = {
  name: 'test-mailbox', theme: 'navy', label: 'HALTUNG', tempo: 'gleiten', together: true,
  slides: [
    { hook: true, first: 'text', layout: 'top', pack: 200, size: 104, outline: 'Kosmetikerin behandelt,', title: 'Kundinnen sprechen auf die', script: 'Mailbox.',
      scene: 'studio', props: { step: 'mailbox' }, dy: 420 },
    { first: 'text', layout: 'top', pack: 200, size: 88, title: 'Abends hörst du jede Nachricht einzeln ab und rufst', script: 'zurück.',
      p: 'Wer zu lange wartet, bucht vielleicht woanders.', scene: 'studio', props: { step: 'abhoeren' }, dy: 400 },
    { first: 'text', layout: 'top', pack: 200, size: 92, title: 'Nur für Große? Du bist keine', script: 'Ausnahme.',
      p: 'Rund 60 % der Unternehmen in Österreich haben keine Angestellten (WKO).', scene: 'studio', props: { step: 'zahl' }, dy: 420 },
    { first: 'text', layout: 'top', pack: 200, size: 84, title: 'Die KI hört jede Sprachnachricht ab und schreibt die', script: 'Eckdaten.',
      p: 'Unklares bleibt markiert, das hörst du selbst.', scene: 'studio', props: { step: 'eckdaten' }, dy: 350 },
    { first: 'text', layout: 'top', pack: 200, size: 84, title: 'Jede Kundin bekommt eine kurze Nachricht: Dein Anruf ist', script: 'angekommen.',
      p: 'Termine vergibt die KI nicht.', scene: 'studio', props: { step: 'nachricht' }, dy: 370 },
    { first: 'text', layout: 'top', pack: 200, size: 92, title: 'Am Abend wartet eine Rückrufliste, Terminwünsche ganz', script: 'vorne.',
      scene: 'studio', props: { step: 'liste' }, dy: 380 },
    { first: 'text', layout: 'top', pack: 200, size: 92, title: 'Du behandelst in Ruhe und rufst nur zurück, wer ein Gespräch', script: 'braucht.',
      scene: 'studio', props: { step: 'ruhe' }, dy: 310 },
    { first: 'text', layout: 'center', middle: true, title: 'Rechnet sich das auch für dich', script: 'allein?',
      p: 'Im KI-ROI-Check rechnest du mit deinem Studio.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
