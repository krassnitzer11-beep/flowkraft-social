// Testreel 28.12.2026 (Daniel: „gleich viel Text wie im Karussell … sonst nimm ein anderes Karussell und baue dieses Reel auch so auf“).
// Kein Bäckerei-Karussell in KW 53, daher Aufbau und Texte wörtlich aus dem Mi-Karussell „Mailbox“ (content/KW53/posts/mi-karussell-mailbox.js, freigegeben).
// Jede Station: Text oben und Handy/Tablet darunter in EINEM Bild (together), Flug „gleiten“: schnell zwischen den Stationen, langsam an der Station.
// Namen, Uhrzeiten und Anliegen auf den Geräten sind Beispieldaten.
// Daniel 28.12.2026: „nicht nur Tablet und Handy, auch normale Icons wie bisher“: Geräte (1, 4, 6) im Wechsel mit den Icon-Szenen des Karussells.
const I_MAILBOX = '<circle cx="6.5" cy="12" r="3.5"/><circle cx="17.5" cy="12" r="3.5"/><path d="M6.5 15.5h11"/>';
const I_KUNDIN = '<circle cx="10" cy="7.5" r="3.5"/><path d="M3.5 20c0-3.6 2.9-6.5 6.5-6.5 1.4 0 2.6.4 3.6 1.1"/><path d="m15 18.5 2.2 2.2 4.3-4.7"/>';
const I_NAME = '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5 16.2c.6-1.5 2-2.4 3.5-2.4s2.9.9 3.5 2.4"/><path d="M14.5 10h4.5M14.5 13.5h3"/>';
const I_ANLIEGEN = '<path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5Z"/><path d="M7 10h10M7 13.5h6"/>';
const I_RUECKRUF = '<path d="M5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2Z"/><path d="M15 3.5a5.5 5.5 0 0 1 5.5 5.5"/><path d="m18 3 -3 .5.5 3"/>';
window.POST = {
  name: 'test-mailbox', theme: 'navy', label: 'HALTUNG', tempo: 'gleiten', together: true,
  slides: [
    { hook: true, first: 'text', layout: 'top', pack: 200, size: 104, outline: 'Kosmetikerin behandelt,', title: 'Kundinnen sprechen auf die', script: 'Mailbox.',
      scene: 'studio', props: { step: 'mailbox' }, dy: 420 },
    { first: 'text', layout: 'top', pack: 200, size: 88, title: 'Abends hörst du jede Nachricht einzeln ab und rufst', script: 'zurück.',
      p: 'Wer zu lange wartet, bucht vielleicht woanders.', scene: 'clock', props: { coins: false, tail: 2.5 }, dy: 470, sceneScale: .62 },
    { first: 'text', layout: 'top', pack: 200, size: 92, title: 'Nur für Große? Du bist keine', script: 'Ausnahme.',
      p: 'Rund 60 % der Unternehmen in Österreich haben keine Angestellten (WKO).', scene: 'pin', props: { tag: 'Österreich', icon: 'user', tail: 2 }, dy: 420 },
    { first: 'text', layout: 'top', pack: 200, size: 84, title: 'Die KI hört jede Sprachnachricht ab und schreibt die', script: 'Eckdaten.',
      p: 'Unklares bleibt markiert, das hörst du selbst.', scene: 'studio', props: { step: 'eckdaten' }, dy: 350 },
    { first: 'text', layout: 'top', pack: 200, size: 84, title: 'Jede Kundin bekommt eine kurze Nachricht: Dein Anruf ist', script: 'angekommen.',
      p: 'Termine vergibt die KI nicht.', scene: 'zuerst', props: { a: 'Mailbox', b: 'Kundin', reach: true, msg: 'Dein Anruf ist angekommen', icon: I_MAILBOX, iconB: I_KUNDIN, tail: 2.5 }, dy: 370 },
    { first: 'text', layout: 'top', pack: 200, size: 92, title: 'Am Abend wartet eine Rückrufliste, Terminwünsche ganz', script: 'vorne.',
      scene: 'studio', props: { step: 'liste' }, dy: 380 },
    { first: 'text', layout: 'top', pack: 200, size: 92, title: 'Du behandelst in Ruhe und rufst nur zurück, wer ein Gespräch', script: 'braucht.',
      scene: 'feierabend', props: { tail: 2.5 }, dy: 450, sceneScale: .85 },
    { first: 'text', layout: 'center', middle: true, title: 'Rechnet sich das auch für dich', script: 'allein?',
      p: 'Im KI-ROI-Check rechnest du mit deinem Studio.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
