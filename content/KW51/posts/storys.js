// Storys Mo–Sa (story 1–6 aus plan.json) · reine Textstorys, keine Sticker, Frage als Text · Navy wie KW 50, Szene none (kein Doppel zum Reel)
// Freigegeben (persona-check.json): nur Story 2 (Di), 3 (Mi), 4 (Do), 5 (Fr). Story 1 und 6: nicht freigegeben, Platzhalter ohne Text, wird nicht gerendert.
// Text wörtlich aus der **Story:**-Zeile des Tages, ungekürzt und in Reihenfolge: erster Satz als Headline, der Rest (mit der Frage und „Schreib mir ROI“) als Fließtext.
window.POST = {
  name: 'kw51-story', theme: 'navy', label: 'FRAGE',
  slides: [
    { layout: 'center', title: '', scene: 'none' },   // Story 1 (Mo): nicht freigegeben
    { layout: 'center', middle: true, size: 104, title: 'Eine Eingangsrechnung kommt per Mail, du speicherst sie gleich in einen fixen', script: 'Ordner.',
      p: 'Einmal abgelegt, nie am Wochenende gesucht. Vorher festlegen: wo der Ordner liegt und wer Zugriff hat. Ob Honorarnote, Farbe für den Salon oder Rechnungen fürs Abrechnungsjahr. Welcher Papierkram nervt dich am meisten? Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.', scene: 'none' },
    { layout: 'center', middle: true, size: 104, title: 'Was du nach jedem Auftrag gleich tippst, kann eine Vorlage', script: 'übernehmen:',
      p: 'Terminbestätigung, Rechnung, Antwort auf eine Mieteranfrage. Die Anrede bleibt persönlich. Die Vorlage nimmt nur Tipparbeit ab, niemandem den Platz. Welcher Schritt ist das bei dir? Ein Wort reicht, ich schreib dir selbst zurück. Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.', scene: 'none' },
    { layout: 'center', middle: true, size: 116, title: 'Eine feste Liste verringert Rückfragen, ganz weg sind sie', script: 'nie.',
      p: 'Im Salon Name, Behandlung, Wunschtermin. Im Elektrobetrieb Anschlussort, Leistung, Wunschtermin. Frei schreiben darf jeder, am Telefon gehst du die Liste durch. Was fehlt in Anfragen an dich meistens? Deine Antwort landet als DM in meinem Postfach. Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.', scene: 'none' },
    { layout: 'center', middle: true, size: 104, title: 'Eine Regel für Terminerinnerungen per WhatsApp, E-Mail oder Brief: immer derselbe', script: 'Absender.',
      p: 'Nie ein Zahlungslink, neue Kontodaten nie per Nachricht. Keine Patienten- oder Mieterdaten im Text. Für Kunden der Satz: „Von mir kommt nie ein Zahlungslink. Im Zweifel ruf an.“ Woran erkennen deine Kunden deine Nachrichten? Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.', scene: 'none' },
    { layout: 'center', title: '', scene: 'none' },   // Story 6 (Sa): nicht freigegeben
  ],
};
