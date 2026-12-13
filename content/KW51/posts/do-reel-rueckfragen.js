// Do 17.12. · Reel (Drohnenflug, flight.py Modus split) · Säule 1 Zeitfresser · Navy · vier Stationen, Texte wörtlich aus texte.md „## Do 17.12.“
// Instagram/Facebook-Reel mit --kanal instagram (Station 4 zeigt dann „Kommentiere ROI“).
// Station 3: neue Szene `pflichtliste` (KW 51) statt `waechter`. Grund: waechter lief in KW 50 (Di-Reel), und eine Liste mit Zeilen
// „Foto / Adresse / Kennzeichen“ zeigt die feste Liste wörtlicher als eine abstrakte Punktlinie. Animation wie in texte.md:
// die Pflichtangaben leuchten nacheinander auf, eine bleibt grau mit „Fehlt noch“.
// hourglass, retype, comment wie in texte.md vorgeschlagen; alle drei liefen auch in KW 50 (Mo, Mi, Sa), ohne passende Alternative:
// hourglass hier mit Text „Offen“ statt Zähler, retype mit messy statt erase, comment mit eigenem Icon.
// Station 3 layout bottom statt stack: bei stack umschließt der Text (Titel oben, p unten) die Szene, der Flug findet dann keinen Szenenrahmen.
// Station 3 und 4: heroPad weitet den Flug-Rahmen (Engine-Erweiterung KW 51), sonst sind Liste und Eingabefeld links angeschnitten.
// Eigene Icons: Kamera (Foto), Ortsmarke (Adresse), Kennzeichen-Schild (pflichtliste), Sprechblase mit Liste (comment).
window.POST = {
  name: 'kw51-do-rueckfragen', theme: 'navy', depth: .04, label: 'ZEITFRESSER', flight: true,
  slides: [
    { hook: true, first: 'text', layout: 'bottom', outline: 'Die Meldung kam.', title: 'Das Foto', script: 'nicht.',
      scene: 'hourglass', props: { text: 'Offen' } },
    { layout: 'stack', title: 'Nachfragen, warten, wieder', script: 'nachfragen.',
      scene: 'retype', props: { left: 'Meldung', right: 'Rückfrage', messy: true } },
    { layout: 'bottom', dy: -330, heroPad: 200, title: 'Eine feste Liste: Foto, Adresse,', script: 'Kennzeichen.',
      p: 'Bei Terminen: Name, Behandlung, Wunschtermin. Bei Störungen: Ort, Gerät. Auch am Telefon.',
      scene: 'pflichtliste', props: { gap: 0, missing: 'Fehlt noch', items: [
        ['<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.8l1.6-2.2h6.2L16.7 7h2.8A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z"/><circle cx="12" cy="12.8" r="3.6"/>', 'Foto'],
        ['<path d="M12 21.5s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11.2-6.5 11.2Z"/><circle cx="12" cy="10.2" r="2.4"/>', 'Adresse'],
        ['<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 7v10"/><path d="M9 12h3M14.5 12h4"/>', 'Kennzeichen'] ] } },
    { layout: 'bottom', size: 150, title: 'Mehr ist von Anfang an', script: 'dabei.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at',
      scene: 'comment', props: { word: 'ROI', title: 'KI-ROI-Check', sub: 'Link per DM',
        icon: '<path d="M4 4.5h16v11h-9l-4.5 4v-4H4Z"/><path d="M8 8.3h.01M10.5 8.3H16M8 11.7h.01M10.5 11.7H16"/>' }, sceneScale: .78, dy: -230, heroPad: 220 },
  ],
};
