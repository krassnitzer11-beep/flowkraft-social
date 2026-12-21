// Sa 26.12. · Karussell · Säule 5 Praxisbeispiel · Navy · NEUES Thema 21.12.2026 (Daniel: Sa war wie Di Hausverwaltung)
// Tischlerei: Angebotsanfragen per Mail. Texte wörtlich aus texte.md „## Sa 26.12.“. Slide 2 und 6 mittig (Logo bleibt oben, Engine).
window.POST = {
  name: 'kw52-sa-angebot', theme: 'navy', label: 'PRAXISBEISPIEL',
  slides: [
    { hook: true, first: 'text', layout: 'bottom', size: 130, dy: -120, sceneScale: .85, outline: 'Tischlerei:', title: 'Jede Anfrage wartet tagelang auf dein', script: 'Angebot.',
      scene: 'pile', props: { folder: 'Anfragen' } },
    { layout: 'center', middle: true, size: 104, title: 'Maße, Fotos und Wünsche stecken verstreut in Mails und', script: 'WhatsApps.',
      p: 'Abends tippst du alles ab. Der Kunde wartet.', scene: 'none' },
    { layout: 'stack', num: '01', size: 100, dy: 60, title: 'Die KI liest jede Anfrage und notiert Maße und', script: 'Wünsche.',
      p: 'Was fehlt, markiert sie für dich.', scene: 'extract',
      props: { fields: ['Maße', 'Holzart', 'Wunschtermin'], file: 'Anfrage' } },
    { layout: 'bottom', num: '02', size: 100, dy: -90, sceneScale: .75,   // 21.12.: Abstand zur „02“
      title: 'Aus deinem Leistungskatalog baut sie einen', script: 'Angebotsentwurf.',
      p: 'Direkt in deiner Handwerkersoftware, mit deinen Preisen.', scene: 'folders', props: { out: 'Angebotsentwurf' } },
    { layout: 'stack', title: 'Das Abtippen am Abend fällt weg. Du prüfst und', script: 'schickst.',
      p: 'Den Preis bestimmst immer du.', scene: 'beforeafter',
      props: { before: ['Mails lesen', 'Maße abtippen', 'Positionen suchen'], leftTitle: 'Vorher', rightTitle: 'Nachher: prüfen', fade: .2 } },
    { layout: 'center', middle: true, title: 'Wie lange wartet bei dir ein', script: 'Angebot?',
      p: 'Im KI-ROI-Check gehst du das mit deinen Zahlen durch.',
      cta_instagram: 'Kommentiere ROI', cta: 'KI-ROI-Check auf flowkraft.at', scene: 'none' },
  ],
};
