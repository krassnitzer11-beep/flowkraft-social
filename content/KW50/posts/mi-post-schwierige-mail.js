// Mi 09.12. · Post (Standbild, clean) · Säule 1 Zeitfresser · Dunkel · Quelle für das LinkedIn-Standbild am Do
// retype mit messy + erase (Erweiterung KW 50): links der verwischte Entwurf, rechts wird getippt und wieder gelöscht, nur der Cursor bleibt.
// Abweichung texte.md: Etiketten „Entwurf“ / „Neuer Versuch“ statt „Entwurf 1“, weil das Bild laut texte.md keine Zahl zeigen soll.
window.POST = {
  name: 'kw50-mi-schwierige-mail', theme: 'dark', label: 'ZEITFRESSER', clean: true,
  slides: [
    { layout: 'top', size: 150, title: 'Fünf Zeilen. Seit Tagen im', script: 'Entwurf.',
      scene: 'retype', props: { left: 'Entwurf', right: 'Neuer Versuch', messy: true, erase: true }, sceneScale: 1.08, dy: 80 },
  ],
};
