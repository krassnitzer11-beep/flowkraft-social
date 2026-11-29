// Mi 02.12. · Karussell · Säule 3 Haltung · Navy · 7 Slides
// Neue Szene „datenweg“ (Slide 1). retype statt roiform auf Slide 5 (mündlich → schriftlich), damit roiform am Sa frei ist.
// Runde 1: Slide 4 nur zwei Punkte, gestrichen aber lesbar (fade). Slide 5 und 7 Fließtext laut Prüfbericht.
// calculator mit blank: Display ohne Zahlen, kein Euro, kein Ergebnis. Eigene Icons: Kundenkarte, KI-Dienst (Wolke)
window.POST = {
  name: 'kw49-mi-kundendaten', theme: 'navy', label: 'HALTUNG',
  slides: [
    { hook: true, layout: 'top', size: 150, outline: 'Kundendaten in die KI?', title: 'Erst', script: 'fragen.',
      scene: 'datenweg', dy: 20, props: { stations: [
        ['<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.3"/><path d="M5.8 16.2c.5-1.6 1.7-2.4 3.2-2.4s2.7.8 3.2 2.4M14.5 10h3.5M14.5 13.5h3.5"/>', 'Kundendaten'],
        ['<path d="M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.3 1.5 3.75 3.75 0 0 1-.3 7.5Z"/><path d="M9.5 14h5"/>', 'KI-Dienst'],
        [null, 'Wohin?'] ] } },
    { layout: 'side', title: 'Da stehen Namen deiner Kunden', script: 'drin.', p: 'Du willst Zeit sparen, weißt aber nicht, wohin die Daten gehen.',
      scene: 'mailscan', props: { tag: 'Kundendaten' }, sceneScale: .85, dy: -60 },
    { layout: 'center', num: '01', title: 'Wo liegen die', script: 'Daten?', p: 'In der EU oder außerhalb? Das fragst du, bevor du etwas eingibst.',
      scene: 'folders', props: { out: 'Wo liegen sie?' }, sceneScale: .9, dy: -10 },
    { layout: 'stack', num: '02', title: 'Wird damit', script: 'trainiert?', p: 'Frag, ob deine Eingaben zum Trainieren dienen und ob du das abschalten kannst.',
      scene: 'beforeafter', props: { before: ['Training an', 'Nicht abschaltbar'], fade: .28, leftTitle: 'Willst du nicht', rightTitle: 'Training aus' }, dy: 10 },
    { layout: 'center', num: '03', title: 'Gibt es das', script: 'schriftlich?', p: 'Verarbeitet der Dienst Daten in deinem Auftrag, braucht es einen Vertrag. Bei Cloud-KI häufig.',
      scene: 'retype', props: { left: 'Mündlich', right: 'Schriftlich', messy: true, checks: true }, dy: -500 },
    { layout: 'stack', title: 'Was ungeklärt ist, kommt nicht', script: 'hinein.', p: 'Namen streichen reicht oft nicht. Auch der Zusammenhang verrät Personen.', scene: 'none' },
    { layout: 'bottom', title: 'Erst klären, dann', script: 'rechnen.', p: 'Wo bei dir am meisten Zeit drin ist, schätzt der KI-ROI-Check.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'calculator', props: { steps: ['Klären', 'Wählen', 'Schätzen'], blank: true }, sceneScale: .9, dy: -40 },
  ],
};
