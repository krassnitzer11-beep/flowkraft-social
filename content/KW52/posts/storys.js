// Storys Mo–Sa (Slide-Nummer = story aus plan.json). NEUES Format (Daniel, 21.12.2026: „zu viel Text oben, komprimieren und immer eine schöne Motion Graphic“):
// Etikett (tag), Problem groß (title + script), eine Zeile Nutzen (p), darunter die Motion Graphic des Tagesposts. Keine ROI-Zeile, kein cta.
// Abwechslung: die Story darf die Szene ihres eigenen Tagesposts wiederverwenden (gleiche Geschichte), sonst keine Wiederholung.
// Texte wörtlich aus der **Story:**-Zeile des Tages in texte.md.
window.POST = {
  name: 'kw52-story', theme: 'navy',
  slides: [
    { layout: 'top', pack: 300, dy: 300, size: 104, tag: 'Friseursalon', title: 'Deine Kundinnen schreiben um 22 Uhr. Du tippst', script: 'Preise.',
      p: 'Mit einer Automatisierung antwortet die KI automatisch mit deinen Vorgaben.', scene: 'chaos',   // Daniel 22.12.: sichtbar, dass Kundinnen schreiben und du als Chefin tippst
      props: { a: 'WA', aLabel: 'WhatsApp', b: 'IG', bLabel: 'Instagram', count: true, badge: false } },
    { layout: 'top', pack: 300, dy: 750, size: 104, tag: 'Hausverwaltung', title: 'Alle Mieter fragen nach dem', script: 'Notdienst.',
      p: 'KI entwirft die Antwort, dein Team prüft und sendet.', scene: 'dochub', props: { sources: ['Mieter-Mail', 'Mieter-Mail', 'Mieter-Mail'] } },
    { layout: 'top', pack: 300, dy: 330, size: 104, tag: 'KFZ-Werkstatt', title: 'Ist mein Auto fertig? Das Telefon klingelt', script: 'dauernd.',
      p: 'Kunde bekommt automatisch WhatsApp, du schraubst weiter.', scene: 'zuerst',
      props: { a: 'Auftrag fertig', b: 'Kunde', reach: true, msg: 'Dein Auto ist fertig',
        icon: '<path d="M15 3.5a4.5 4.5 0 0 0-4.6 5.9L3.8 16a2.1 2.1 0 0 0 3 3l6.6-6.6A4.5 4.5 0 0 0 19.3 7l-2.8 2.8-2.6-.7-.7-2.6Z"/>',
        iconB: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M9.5 8.5h5M9.5 12h3.5"/><path d="M11 18.5h2"/>' } },
    { layout: 'top', pack: 300, dy: 250, size: 104, tag: 'Elektrobetrieb', title: 'Dein Büro tippt jeden Freitag Stundenzettel', script: 'ab.',
      p: 'KI überträgt die Zettel, dein Büro prüft vor dem Versand.', scene: 'retype', props: { left: 'Stundenzettel', right: 'Rechnung', messy: true, checks: true } },
    { layout: 'top', pack: 300, dy: 760, size: 104, tag: 'Physiopraxis', title: '7:40 Uhr, Absage per', script: 'WhatsApp.',
      p: 'KI bietet den Termin der Warteliste an, du behandelst weiter.', scene: 'calendar', props: { items: ['Absage 9:00', 'Warteliste?', 'Behandlung läuft'] } },
    { layout: 'top', pack: 300, dy: 330, size: 104, tag: 'Tischlerei', title: 'Anfragen kommen per Mail und WhatsApp. Dein Angebot dauert', script: 'Tage.',
      p: 'KI baut den Angebotsentwurf. Dein Abend am Schreibtisch fällt weg.', scene: 'folders', props: { out: 'Angebotsentwurf' } },   // 21.12.: neues Sa-Thema
  ],
};
