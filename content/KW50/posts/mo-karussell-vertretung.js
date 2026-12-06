// Mo 07.12. · Karussell · Säule 3 Haltung · Navy · 7 Slides
// Neue Szene „faecher“ (Slide 4, statt mailscan): Eingang, drei Briefe fliegen in „Heute / Diese Woche / Kann warten“, das Fach „Heute“ hebt sich.
// Grund: Die Animationsidee aus texte.md (Zeile bekommt „Heute“, zwei gleiten in Fächer) zeigt mailscan nicht, faecher schon.
// Slide 7 (Korrektur 1): ranking statt calculator. calculator setzt den Haken im Display fest und stapelt die Schritte von unten (1 unten), das geht ohne Engine-Änderung nicht anders.
// ranking mit gleich langen Balken und labels: 1 Eingang oben, kein Haken, keine Wertung. Layout stack, für ranking gebaut.
// beforeafter (Slide 6) mit zwei Punkten, gestrichen aber lesbar. Eigenes Icon: Person am Schreibtisch („Du“ im Hook).
window.POST = {
  name: 'kw50-mo-vertretung', theme: 'navy', label: 'HALTUNG',
  slides: [
    { hook: true, layout: 'top', size: 150, outline: 'Wer macht dein Büro,', title: 'wenn du', script: 'fehlst?',
      scene: 'zuerst', props: { a: 'Du', b: 'Vertretung',
        icon: '<circle cx="12" cy="6.8" r="3.2"/><path d="M6.6 15.8c.6-2.9 2.8-4.6 5.4-4.6s4.8 1.7 5.4 4.6"/><path d="M3 16.2h18M5.5 16.2V21M18.5 16.2V21"/>' }, dy: 70 },
    { layout: 'side', title: 'Du bist weg. Der Eingang läuft', script: 'weiter.', p: 'Krank oder im Urlaub: Danach liegt alles auf einem Haufen.',
      scene: 'pile', props: { folder: 'Nach dem Urlaub' }, sceneScale: .78, dy: -100 },
    { layout: 'stack', num: '01', title: 'Die große Firma hat jemanden, der', script: 'einspringt.', p: 'Bei dir hängt das Büro an dir oder an einer Bürokraft.', scene: 'none' },
    { layout: 'side', num: '02', size: 112, title: 'Mails und Formulare landen in drei', script: 'Fächern.', p: 'Heute, diese Woche, kann warten. Zum Beispiel Schadensmeldung, Angebotsanfrage, Terminabsage.',
      scene: 'faecher', props: { trays: ['Heute', 'Diese Woche', 'Kann warten'] }, sceneScale: .92, dy: 0 },
    { layout: 'bottom', num: '03', title: 'Vorsortiert ist noch nicht', script: 'erledigt.', p: 'Entscheiden und zurückrufen tust du oder deine Leute. Niemand wird ersetzt.',
      scene: 'hourglass', props: { text: 'Bei dir' }, sceneScale: .8, dy: 45 },
    { layout: 'top', size: 112, title: 'Du kommst zurück und siehst zuerst, was', script: 'brennt.', p: 'Sortiert wird, was per Mail oder Formular kommt. Anrufe und WhatsApp nicht.',
      scene: 'beforeafter', props: { before: ['Ein Haufen', 'Alles gleich dringend'], fade: .35, leftTitle: 'Vorher', rightTitle: 'Drei Fächer' }, dy: 80 },
    { layout: 'stack', size: 110, title: 'Womit anfangen, wenn alles an dir', script: 'hängt?', p: 'Einen klaren Vorschlag dafür bekommst du im Report des KI-ROI-Checks.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'ranking', props: { title: 'Deine Schritte', right: ' ', bars: [100, 100, 100], labels: ['Eingang', 'Sortieren', 'Anfangen'] }, dy: 0 },
  ],
};
