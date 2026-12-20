// Di 22.12. · Reel (Drohnenflug, flight.py Modus split) · Säule 2 Vorher/Nachher · Mist · genau 4 Stationen, Texte wörtlich aus texte.md „## Di 22.12.“
// Mist: Schrift, Outline, Schmuckwort und Icons dunkel (flight3d.html), Kacheln weiß mit dunklem Rand.
// Szenen wie in texte.md: dochub (sources, drei gleiche Mieter-Mails auf ein Blatt), clock ohne Münze, flowpanel, letzte Station ohne Szene.
// clock: neue Option coins: false (Engine KW 52), weil texte.md „ohne Münze“ verlangt; vorher hatte clock immer drei Münzen.
// Station 1 und 3 mit Fließtext: layout bottom bzw. top statt stack, sonst umschließt der Text die Szene und der Flug findet keinen Szenenrahmen.
// Schriftgrößen: Station 1 108, Station 2 und 3 104, Nutzen 120 (größte). Mehr als 120 geht nicht, sonst ist „Sachbearbeiterinnen“ rechts angeschnitten.
// Station 3: heroPad wie KW 49 Di, sonst zerlegt der Flug das breite Panel in vier Einzelstationen. Korrektur KW 52: sceneScale .82 statt .68 (Grafik größer),
// labInk (Beschriftung dunkel), middle: true (Fließtext direkt unter der Überschrift statt am unteren Rand), row: false + hitPad 70 (Panel als eine Station, füllt das Bild).
// tall: diese Werte gelten nur im 9:16-Flug; die 4:5-Fassung für LinkedIn behält sceneScale .68 ohne middle/dy.
// Station 4: Nutzen groß (size 120), kein cta, kein cta_instagram (Daniel, 14.12.2026). ROI-Schritt nur in der Caption.
// Eigene Icons (24er-Raster): Haus-Umschlag (Mieter-Mail), Wohnblock (Verwaltungssoftware), Blatt mit Stift (Antwortentwurf).
window.POST = {
  name: 'kw52-di-mieterfrage', theme: 'mist', depth: .04, label: 'VORHER/NACHHER', flight: true,
  slides: [
    { hook: true, first: 'text', layout: 'bottom', size: 108, outline: 'Hausverwaltung im Dezember:', title: 'dieselbe Mail,', script: 'dutzendfach.',
      p: 'Mieterfrage: Wer hilft, wenn die Heizung an Weihnachten ausfällt?',
      scene: 'dochub', props: { sources: ['Mieter-Mail', 'Mieter-Mail', 'Mieter-Mail'] }, dy: 60 },
    { layout: 'side', size: 104, title: 'Sachbearbeiterinnen tippen dieselbe Antwort. Dringendes bleibt', script: 'liegen.',
      scene: 'clock', props: { coins: false }, sceneScale: .72, dy: -70, heroPad: 120 },
    { layout: 'top', size: 104, sceneScale: .68, tall: { middle: true, sceneScale: .82, dy: 400 }, heroPad: 120, hitPad: 70, row: false, title: 'KI erkennt das Objekt und schreibt den', script: 'Entwurf.',
      p: 'Notdienst und Ansprechpartner kommen aus deiner Verwaltungssoftware.',
      scene: 'flowpanel', props: { status: 'Wartet auf Prüfung', labInk: true, nodes: [
        ['<path d="M3.5 10.5 12 4l8.5 6.5V20h-17Z"/><path d="m3.5 10.5 8.5 6 8.5-6"/>', 'Mieter-Mail'],
        [null, 'KI'],
        ['<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 7h2M13.5 7h2M8.5 11h2M13.5 11h2M8.5 15h2M13.5 15h2"/><path d="M10.5 21v-2.5h3V21"/>', 'Verwaltungssoftware'],
        ['<path d="M13.5 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21H11"/><path d="M13.5 3 18 7.5h-4.5Z"/><path d="M8 11h6M8 14.5h4"/><path d="m13.5 19.5 5.5-5.5 2 2-5.5 5.5h-2Z"/>', 'Antwortentwurf'] ] } },
    { layout: 'center', size: 120, title: 'Sachbearbeiterinnen prüfen, senden und haben Zeit fürs', script: 'Dringende.',
      p: 'Ohne ihren Klick geht keine Antwort raus.', scene: 'none' },
  ],
};
