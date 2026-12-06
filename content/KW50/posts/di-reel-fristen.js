// Di 08.12. · Reel (Drohnenflug, flight.py Modus split) · Säule 2 Vorher/Nachher · Mist mit dunkler Schrift und abgesetzten Kacheln (contrast) · vier Stationen
// LinkedIn-Video = diese Slides als 4:5 (neutrale Fassung mit cta). Instagram/Facebook-Reel mit --kanal instagram.
// calendar mit Monatskürzeln statt Zahlen (months als Liste). waechter ohne Text in der Szene (Frage steckt in der Headline).
// extract ohne Datum und ohne Intervall (nur Platzhalterbalken). Eigene Icons: Prüfplakette (calendar), Checkliste, Glocke mit Punkt, Person mit Telefon (flowpanel)
window.POST = {
  name: 'kw50-di-fristen', theme: 'mist', contrast: true, depth: .04, label: 'VORHER / NACHHER',
  slides: [
    { hook: true, first: 'text', layout: 'center', size: 150, outline: 'Fällig im Frühling.', title: 'Gemerkt im', script: 'Herbst.',
      scene: 'calendar', props: { months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], head: 'Prüfungen', items: ['Fällig', 'Vergessen', 'Gemerkt'], hot: [3, 6, 9],
        itemIcon: '<circle cx="12" cy="9.5" r="6.5"/><path d="M12 6v3.5l2.3 1.5"/><path d="M8.3 14.9 7 21l5-2 5 2-1.3-6.1"/>' }, dy: -70 },
    { layout: 'top', title: 'Jedes Gerät hat seine eigene', script: 'Frist.',
      scene: 'waechter', props: { steps: 5, gap: 3 }, dy: 40 },
    { layout: 'bottom', size: 110, title: 'Alle Fristen auf einer Liste. Vorher kommt eine', script: 'Meldung.',
      scene: 'flowpanel', sceneScale: .68, dy: -340, heroPad: 260, props: { status: 'Meldung vorher', nodes: [
        ['<rect x="5" y="3.5" width="14" height="17.5" rx="2"/><path d="M9 3.5V5.8h6V3.5"/><path d="m8.3 10.6 1.3 1.3 2.1-2.3M13.6 10.8h2.6M8.3 15.6l1.3 1.3 2.1-2.3M13.6 15.8h2.6"/>', 'Fristenliste'],
        [null, 'flowkraft'],
        ['<path d="M6.5 15.5V11a5.5 5.5 0 0 1 8.6-4.5"/><path d="M17.5 11.2v4.3L19 18H5l1.5-2.5"/><path d="M10 21h4"/><circle cx="18.2" cy="6" r="2.4"/>', 'Meldung'],
        ['<circle cx="9" cy="7.5" r="3.5"/><path d="M3 20c.6-3.4 2.9-5.4 6-5.4 1.3 0 2.4.3 3.3 1"/><rect x="15" y="11.5" width="6" height="10" rx="1.4"/><path d="M17.3 19.3h1.4"/>', 'Du'] ] } },
    { layout: 'top', title: 'Die Prüfung vereinbarst', script: 'du.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'extract', props: { fields: ['Gerät', 'Zuletzt geprüft', 'Nächste Prüfung'], file: 'Fristenliste' }, dy: -20 },
  ],
};
