// Do 10.12. · Karussell · Säule 4 Rechnet sich das? · Navy · 7 Slides · einzige Beispielrechnung der Woche (Annahmen 45 + 10 Minuten, 3 Fahrten, 11 Monate)
// yeargrid mit eigener Kästchenzahl (Erweiterung KW 50): 33 Kästchen = 3 Fahrten × 11 Monate, Titel „Beispielrechnung“ steht die ganze Zeit.
// Slide 7 (Korrektur 1): mailscan statt roiform (roiform braucht jetzt das Sa-Reel für „Vor dem Livegang“). Der Report kommt per Mail, das Schild zeigt „Zeit als Spanne“. Layout bottom.
// Eigene Icons: Regal mit Lücke (pin), Mutter/Teil und Person mit Sanduhr (chaos), Schraube (clock-Münzen)
window.POST = {
  name: 'kw50-do-material', theme: 'navy', label: 'RECHNET SICH DAS?',
  slides: [
    { hook: true, layout: 'center', size: 150, outline: 'Ein Teil fehlt.', title: 'Also ab zum', script: 'Großhandel.',
      scene: 'pin', props: { tag: 'Großhandel',
        icon: '<path d="M3.5 3v18M20.5 3v18M3.5 9h17M3.5 15h17"/><rect x="5.5" y="5" width="3.2" height="4"/><rect x="10" y="5" width="3.2" height="4"/><rect x="14.8" y="5" width="3.2" height="4"/><rect x="5.5" y="11" width="3.2" height="4"/><path d="M10.5 13h7" stroke-dasharray="1.6 1.8"/><rect x="5.5" y="17" width="3.2" height="4"/><rect x="11" y="17" width="3.2" height="4"/>' }, dy: -40 },
    { layout: 'top', title: 'Und der Kunde', script: 'wartet.', p: 'Im Salon fehlt die Farbe, beim Hausmeister das Teil im Objekt. Also nochmal los.',
      scene: 'chaos', props: {
        a: '<svg viewBox="0 0 24 24" width="132" height="132" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><circle cx="12" cy="12" r="3.6"/></svg>', aLabel: 'Fehlt',
        b: '<svg viewBox="0 0 24 24" width="132" height="132" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="display:block"><circle cx="8.5" cy="7.5" r="3.3"/><path d="M3 20c.6-3.4 2.8-5.4 5.5-5.4"/><path d="M14 12.5h6.5M14 21h6.5M15 12.5c0 2.4 4.5 2.1 4.5 4.25S15 18.6 15 21M19.5 12.5c0 2.4-4.5 2.1-4.5 4.25S19.5 18.6 19.5 21"/></svg>', bLabel: 'Kunde wartet',
        count: false, badge: false }, dy: 20 },
    { layout: 'side', num: '01', title: 'Eine Extrafahrt:', script: '55 Minuten.', p: 'Beispielrechnung: 45 Minuten hin und zurück, 10 Minuten an der Theke.',
      scene: 'clock', props: { coin: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="#17324d" stroke-width="2.2" stroke-linecap="round" style="display:block"><circle cx="12" cy="12" r="8.5"/><path d="M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8"/></svg>' }, sceneScale: .85, dy: -40 },
    { layout: 'bottom', num: '02', size: 112, title: 'Pro Wagen im Jahr rund', script: '30 Stunden.', p: 'Beispielrechnung: 3 Fahrten × 55 Minuten im Monat, 11 Monate.',
      scene: 'yeargrid', props: { title: 'Beispielrechnung', cells: 33, cols: 11, value: 30, unit: 'Stunden', note: '3 Fahrten × 11 Monate' }, sceneScale: .8, dy: 0 },
    { layout: 'center', num: '03', size: 112, title: 'Was aufgebraucht ist, wird kurz', script: 'gemeldet.', p: 'Daraus wird einmal pro Woche ein Bestellentwurf. Du prüfst ihn.',
      scene: 'dochub', props: { sources: ['Wagen', 'Lager', 'Baustelle'] }, sceneScale: .85, dy: 60 },
    { layout: 'top', title: 'Weniger Extrafahrten, mehr Zeit beim', script: 'Kunden.', p: 'Wirkt nur, wenn jemand meldet. Kleines Lager und alles im Kopf? Dann lass es.', scene: 'none' },
    { layout: 'bottom', size: 110, title: 'Wie viel Zeit steckt in deinen', script: 'Wegen?', p: 'Eine ehrliche Spanne schätzt der KI-ROI-Check. Fahrtkosten rechnet er nicht.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'mailscan', props: { tag: 'Zeit als Spanne', scans: 1 }, sceneScale: .85, dy: -10 },
  ],
};
