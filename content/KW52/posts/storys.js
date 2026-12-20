// Storys Mo–Sa (Slide-Nummer = story aus plan.json) · Format Daniel 14.12.2026: Etikett (tag), Problem groß (title + letztes Wort als script),
// darunter Folge, Lösung, Nutzen als steps. Alles wörtlich aus der **Story:**-Zeile des Tages in texte.md, linksbündig, mittig, keine ROI-Zeile, kein cta.
// Ohne Szene: Alle passenden Szenen sind in den Posts der Woche schon vergeben, eine zweite Verwendung verbietet die Abwechslungsregel.
// Story 5 (Fr): NICHT freigegeben (persona-check „manuell prüfen“), steht nur als Platzhalter mit dem Text aus texte.md drin, damit die Nummern stimmen. Wird nicht gerendert.
window.POST = {
  name: 'kw52-story', theme: 'navy',
  slides: [
    { layout: 'center', middle: true, size: 104, tag: 'Preisfragen nach Ladenschluss',   // KW-52-Korrektur: Trennung nach „Strähnen-“, nur „Preisen.“ als Schmuckwort (scriptBreak: Zeilenumbruch statt Leerzeichen, Zeichenfolge unverändert)
      title: 'Salon zu. Kundinnen fragen per WhatsApp nach Strähnen-', script: 'Preisen.', scriptBreak: true, scene: 'none',
      steps: [['Folge', 'Du tippst bis 22 Uhr dieselben Antworten.'], ['Lösung', 'KI antwortet mit deinen festgelegten Sätzen, sammelt Terminwünsche.'], ['Nutzen', 'Morgens bestätigst du jeden Termin selbst, in einem Durchgang.']] },
    { layout: 'center', middle: true, size: 104, tag: 'Hausverwaltung vor Weihnachten',
      title: 'Dutzende Mieter fragen: Wer hilft, wenn die Heizung', script: 'ausfällt?', scene: 'none',
      steps: [['Folge', 'Sachbearbeiterinnen tippen dieselbe Antwort, Dringendes bleibt liegen.'], ['Lösung', 'KI entwirft Notdienstantworten aus der Software, nur mit Auftragsverarbeitungsvertrag.'], ['Nutzen', 'Sachbearbeiterinnen prüfen und senden, Dringendes kommt wieder dran.']] },
    { layout: 'center', middle: true, size: 104, tag: 'Statusanrufe in der Werkstatt',
      title: 'Kunden rufen dauernd an: Ist mein Auto', script: 'fertig?', scene: 'none',
      steps: [['Folge', 'Du wirst ständig unter dem Auto hervorgeholt.'], ['Lösung', 'WhatsApp bei fertig, KI beantwortet Nachfragen aus der Werkstattsoftware.'], ['Nutzen', 'Du schraubst weiter. Anrufen dürfen deine Kunden trotzdem.']] },
    { layout: 'center', middle: true, size: 104, tag: 'Lieferantenrechnung ungeprüft',
      title: 'Elektrobetrieb: Im Büro fehlt die Zeit, Rabatte', script: 'nachzuprüfen.', scene: 'none',
      steps: [['Folge', 'Falsche Preise zahlst du einfach mit.'], ['Lösung', 'KI vergleicht jede Rechnung mit der Bestellung, markiert Abweichungen.'], ['Nutzen', 'Deine Bürokraft schaut nur markierte Rechnungen an.']] },
    { layout: 'center', middle: true, size: 104, tag: 'Absage in der Physiopraxis',   // Story 5 (Fr): nicht freigegeben, Platzhalter
      title: 'Patient sagt um 7:40 per WhatsApp', script: 'ab.', scene: 'none',
      steps: [['Folge', 'Du behandelst, die Stunde bleibt leer.'], ['Lösung', 'KI trägt den Termin aus, schreibt nur Patienten mit Zustimmung.'], ['Nutzen', 'Du legst fest, wer angeschrieben wird, und behandelst weiter.']] },
    { layout: 'center', middle: true, size: 104, tag: 'Musterprojekt Eigentümerversammlung',
      title: 'Hausverwaltung sucht Mails, Angebote und Beschlüsse zum Objekt', script: 'zusammen.', scene: 'none',
      steps: [['Folge', 'Tagelange Vorbereitung, trotzdem fehlt manchmal ein Punkt.'], ['Lösung', 'KI liest alles zum Objekt, entwirft die Tagesordnung zum Prüfen.'], ['Nutzen', 'Du startest mit Übersicht und entscheidest, was draufkommt.']] },
  ],
};
