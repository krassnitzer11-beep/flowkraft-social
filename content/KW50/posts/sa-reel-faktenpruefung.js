// Sa 12.12. · Reel (Drohnenflug, flight.py Modus split) · Säule 5 Praxisbeispiel (Musterprojekt aus der Weiterbildung, kein Kundenprojekt) · Dunkel · vier Stationen
// Instagram/Facebook-Reel mit --kanal instagram. folders mit Beschriftung (Erweiterung KW 50).
// Station 2 (Korrektur 1): roiform als Liste „Vor dem Livegang“ mit Prüffrage 1 bis 3, statt ranking: Der Flug rahmt ranking nur um die Balken-Treffer
// und schneidet das Panel links an (heroPad hilft dort nicht, der Rahmen hängt an den Treffern). roiform trifft drei Felder nebeneinander, der Flug zeigt das ganze Panel.
// Kein Haken, kein „Bestanden“: getestet wird einmal vor dem Start, nicht jede Antwort. roiform dafür aus Do Slide 7 genommen (Do jetzt mailscan).
// datenweg mit sceneScale .68 + heroPad, damit es eine Station ist statt einer Panel-Fahrt.
// Station 4 (Korrektur 1): layout bottom + size 150, damit Knopf und flowkraft.at im Flug ganz im Bild sind; comment kleiner (.78), damit das Eingabefeld nicht links angeschnitten ist.
// Eigene Icons: Sprechblase mit Fragezeichen, Unterlagenstapel (datenweg), Person mit Sprechblase (comment)
window.POST = {
  name: 'kw50-sa-faktenpruefung', theme: 'dark', depth: .04, label: 'PRAXISBEISPIEL',
  slides: [
    { hook: true, first: 'text', layout: 'top', size: 150, outline: 'Kannst du der', title: 'KI-Antwort', script: 'trauen?',
      scene: 'datenweg', sceneScale: .68, dy: 40, heroPad: 260, props: { stations: [
        ['<path d="M4 4.5h16v11h-9l-4.5 4v-4H4Z"/><path d="M10 8.3a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3"/><path d="M12 13.2h.01"/>', 'Frage'],
        ['<path d="M8.5 3h7.5l4 4v11.5H8.5Z"/><path d="M16 3v4h4"/><path d="M5.5 6.5V21H16"/><path d="M11.3 11h5.7M11.3 14.5h5.7"/>', 'Unterlagen'],
        [null, 'Antwort?'] ] } },
    { layout: 'bottom', title: 'Vor dem Start muss sie Prüffragen', script: 'bestehen.',
      scene: 'roiform', props: { title: 'Vor dem Livegang', fields: ['Prüffrage 1', 'Prüffrage 2', 'Prüffrage 3'], result: 'Erst dann live', value: '' }, sceneScale: 1.12, dy: -150 },
    { layout: 'center', title: 'Vorher werden die Unterlagen auf Widersprüche', script: 'geprüft.',
      scene: 'folders', props: { out: 'Geprüft', labels: ['Anleitungen', 'Richtlinien', 'Häufige Fragen'] }, dy: 90 },
    { layout: 'bottom', size: 150, title: 'Heikle Fragen gehen an einen', script: 'Menschen.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'comment', props: { word: 'ROI', title: 'KI-ROI-Check', sub: 'Kostenlos, Link per DM',
        icon: '<circle cx="8.5" cy="9" r="3.3"/><path d="M3 20.5c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5"/><path d="M13.5 3.5h7.5v5.5h-3.2L16 10.8V9h-2.5Z"/>' }, sceneScale: .78, dy: -230 },
  ],
};
