# KW 53 – Status (28.12.2026 bis 02.01.2027)

Produktion am 27.12.2026 (Sonntags-Lauf). Freigabeseite: siehe freigabe-link.txt. Nur Entwürfe, nichts eingeplant.

## Ergebnis
- **Produziert (8 Zernio-Entwürfe):** Mo Karussell (Werkstatt-Postfach nach dem Urlaub), Mi Karussell (Kosmetikerin, Mailbox), Do Standbild (Hausmeisterdienst, Objektfotos), Sa Standbild (Installateur, Lieferscheine, Beispielrechnung 1.440 €). Je Instagram und Facebook.
- **Nicht produziert (Text nach 3 Überarbeitungen unter Kunden Ø 7):** Di Reel (Reinigungsfirma, Ausfall um 6 Uhr, Ø 6,5), Fr Reel (Bäckerei, Feier-Bestellungen, Ø 6,0), alle 6 Storys (Ø 6,0–6,5), LinkedIn privat Di (kein Reel) und Do (Ø 6,5), LinkedIn Firma Mi (Ø 6,5).
- Damit fehlen diese Woche: beide Reels, damit auch die Drohnen-Reels, alle Storys und alle LinkedIn-Posts. Die Texte liegen fertig in texte.md; wenn Daniel einzelne trotzdem will, geht das wie in KW 52 über daniel-freigabe.json und eine Nachproduktion.

## Was schwierig war
- Der Prüfer hat in Runde 1 bis 3 Di, Fr und Sa wegen Wiederholung aus KW 49–52 abgelehnt; Fr hat dreimal das Thema gewechselt (Gasthaus Feieranfrage → Allergene → Salon-Gutschein → Bäckerei). Fr-Bäckerei hat keine passende Persona (Sabine ist Friseurin).
- Die Personas bremsen vor allem mit Kosten-, Datenschutz- und Software-Fragen, die ein Post ohne Beleg nicht beantworten kann (Ideen dazu in content/ideen.md).
- Ampel: Mo, Mi, Do, Sa gelb (Szenen teils wie KW 52, Story/LinkedIn des Tages nicht frei), Di und Fr rot.

## Technik (neu in diesem Lauf)
- Drohnen-Reel zusätzlich: plan.json-Feld "flug" (eigene Post-Datei), gate.py prüft dessen Texte, build.py rendert es mit flight.py (Optionen --ohne-flug, --nur-flug), drafts.py legt keinen Zernio-Entwurf an, sondern eine Vergleichskarte auf der Freigabeseite (vergleich.json). Diese Woche nicht benutzt, weil kein Reel frei war.
- Engine: yeargrid nimmt value als Text mit Tausenderpunkt ("1.440"). Skill-Kopie auf dem Mac abgleichen.
