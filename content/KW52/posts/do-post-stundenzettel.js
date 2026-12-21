// Do 24.12. · Post (Standbild, clean) · NEUES Thema 21.12.2026 (Daniel: Lieferantenrechnungen prüft jedes Programm schon)
// Elektrobetrieb: Stundenzettel abtippen. Szene retype: links krummer Papierzettel (messy), rechts saubere Zeilen mit Häkchen.
window.POST = {
  name: 'kw52-do-stundenzettel', theme: 'navy', clean: true,
  slides: [
    { layout: 'stack', outline: 'Elektrobetrieb:', title: 'Stundenzettel abtippen kostet dein Büro', script: 'Stunden.',
      scene: 'retype', props: { left: 'Stundenzettel', right: 'Rechnungsentwurf', messy: true, checks: true } },
  ],
};
