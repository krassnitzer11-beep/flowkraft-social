// Sa 02.01. · Post (Standbild, clean) · Säule 4 Rechnet sich das? · Dunkel · Texte wörtlich aus texte.md „## Sa 02.01.“
// Installateur: Lieferschein im Auto, Material nie verrechnet. Szene yeargrid wie in texte.md:
// 24 Kästchen (2 Lieferscheine × 12 Monate), Ergebnis 1.440 €, darunter sichtbar „Beispielrechnung“.
// Engine-Erweiterung KW 53: yeargrid nimmt value als Text ('1.440') und zählt mit Tausenderpunkt hoch.
window.POST = {
  name: 'kw53-sa-lieferscheine', theme: 'dark', clean: true,
  slides: [
    { layout: 'bottom', outline: 'Installateur:', title: 'Lieferschein im Auto, Material nie', script: 'verrechnet.',
      scene: 'yeargrid', dy: 80, props: { title: 'Lieferscheine ohne Rechnung', value: '1.440', unit: '€', note: 'Beispielrechnung', cells: 24, cols: 12 } },
  ],
};
