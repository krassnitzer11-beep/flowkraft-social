// Do 24.12. · Post (Standbild, clean) · Säule 4 Rechnet sich das? · Navy · Texte wörtlich aus texte.md „## Do 24.12.“
// Szene: neue Szene `abgleich` (KW 52) statt `pflichtliste`. Grund: pflichtliste lief in KW 51 (Do-Reel), und hier fehlt nichts,
// sondern Rechnung und Bestellung werden verglichen: pro Zeile zwei Wertfelder ohne Zahlen, „=“ mit Haken, beim Preis „≠“ und „Weicht ab“.
// Szenen-Texte wie in texte.md: title „Rechnung gegen Bestellung“, Zeilen „Menge“, „Rabatt“, „Preis“, gap Preis, missing „Weicht ab“. Keine Zahl im Bild.
// Eigene Icons (24er-Raster): Paket (Menge), Prozent (Rabatt), Euro (Preis).
window.POST = {
  name: 'kw52-do-lieferantenpreis', theme: 'navy', label: 'NACHGERECHNET', clean: true,
  slides: [
    { layout: 'top', size: 112, dy: 70, outline: 'Elektrobetrieb, Rabatt vereinbart.', title: 'Aber auch', script: 'verrechnet?',
      scene: 'abgleich', props: { title: 'Rechnung gegen Bestellung', gap: 2, missing: 'Weicht ab', items: [
        ['<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/><path d="m7.8 5.2 8.4 4.6"/>', 'Menge'],
        ['<circle cx="7.2" cy="7.2" r="2.7"/><circle cx="16.8" cy="16.8" r="2.7"/><path d="M18.5 5.5 5.5 18.5"/>', 'Rabatt'],
        ['<path d="M17.5 6.4A7 7 0 1 0 17.5 17.6"/><path d="M4.5 10.2h8.5M4.5 13.8h8.5"/>', 'Preis'] ] } },
  ],
};
