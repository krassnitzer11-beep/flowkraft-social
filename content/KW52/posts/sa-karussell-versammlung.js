// 21.12.2026 (Daniel): Slide 2 und 6 senkrecht mittig (middle), CTA-Knopf mittig (Engine), „Musterprojekt aus der Weiterbildung“ raus.
// Sa 26.12. · Karussell · Säule 5 Praxisbeispiel (Musterprojekt) · Navy · Texte wörtlich aus texte.md „## Sa 26.12.“
// Szenen wie in texte.md: pile, none, extract, folders, beforeafter, none.
// Hinweis: pile, extract, folders und beforeafter liefen auch in KW 51; für Suchen, Auslesen, Ablegen und Vorher/Nachher
// gibt es keine passendere freie Szene.
// Hook: first: 'text' (Schrift vor der Szene, Karussell startet leer). Slide 2: Szene none, das Hereinfliegen von Mails/Angeboten/Beschlüssen kann none nicht.
// Slide 2: lh 1.1 (Korrektur KW 52), sonst berührt das „g“ von „Eigentümerversammlung“ die Zeile darunter.
// Slide 5: beforeafter mit fade .2 (Korrektur KW 52, vorher .5 zu blass), damit die gestrichenen Aufgaben lesbar bleiben. Engine-Erweiterung KW 52: folders-Pille für langes out einzeilig.
window.POST = {
  name: 'kw52-sa-versammlung', theme: 'navy', label: 'PRAXISBEISPIEL',
  slides: [
    { hook: true, first: 'text', layout: 'bottom', size: 130, dy: -120, sceneScale: .85, outline: 'Hausverwaltung:', title: 'Wo war nochmal der alte', script: 'Beschluss?',
      scene: 'pile', props: { folder: 'Objekt' } },
    { layout: 'center', middle: true, size: 96, lh: 1.1, title: 'Vor der Eigentümerversammlung alles zum Objekt einzeln', script: 'zusammensuchen.',
      p: 'Mails, Angebote, Beschlüsse. Trotzdem fehlt manchmal ein Punkt.', scene: 'none' },
    { layout: 'stack', num: '01', size: 100, dy: 60, title: 'Die KI liest alles zum', script: 'Objekt.',
      p: 'Mails, Angebote und das letzte Protokoll.', scene: 'extract',
      props: { fields: ['Beschluss', 'Angebot', 'Offene Frage'], file: 'Offene Punkte' } },
    { layout: 'bottom', num: '02', size: 100, dy: 0, sceneScale: .8, title: 'Die KI ordnet nach offenen Punkten und baut einen', script: 'Entwurf.',
      p: 'Tagesordnung mit den passenden Unterlagen, bereit zum Prüfen.', scene: 'folders', props: { out: 'Tagesordnung-Entwurf' } },
    { layout: 'stack', title: 'Du startest mit einer Übersicht statt mit leerem Blatt und', script: 'prüfst.',
      p: 'Rechtlich bewertet die KI nichts.', scene: 'beforeafter',
      props: { before: ['Mails suchen', 'Angebote suchen', 'Beschlüsse suchen'], leftTitle: 'Vorher', rightTitle: 'Nachher: prüfen', fade: .2 } },
    { layout: 'center', middle: true, title: 'Wo sucht dein Büro am', script: 'längsten?',
      p: 'Im KI-ROI-Check gehst du das für deine Verwaltung durch.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
