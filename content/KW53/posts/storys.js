// Storys Mo–Sa KW 53 (Slide-Nummer = story aus plan.json). Format seit 21.12.2026: Etikett (tag), Problem groß (title + script),
// eine Zeile Nutzen (p), darunter die Motion Graphic des Tagesposts. Keine ROI-Zeile, kein cta.
// Produziert auf Daniels Entscheidung (28.12.2026, daniel-freigabe.json), Texte wörtlich aus der **Story:**-Zeile des Tages in texte.md.
const I_ANHANG = '<svg viewBox="0 0 24 24" width="132" height="132" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/></svg>';
window.POST = {
  name: 'kw53-story', theme: 'navy',
  slides: [
    { layout: 'top', pack: 300, dy: 300, size: 104, tag: 'Postfach nach dem Urlaub', title: 'Deine Werkstattkunden reklamieren und wollen Termine. Dazwischen', script: 'Werbung.',
      p: 'Kein Sortier-Vormittag. Das Dringende steht beim Kaffee oben.', scene: 'chaos',
      props: { a: '@', aLabel: 'E-Mail', b: I_ANHANG, bLabel: 'Anhang', count: true, badge: false } },
    { layout: 'top', pack: 300, dy: 820, size: 104, tag: 'Ausfall um 6 Uhr', title: 'Reinigungsfirma: Deine Mitarbeiterin fällt aus, ihre Objekte sind', script: 'offen.',
      p: 'Keine Telefonrunde um 6 Uhr. Du entscheidest per Klick.', scene: 'calendar', props: { items: ['Fällt heute aus', 'Büro Huber offen', 'Kanzlei offen'], itemIcon: 'chat' } },
    { layout: 'top', pack: 300, dy: 900, size: 104, tag: 'Mailbox während der Behandlung', title: 'Kosmetikerin: Du behandelst, deine Kundinnen landen auf der', script: 'Mailbox.',
      p: 'Du rufst abends nur zurück, wer ein Gespräch braucht.', scene: 'folders', props: { out: 'Rückrufliste' } },
    { layout: 'top', pack: 300, dy: 1080, size: 104, tag: 'Nachweis fürs Büro', title: 'Hausmeisterdienst: Hausverwaltung will Nachweis, das Foto steckt im', script: 'Chat.',
      p: 'KI legt jedes Foto mit Datum im Objektordner ab.', scene: 'dochub', props: { photo: true } },
    { layout: 'top', pack: 300, dy: 250, size: 104, tag: 'Bestellung im WhatsApp', title: 'Bäckerei: Deine Kundinnen bestellen Torten per WhatsApp und', script: 'Mail.',
      p: 'Statt abends abzuschreiben, prüfst du nur, was unklar ist.', scene: 'retype', props: { left: 'Bestellungen', right: 'Backstuben-Liste', messy: true } },
    { layout: 'top', pack: 300, dy: 480, size: 104, tag: 'Lieferschein im Auto', title: 'Installateur: Dein Monteur holt Material, der Lieferschein bleibt im', script: 'Auto.',
      p: 'Foto vom Lieferschein, Material steht vor der Rechnung beim Auftrag.', scene: 'abgleich',
      props: { title: 'Rechnung', items: [['file', 'Material'], ['file', 'Menge'], ['invoice', 'Auftrag']], gap: -1 } },   // alles stimmt überein: Material steht auf der Rechnung beim Auftrag
  ],
};
