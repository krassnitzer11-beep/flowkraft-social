// Sa 05.12. · Karussell · Säule 4 Rechnet sich das? · Dunkel · 7 Slides
// Neue Szene „waage“ (Slide 1). ranking mit Beschriftung in gleich langen Balken (keine Größenordnung behauptet).
// Runde 1: Slide 4 calendar mit Monatsraster (months, Erweiterung KW 49) statt Wochentagen; Slide 7 Felder wie im echten Check.
// team mit nur einem Platz (du) auf Slide 5, roiform als Check ohne Euro auf Slide 7. Eigene Icons: Münzstapel, Person mit Uhr
window.POST = {
  name: 'kw49-sa-zu-teuer', theme: 'dark', label: 'RECHNET SICH DAS?',
  slides: [
    { hook: true, layout: 'center', size: 132, outline: 'Zu teuer?', title: 'Dann zerlegen wir die', script: 'Rechnung.',
      scene: 'waage', props: { left: 'Kosten', right: 'Zeit' }, dy: -40 },
    { layout: 'top', title: 'Teuer klingt es schon vor dem ersten', script: 'Gespräch.', p: 'Woraus die Kosten bestehen, bleibt dabei offen.',
      scene: 'chaos', props: { a: '?', aLabel: 'Einmal?', b: '?', bLabel: 'Laufend?', count: false, badge: false }, dy: 20 },
    { layout: 'stack', num: '01', title: 'Einmal: einrichten und', script: 'testen.', p: 'Dein Ablauf wird aufgenommen, gebaut und ausprobiert, bevor er im Alltag läuft.',
      scene: 'ranking', props: { title: 'Woraus die Kosten bestehen', right: 'ohne Preis', bars: [96, 96, 96], labels: ['Einmal', 'Laufend', 'Deine Zeit'] }, dy: 30 },
    { layout: 'center', num: '02', title: 'Laufend: Gebühren jeden', script: 'Monat.', p: 'Für die Dienste im Hintergrund, oft nach Menge. Eventuell dazu Betreuung.',
      scene: 'calendar', props: { months: true, items: ['Monat 1', 'Monat 2', 'Monat 3'], hot: [0, 1, 2],
        itemIcon: '<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>' }, sceneScale: .9, dy: 0 },
    { layout: 'bottom', num: '03', title: 'Dazu kommt deine eigene', script: 'Zeit.', p: 'Für die Einführung, später fürs Prüfen und Anpassen. Die zählt mit.',
      scene: 'team', props: { seats: [[540, 160]],
        icon: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c.6-3.4 2.9-5.4 6-5.4"/><circle cx="17" cy="16" r="4.5"/><path d="M17 13.6V16l1.6 1.1"/>' }, sceneScale: .8, dy: -60 },
    { layout: 'center', title: 'Frisst die Rechnung die Ersparnis? Dann ist es zu', script: 'teuer.', p: 'Die gesparte Zeit muss mehr wert sein als die Kosten.', scene: 'none' },
    { layout: 'stack', title: 'Die Zeitseite der', script: 'Waage.', p: 'Wie viel Zeit bei dir drin ist, schätzt der KI-ROI-Check.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'roiform', props: { title: 'KI-ROI-Check', fields: ['Branche', 'Zeitfresser', 'Stunden pro Woche'], result: 'Deine Zeitseite', value: '✓' }, sceneScale: .9, dy: -40 },
  ],
};
