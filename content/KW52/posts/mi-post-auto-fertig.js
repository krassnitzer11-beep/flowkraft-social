// 21.12.2026: Hook wörtlich von Daniel („Auto ist fertig. Kunde bekommt automatisch WhatsApp“).
// Mi 23.12. · Post (Standbild, clean) · Säule 3 Haltung · Dunkel · Texte wörtlich aus texte.md „## Mi 23.12.“
// Szene wie in texte.md: zuerst mit a „Auftrag fertig“, b „Kunde“, reach: true (nichts gestrichen, das Telefon bleibt).
// Engine-Erweiterung KW 52: zuerst nimmt msg (Sprechblase beim Kunden), hier „Dein Auto ist fertig“ wie in texte.md.
// Kein WhatsApp-Logo (keine fremden Marken), stattdessen eigene Icons (24er-Raster): Schraubenschlüssel (Auftrag fertig), Handy mit Nachricht (Kunde).
window.POST = {
  name: 'kw52-mi-auto-fertig', theme: 'dark', clean: true,
  slides: [
    { layout: 'stack', size: 112, dy: 70, outline: 'Auto ist fertig.',   // Daniel 22.12.: Sprechblase lag auf „WhatsApp“
      title: 'Kunde bekommt automatisch', script: 'WhatsApp.',
      p: 'Deine Leute tippen nichts extra. Anrufen dürfen Kunden weiter.',
      scene: 'zuerst', props: { a: 'Auftrag fertig', b: 'Kunde', reach: true, msg: 'Dein Auto ist fertig',
        icon: '<path d="M15 3.5a4.5 4.5 0 0 0-4.6 5.9L3.8 16a2.1 2.1 0 0 0 3 3l6.6-6.6A4.5 4.5 0 0 0 19.3 7l-2.8 2.8-2.6-.7-.7-2.6Z"/>',
        iconB: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M9.5 8.5h5M9.5 12h3.5"/><path d="M11 18.5h2"/>' } },
  ],
};
