// Mi 30.12. · Karussell · Säule 3 Haltung · Navy · Texte wörtlich aus texte.md „## Mi 30.12.“
// Szenen wie in texte.md: none, clock (coins: false), pin, pflichtliste (gap: -1, nichts fehlt), zuerst (reach + msg), folders, feierabend, none.
// Eigene Icons (24er-Raster): Mailbox-Band, Kundin mit Haken, Namenskarte, Sprechblase mit Zeilen, Hörer mit Rückruf-Pfeil.
// Hook: first: 'text', die Schrift steht vor allem anderen (Karussell-Videos starten leer, SKILL.md „Kein Loop“).
const I_MAILBOX = '<circle cx="6.5" cy="12" r="3.5"/><circle cx="17.5" cy="12" r="3.5"/><path d="M6.5 15.5h11"/>';
const I_KUNDIN = '<circle cx="10" cy="7.5" r="3.5"/><path d="M3.5 20c0-3.6 2.9-6.5 6.5-6.5 1.4 0 2.6.4 3.6 1.1"/><path d="m15 18.5 2.2 2.2 4.3-4.7"/>';
const I_NAME = '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5 16.2c.6-1.5 2-2.4 3.5-2.4s2.9.9 3.5 2.4"/><path d="M14.5 10h4.5M14.5 13.5h3"/>';
const I_ANLIEGEN = '<path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5Z"/><path d="M7 10h10M7 13.5h6"/>';
const I_RUECKRUF = '<path d="M5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2Z"/><path d="M15 3.5a5.5 5.5 0 0 1 5.5 5.5"/><path d="m18 3 -3 .5.5 3"/>';
window.POST = {
  name: 'kw53-mi-mailbox', theme: 'navy', label: 'HALTUNG',
  slides: [
    { hook: true, first: 'text', layout: 'center', middle: true, size: 130, outline: 'Kosmetikerin behandelt,', title: 'Kundinnen sprechen auf die', script: 'Mailbox.',
      scene: 'none' },
    { layout: 'side', size: 100, dy: -70, sceneScale: .72, title: 'Abends hörst du jede Nachricht einzeln ab und rufst', script: 'zurück.',
      p: 'Wer zu lange wartet, bucht vielleicht woanders.', scene: 'clock', props: { coins: false } },
    { layout: 'center', size: 110, title: 'Nur für Große? Du bist keine', script: 'Ausnahme.',
      p: 'Rund 60 % der Unternehmen in Österreich haben keine Angestellten (WKO).', scene: 'pin', props: { tag: 'Österreich', icon: 'user' } },
    { layout: 'stack', num: '01', size: 92, dy: 95, sceneScale: .82, title: 'Die KI hört jede Sprachnachricht ab und schreibt die', script: 'Eckdaten.',
      p: 'Unklares bleibt markiert, das hörst du selbst.', scene: 'pflichtliste',
      props: { items: [[I_NAME, 'Name'], [I_ANLIEGEN, 'Anliegen'], [I_RUECKRUF, 'Rückrufnummer']], gap: -1 } },
    { layout: 'side', num: '02', size: 88, dy: -235, sceneScale: .85, title: 'Jede Kundin bekommt eine kurze Nachricht: Dein Anruf ist', script: 'angekommen.',
      p: 'Termine vergibt die KI nicht.', scene: 'zuerst',
      props: { a: 'Mailbox', b: 'Kundin', reach: true, msg: 'Dein Anruf ist angekommen', icon: I_MAILBOX, iconB: I_KUNDIN } },
    { layout: 'bottom', num: '03', size: 100, dy: 80, title: 'Am Abend wartet eine Rückrufliste, Terminwünsche ganz', script: 'vorne.',
      scene: 'folders', props: { out: 'Rückrufliste' } },
    { layout: 'side', size: 100, title: 'Du behandelst in Ruhe und rufst nur zurück, wer ein Gespräch', script: 'braucht.',
      scene: 'feierabend' },
    { layout: 'center', middle: true, title: 'Rechnet sich das auch für dich', script: 'allein?',
      p: 'Im KI-ROI-Check rechnest du mit deinem Studio.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
