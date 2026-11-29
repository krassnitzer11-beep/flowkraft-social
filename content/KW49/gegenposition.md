# Gegenposition KW 49 (30.11.–05.12.2026)

Der Social-Media-Manager schreibt das vor dem Plan, nach Teamregel 6. Ich trenne **Fakt**, **Annahme** und **Vermutung**.

Grundlagen: `CLAUDE.md`, `WOCHE.md`, `tools/woche/PLAN.md`, `docs/flowkraft-voice.md`, `docs/flowkraft-team-regeln.md`, `docs/lead-magnete.md`, `docs/prompt-social-post.md`, `content/analysen/KW48.md` und `KW48-zahlen.json`, `skill/flowkraft-motion-skill/references/scenes.md` und `engine/engine.html` (22 Szenen plus `none`), KW 48 (plan, texte, posts, STATUS, pruefbericht), KW 47 (Branch-Kopie und `content/kw47/`).

## Der Plan in einer Zeile pro Tag

| Tag | Format | Säule | Thema | Einwand | LinkedIn |
|---|---|---|---|---|---|
| Mo 30.11. | Post (Standbild) | 1 Zeitfresser | Monatsende: der Überblick über deinen Betrieb steckt in mehreren Programmen | – | – |
| Di 01.12. | Reel (Drohnenflug) | 2 Vorher/Nachher | Nach dem Gespräch beim Kunden: was vereinbart wurde, als Sprachnotiz festhalten statt im Kopf behalten | – | Video 4:5 aus diesem Reel |
| Mi 02.12. | Karussell (7 Slides) | 3 Haltung | Kundendaten und KI: was du klärst, bevor du einen KI-Dienst nutzt | (Skepsis gegenüber KI, kein Standard-Einwand) | – |
| Do 03.12. | Post (Standbild) | 1 Zeitfresser | Lange Unterlagen lesen: Vertrag, Bedingungen, Kleingedrucktes | – | Standbild 4:5 aus diesem Post |
| Fr 04.12. | Reel (Drohnenflug) | 2 Vorher/Nachher | Bewertungen: zufriedene Kunden, aber niemand bittet sie darum | – | – |
| Sa 05.12. | Karussell (7 Slides) | 4 Rechnet sich das? | Einwand „zu teuer“: woraus die Kosten einer Automatisierung bestehen | **„Zu teuer“**, zum ersten Mal direkt | – |

- Formatfolge Post, Reel, Karussell, Post, Reel, Karussell. KW 48 hatte Reel, Karussell, Post, Reel, Post, Karussell. Die Reels liegen nicht an Nachbartagen. Mo bis Fr haben ein anderes Format als in KW 48, nur Sa ist wieder ein Karussell, weil das Kostenthema mehrere Slides braucht (Fakt, Vergleich der beiden plan.json).
- Samstag ist Säule 4, weil KW 48 am Samstag Säule 5 hatte (CLAUDE.md: Samstag wechselt).
- LinkedIn (Fakt, `tools/woche/build.py` Zeilen 33–55): `linkedin_video` entsteht nur bei Reels, `linkedin_bild` nur bei Posts. Di ist selbst ein Reel und damit Quelle für das Di-Video. Do ist selbst ein Post und damit Quelle für das Do-Standbild. Beide um 18:00, die Texte stehen in `texte.md` unter „Di 01.12.“ und „Do 03.12.“. Den Do-Post nehme ich statt Mo, weil „Kleingedrucktes“ auf LinkedIn sachlicher wirkt als ein Satz zum Monatsende. Mo wäre als Quelle genauso möglich, falls der Prüfer den Do-Post kippt.

## Warum diese Woche scheitern könnte

### 1. „Zu teuer“ ohne Preis bleibt eine halbe Antwort (größtes inhaltliches Risiko)
- **Fakt:** Es gibt keine freigegebenen flowkraft-Preise. Preise erfinden ist verboten (CLAUDE.md, Voice 10).
- **Folge:** Der Samstag kann nicht sagen, was eine Automatisierung kostet. Er kann nur zeigen, **woraus** die Kosten bestehen (einmal einrichten, laufende Gebühren pro Monat, deine Zeit für Einführung und Pflege) und dass die Gegenrechnung für jeden Betrieb anders ausfällt. Genau diese Gegenrechnung ist der KI-ROI-Check, darum passt der Schritt hier am besten. **Vermutung:** Ein skeptischer Leser liest „Es kommt drauf an“ als Ausweichen. Gegenmaßnahme: eine ehrliche Grenze in Klartext. Wenn die laufenden Kosten die gesparte Zeit auffressen, ist es zu teuer, dann lass es.
- **Abgrenzung (Pflicht):** KW 48 Do rechnete den Wert deiner eigenen Abendstunde (60 €, 276 h). KW 47 Sa hatte die drei Fragen „oft, gleich, ungeliebt“ und „bei einem Nein von Hand billiger“. Beides ist am Samstag tabu: kein Stundenwert, kein Abend, keine Checkliste über die Aufgabe. Der Samstag schaut auf die **Kostenseite der Lösung**, nicht auf die Aufgabe.
- **Förderung:** KMU.DIGITAL nur, wenn `recherche` eine aktuelle offizielle Quelle für Dezember 2026 findet, und dann klar als österreichisches Programm. Sonst ganz weglassen. **Annahme:** Ohne Förderhinweis fehlt Lesern in Österreich ein echtes Argument. Mit dem Hinweis fühlen sich Leser in Deutschland und der Schweiz nicht angesprochen. Das entscheidet der Prüfer, nicht ich.
- **Für Daniel:** Solange es keine Preisspanne gibt, bleibt jede Antwort auf „zu teuer“ unvollständig. Das stand schon in der KW-48-Gegenposition und ist weiter offen.

### 2. Der KI-ROI-Check ist sechsmal der Schritt, aber niemand im Team weiß genau, was er liefert
- **Fakt:** Das Formular ist seit 28.11.2026 live (`docs/lead-magnete.md`). Was es abfragt und was der Nutzer danach bekommt, steht in keinem Dokument im Repository.
- **Risiko:** Die Hinführungen versprechen etwas, das der Check nicht hält (Regel: „Nie versprechen, was der Check nicht liefert“). **Auftrag an `recherche`:** die Seite https://www.flowkraft.at/ki-check/ lesen und in `recherche.md` festhalten, was sie fragt und verspricht. Die Copy formuliert nur innerhalb dieser Angaben. Wenn die Seite nicht erreichbar ist: neutral bleiben („rechnet mit dir durch, ob sich das bei dir lohnt“), keine Ergebnisse, keine Dauer, keine Ersparnis.
- **Risiko Gleichklang:** Sechs Posts mit „Kommentiere ROI und du bekommst den Link zum kostenlosen KI-ROI-Check.“ Der Satz ist fest (Daniel, 28.11.2026), also muss der Satz davor pro Thema anders sein. Hinführungen siehe Aufträge unten. Der Prüfer vergleicht die sechs Hinführungssätze nebeneinander.
- **Voraussetzungen, die Daniel noch erledigen muss (Fakt, CLAUDE.md 28.11.2026):** Link im LinkedIn-Profil und in der Instagram-Bio eintragen. Ohne Profil-Link läuft der LinkedIn-Schritt „über den Link in meinem Profil“ ins Leere. Für „ROI“-Kommentare und DMs gibt es keine Automatik. Der Community-Agent entwirft die Antworten, Daniel schickt sie ab. Kommen viele Antworten, kostet das Daniel selbst Zeit. Das ist ehrlich gesagt der Zeitfresser, über den die Woche spricht.
- **Widerspruch Mi:** Ausgerechnet der Datenschutz-Post schickt den Leser auf ein Formular, das Daten abfragt. **Auftrag an `recherche`:** prüfen, ob auf flowkraft.at eine Datenschutzerklärung zum Formular steht. Fehlt sie, setzt der Prüfer Mi auf rot. Daniel entscheidet, ob der Mi-Post dann trotzdem mit dem Check endet.

### 3. Datenschutz ist Rechtsgebiet, und falsche Aussagen schaden mehr als gar keine
- **Fakt:** DSGVO gilt in Österreich und Deutschland, die Schweiz hat ein eigenes Datenschutzgesetz. Voice 10 verlangt offizielle Quellen.
- **Folge:** Mi bleibt bei **Fragen, die du stellen darfst** (Wo liegen die Daten? Werden sie zum Trainieren verwendet? Gibt es das schriftlich?) und behauptet nichts über Pflichten, Strafen oder einzelne Anbieter. Begriffe wie „Auftragsverarbeitung“ nur, wenn `recherche` sie mit einer offiziellen Quelle belegt (EUR-Lex bzw. Behörde), mit Erklärung im selben Satz und mit Hinweis auf die Schweiz. Ehrliche Grenze auf einer Slide: „Das ist keine Rechtsberatung.“ Keine Anbieternamen, keine Logos.
- **Vermutung:** Der Post kann Angst machen, obwohl die Voice Angstmache verbietet. Er muss ruhig bleiben: Die Fragen nehmen dir die Sorge, nicht umgekehrt.

### 4. Zwei Posts zeigen „KI fasst zusammen“ (Di, Do)
- **Annahme:** Ein Leser, der Di und Do sieht, könnte zweimal dieselbe Fähigkeit erkennen: Aus Text wird eine kurze Fassung.
- **Abgrenzung:** Di handelt von **deinen eigenen Worten nach dem Gespräch** (gesprochen, damit nichts vergessen wird, Ergebnis ist eine Notiz mit „wer macht was bis wann“). Do handelt von **fremden langen Unterlagen** (lesen, die wenigen wichtigen Stellen markieren, du liest sie selbst). Di darf das Wort „zusammenfassen“ nicht als Kern haben, Do nicht „Sprachnotiz“ oder „Gespräch“. Mi liegt dazwischen und beantwortet die Frage, die beide aufwerfen (wohin gehen die Daten?). Das ist Ergänzung, keine Wiederholung. Mi verwendet trotzdem weder Verträge noch Sprachnotizen als Beispiel.

### 5. Bewertungen (Fr) liegen im Ablauf nahe an den Zahlungserinnerungen (KW 48 Mo)
- **Fakt:** Beide Male geht nach dem Auftrag eine vorbereitete Nachricht an den Kunden, und ein Mensch gibt sie frei.
- **Abgrenzung:** Gegenstand und Gefühl sind anders: dort Geld eintreiben (unangenehm), hier um eine Empfehlung bitten (vergessen, nicht unangenehm). Tabu am Freitag: „erinnern“, „Rechnung“, „offen“, „bezahlt“, „nachlaufen“. Der Freitag zeigt den Moment, in dem der Kunde zufrieden ist und niemand fragt.
- **Vermutung:** Bewertungen sind eher Marketing als Büro. Für Werkstätten und Salons zählen sie trotzdem (Annahme, keine Quelle). Wenn `recherche` keine belastbare Aussage zur Bedeutung von Bewertungen für lokale Betriebe findet, kommt keine Zahl in den Post, nur die Alltagsszene.

### 6. Das Kleingedruckte (Do) darf nicht nach Rechtsberatung klingen
- Der Post sagt nicht, dass KI Verträge prüft. Er sagt, dass KI dir zeigt, **wo** du selbst genau lesen solltest. Keine Seitenzahl ohne Kennzeichnung (eine „40 Seiten“-Zahl im Bild ist eine Behauptung). Keine Ausschreibungen als Beispiel, weil daraus Angebote werden (KW 47 Di). Beispiele: Liefer- und Zahlungsbedingungen eines Lieferanten, Mietvertrag, Versicherungsbedingungen. Datenschutzfragen gehören Mi, nicht Do.

### 7. Szenen: Alle 22 Szenen liefen schon in KW 48
- **Fakt:** KW 48 hat jede der 22 Szenen genau einmal verwendet (Grep über `content/KW48/posts/*.js`). „Möglichst keine aus KW 48“ geht also nur mit neuen Szenen.
- **Fakt:** Die Feed-Posts brauchen diese Woche 21 Szenen (Reels je 4, Karussells je 7 minus 1 bis 2 Textslides, Posts je 1). 22 sind da, drei davon schlage ich als **neu** vor (`datenweg`, `sterne`, `waage`). Mit Ersatz aus dem Bestand geht es auch ohne neue Szenen.
- **Nachbarregel über die Wochengrenze:** Sa 28.11. (KW 48) und Mo 30.11. sind Nachbar-Posts. Mo darf deshalb keine dieser Szenen nehmen: `waechter`, `pile`, `extract`, `folders`, `roiform`, `zuerst`.
- **Risiko Laufzeit:** Der Sonntags-Lauf in KW 48 ist nach Recherche abgebrochen, die Mail kam vor dem Ende (Fakt, KW-48-STATUS). Drei neue Szenen kosten Zeit. **Entscheidung:** Der Designer baut zuerst die bestehenden Szenen ein und nur dann neue Szenen, wenn Zeit bleibt. Für jede neue Szene steht unten ein Ersatz. Neue Szenen gehen in die Engine und in `references/scenes.md`; die Mac-Kopie des Skills muss Daniel abgleichen.

### 8. Storys: wieder reine Textstorys
- **Entscheidung:** Die 6 Storys sind wie in KW 48 reine Textstorys (`scene: 'none'`, große Schrift mittig).
- **Begründung:** (1) Die Regel „jede Szene höchstens einmal pro Woche“ gilt auch für Storys. Im Feed bleibt nach diesem Plan höchstens eine Szene übrig (siehe Tabelle unten), und sechs neue Story-Szenen an einem Sonntag sind nicht machbar. (2) Eine Story hat ab 28.11. eine feste Aufgabe: „Schreib mir ROI“. Ein ruhiger Text ohne Animation lässt die Aufforderung stehen. (3) KW 48 hat die Textstorys einmal sauber gerendert, das ist erprobt.
- **Form:** Pro Story ein Satz aus dem Thema des Tages als Frage, auf die die Antwort „ROI“ ist, dann die Form aus `docs/lead-magnete.md`: „Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.“ So gibt es genau einen Schritt. Eine zweite Frage („erzähl mir per DM …“) wäre ein zweiter Schritt und fällt weg. Antworten kommen per DM, keine Sticker.
- **Offen für Daniel** (seit KW 48): Textstorys als festes Format bestätigen oder Story-Szenen bauen lassen.

### 9. Messen geht weiterhin nicht
- **Fakt:** Analyse KW 48: 0 veröffentlichte Posts, keine Kennzahlen, LinkedIn 5 Follower (+3), Facebook 0, Instagram nicht verbunden. `zu_wenig_daten: true`.
- **Folge:** Kein Plan-Element stützt sich auf Ergebnisse. Formate, Uhrzeit und Säulen folgen Daniels Vorgaben. Der LinkedIn-Zuwachs von +3 ist kein Beleg für irgendetwas.
- **Offen:** CLAUDE.md sagt nicht, ob KW 49 der erste echte Lauf ist oder ein dritter Testlauf. „flowkraft Freigabe“ ist aus und geht nur auf Daniels ausdrückliches Ja an, nachdem die Make-Warteschlange geleert ist. Der Plan behandelt die Woche so, als würde sie veröffentlicht, ändert daran aber nichts.

### 10. Säulen über zwei Wochen
- **Fakt:** KW 48: Säule 1 ×1, 2 ×1, 3 ×2, 4 ×1, 5 ×1. KW 49: 1 ×2, 2 ×2, 3 ×1, 4 ×1, 5 ×0. Zusammen: 1 ×3, 2 ×3, 3 ×3, 4 ×2, 5 ×1.
- **Annahme:** Der Fahrplan liegt nicht im Repository. „Nah am Fahrplan“ messe ich an gleichmäßiger Verteilung plus Samstagsregel. Säule 5 kommt nur jeden zweiten Samstag und bleibt deshalb dünn.
- **Warum kein Praxisbeispiel unter der Woche:** Von den fünf Use Cases in Voice 10 ist der Fehlerwächter verbraucht (KW 48). Kundenservice-Agent und Sales-Agent mit Lead-Priorisierung kollidieren mit „Anfragen beantworten“ (KW 47), das Wissenssystem mit „Dateien suchen“ (KW 47 Fr: „findest du sie mit einer Frage“), die Meetingvorbereitung mit „Termine“ (KW 47) und mit dem Di-Thema dieser Woche. Außerdem fehlt `docs/praxisbeispiele.md` weiterhin. Das KW-48-Karussell wurde gelb, weil ein Beispiel frei gewählt war.
- **Für Daniel:** Für Säule 5 in KW 50 braucht es neues freigegebenes Material, oder die Regel „kein Thema aus den letzten 4 Wochen“ wird für Praxisbeispiele gelockert. Sonst gibt es am Sa 12.12. kein Praxisbeispiel, das nicht wiederholt.

### 11. Die Themen werden knapp
- **Vermutung:** Nach zwei Wochen sind die naheliegenden Büro-Zeitfresser verbraucht (Termine, Angebote, Anfragen, Ablage, Zahlungen, Stunden). Drei der sechs Themen dieser Woche liegen schon an der Grenze eines alten Themas (Fr an Zahlungserinnerungen, Mo an Excel-Listen, Do an Dateien suchen). Mit der 4-Wochen-Regel wird KW 50 noch enger. Ab KW 51 werden die KW-47-Themen wieder frei.
- **Vorschlag an Daniel:** Die 4-Wochen-Regel auf „kein gleicher Winkel“ statt „kein gleicher Gegenstand“ präzisieren, oder eine Themenliste freigeben.

### 12. Ein-Personen-Betriebe
- Keiner der sechs Posts setzt ein Team voraus. Mo, Di, Do und Sa funktionieren ausdrücklich auch allein. „Deine Leute“ höchstens dort, wo es passt (Mi: wer im Betrieb KI-Dienste nutzt).

## Warum kein Thema doppelt ist

### Gegen die letzten 4 Wochen
Fakt: Quellen sind `origin/claude/woche-KW47`, `origin/claude/woche-KW48` (als Kopie gelesen) und die Probewoche `content/kw47/`. Einen Branch für KW 46 gibt es nicht (`git branch -a`), KW 46 hatte nur Testposts mit den KW-47-Texten. Die zwölf Themen der letzten Wochen: Termine/Terminmails, Angebote schreiben, Excel-Listen, Anfragen beantworten, Dateien suchen/Ablage, drei Fragen vor dem Automatisieren (KW 47); Zahlungserinnerungen, ohne IT-Abteilung, Stundenzettel, Abendbüro/eigene Stunde, Team entscheidet mit, Fehlerwächter (KW 48).

| Neues Thema | Nächstes altes Thema | Warum es nicht dasselbe ist | Tabu in der Copy |
|---|---|---|---|
| Mo Monatsüberblick | KW 47 Mi Excel-Listen; KW 48 Mo Zahlungserinnerungen; KW 48 Mi Stundenzettel („am Monatsende“) | KW 47 Mi war Haltung („deine Leute beim Kunden, nicht in Excel“), hier geht es um dich als Chef und die Frage „Wie lief der Monat?“. Offene Rechnungen sind nicht das Beispiel. „Monatsende“ steht in KW 48 nur als Zeitpunkt für die Stundenzettel (Grep über texte.md), der Gegenstand war dort die Arbeitszeit. | „Excel“, „Liste“, „offene Rechnungen“, „Stunden“, „abtippen“ |
| Di Vereinbarungen festhalten | KW 47 Termine, Anfragen, Angebote; KW 48 Stundenzettel | Kein Kalender, keine neue Anfrage, kein Angebot. Gegenstand ist, was nach einem Gespräch abgemacht ist. Kein Zettel, kein Abtippen. | „Termin“, „Anfrage“, „Angebot“, „Zettel“, „abtippen“ |
| Mi Kundendaten und KI | keins | Datenschutz, DSGVO, Verträge, Bewertungen, Sprachnotizen und „zu teuer“ kommen in KW 47 und KW 48 nicht vor (Grep über texte.md beider Wochen und der Probewoche). | Anbieternamen, Rechtsbehauptungen ohne Quelle |
| Do Kleingedrucktes | KW 47 Fr Dateien suchen | Dort: Wo ist die Datei? Hier: Die Unterlage liegt vor dir, sie ist nur zu lang. Lesen statt finden. | „suchen“, „finden“, „Ordner“, „Ablage“, „Ausschreibung“ |
| Fr Bewertungen | KW 48 Mo Zahlungserinnerungen | Siehe Risiko 5: Empfehlung statt Geld. | „erinnern“, „Rechnung“, „offen“, „bezahlt“ |
| Sa Zu teuer | KW 48 Do Abendbüro; KW 47 Sa drei Fragen | Siehe Risiko 1: Kostenseite der Lösung statt Wert der eigenen Stunde oder Eignung der Aufgabe. | Stundenwert, „Abend“, „oft, gleich, ungeliebt“, „von Hand billiger“ |

### Innerhalb der Woche
Sechs Gegenstände: Betriebszahlen, mündliche Vereinbarungen, Datenweg, lange Unterlagen, Kundenbewertungen, Kosten der Lösung. Nah beieinander liegen:
- **Di und Do** (beide „KI macht aus viel Text wenig“): siehe Risiko 4.
- **Mi und Do** (Nachbarn): Do erwähnt nicht, wohin Unterlagen gehen. Mi nimmt keine Verträge als Beispiel.
- **Mo und Sa** (beide Zahlen): Mo fragt nach Zahlen über den Betrieb, Sa nach Kosten einer Lösung. Mo rechnet nicht.
- **Mo und Do** (beide Säule 1, beide Standbild): Mo ist Zahlen aus mehreren Programmen, Do ist ein einzelnes langes Dokument. Mo darf nicht „lesen“ als Schmerz nehmen, Do nicht „zusammentragen“.

## Szenen-Vorschlag für den Designer

Regeln: jede Szene höchstens einmal in der Woche, keine Szene in zwei Nachbar-Posts (auch Sa 28.11. → Mo 30.11.), jedes Icon höchstens einmal in der Woche und neu gestaltet, keine fremden Logos (Kürzel-Chips). Der Designer darf tauschen, solange die Regeln halten.

| Tag | Variante (Vorschlag) | Szenen | Ersatz für neue Szenen |
|---|---|---|---|
| Mo Post | `mist` (clean) | `dochub` mit Chips aus drei Programmen (z. B. „Kasse“, „Buch“, „Bank“), die zu einem Blatt werden | – |
| Di Reel | `dark` | 1 `pin` (Tag „Beim Kunden“), 2 `hourglass` (Text statt Zähler, z. B. „Wer weiß es noch?“), 3 `extract` (Felder „Was“, „Wer“, „Bis wann“), 4 `flowpanel` (Sprachnotiz → F → Notiz → Haken; Status neu formulieren). Letzte Station mit `cta_instagram` und `cta`. | – |
| Mi Karussell | `navy` | 1 **neu** `datenweg` (Kundendaten wandern durch Stationen, an einer steht ein Fragezeichen), 2 `mailscan` (Tag „Kundendaten“), 3 `folders` (out „Wo liegen sie?“), 4 `beforeafter` (gestrichen wird, was nicht hineingehört), 5 `roiform` als Formular ohne Euro („Schriftlich?“, `value` ✓), 6 `none` (Ergebnis), 7 `calculator` (Schritte für den Check, letzte Slide mit beiden CTAs) | `datenweg` → `waechter` (Auge: „Wer schaut mit?“) |
| Do Post | `dark` (clean) | `pile` (Folder „Vertrag“, die Lupe zeigt auf eine markierte Stelle) | optional neu `markieren`, sonst `pile` |
| Fr Reel | `mist` | 1 **neu** `sterne` (fünf Sterne bleiben leer, dann füllen sie sich), 2 `clock` (Tage vergehen, `coin` z. B. „★“), 3 `zuerst` (a „Du“, b „Kunde“: du gibst frei, dann geht es raus), 4 `comment` mit `word: 'ROI'` als letzte Station | `sterne` → `retype` (links „Gesagt“, rechts „Geschrieben“) |
| Sa Karussell | `dark` | 1 **neu** `waage` (Kosten gegen Zeit, die Waage pendelt), 2 `chaos` (`count: false`, „Was kostet das?“), 3 `ranking` (drei Kostenarten), 4 `calendar` (laufend jeden Monat; keine Termine, keine Mails, `itemIcon` neu), 5 `yeargrid` nur mit gekennzeichneter Beispielrechnung, sonst `none`, 6 `none` (ehrliche Grenze), 7 `none` oder `team` mit beiden CTAs | `waage` → `none` mit großem Hook (nicht `feierabend`, das Abend-Motiv gehört KW 48 Do) |

Kontrolle:
- Benutzt: dochub, pin, hourglass, extract, flowpanel, mailscan, folders, beforeafter, roiform, calculator, pile, clock, zuerst, comment, chaos, ranking, calendar, yeargrid (18 Bestand) + datenweg, sterne, waage (3 neu). Frei bleiben: retype, feierabend, team, waechter (Ersatz).
- Nachbarn: Mo/Di, Di/Mi, Mi/Do, Do/Fr, Fr/Sa teilen keine Szene. Mo nimmt nichts aus KW 48 Sa.
- `comment` mit „ROI“ nur im Fr-Reel. Das Reel hat keine LinkedIn-Fassung, auf Facebook wird ein „ROI“-Kommentar mit Link beantwortet (lead-magnete.md). Im Di-Reel steht `comment` bewusst nicht, weil daraus das LinkedIn-Video wird.
- `roiform` (Mi) und `calculator` (Mi) zeigen keine Euro und kein Ergebnis, damit nichts nach versprochener Ersparnis aussieht.
- `yeargrid` zeigt fest 240 Kästchen (KW-47-Prüfbericht). Zahl und Bild müssen zusammenpassen, sonst weglassen.
- Mist-Test: Mo (Standbild) und Fr (Reel) laufen in `mist` mit dunkler Schrift.

## Aufträge pro Post (für recherche, copywriter, designer)

Für alle: Du (auch LinkedIn), DACH-Raum, keine erfundenen Zahlen, Preise, Kunden, Beispielrechnungen kennzeichnen, Hook höchstens 7 Wörter mit starkem Schlusswort, Caption 50–150 Wörter, 3–5 Hashtags (LinkedIn höchstens 3, kein Link). **Jeder Post endet mit dem KI-ROI-Check** in der Form aus `docs/lead-magnete.md`: Instagram der feste Satz, davor ein Satz aus dem Thema; Facebook mit Link; LinkedIn „über den Link in meinem Profil“; Karussell und Reel letzte Slide `cta_instagram: 'Kommentiere ROI'` und `cta: 'KI-ROI-Check auf flowkraft.at'`; Standbild ohne CTA im Bild. Kein „folgen“, „speichern“, „teilen“ als Abschluss. Die Tabu-Wörter aus der Tabelle oben gelten.

### Mo 30.11. · Post · Säule 1 · Monatsüberblick
- **Szene:** Monatsletzter. Wie lief der November? Die Antwort steckt in Kasse, Buchhaltung und Bank, und du setzt sie im Kopf zusammen.
- **Satz im Bild:** einer, der hängen bleibt, ohne Zahl. **Lösung in der Caption:** Die Zahlen kommen von selbst auf ein Blatt.
- **Hinführung zum Check:** Welche Zahl dir am meisten fehlt, ist eine gute erste Frage für den KI-ROI-Check.

### Di 01.12. · Reel · Säule 2 · Vereinbarungen festhalten (LinkedIn-Video)
- **Vorher:** Beim Kunden wird viel abgemacht, im Auto ist die Hälfte weg. **Nachher:** Sprachnotiz noch beim Kunden, daraus wird eine Notiz mit „was, wer, bis wann“, du prüfst sie kurz.
- **Optional** eine gekennzeichnete Beispielrechnung in Minuten, keine Zahlen aus KW 47/48 (nicht 132 h, 220 h, 73 h, 276 h, 60 €).
- **Grenze:** Die Notiz ist ein Entwurf. Was abgemacht ist, bestätigst du.
- **Hinführung:** Wie viel Zeit das Nacharbeiten nach Gesprächen bei dir kostet, rechnet der Check mit dir durch.
- **LinkedIn Di:** eigener, sachlicher Text, Abschnitt „Di 01.12.“.

### Mi 02.12. · Karussell (7) · Säule 3 · Kundendaten und KI
- **Schmerzpunkt:** Du würdest gern einen KI-Dienst nutzen, aber da stehen Kundendaten drin.
- **Ideen:** wo liegen die Daten; werden sie zum Trainieren verwendet; was gehört gar nicht hinein; gibt es das schriftlich. Ruhig, ohne Angst.
- **Grenze:** keine Rechtsberatung, Schweiz eigenes Gesetz, nur mit Quelle.
- **Hinführung:** Erst klären, dann rechnen: Der Check zeigt, welcher Ablauf es wert ist. (Nur wenn die Datenschutzerklärung zum Formular vorhanden ist, siehe Risiko 2.)

### Do 03.12. · Post · Säule 1 · Kleingedrucktes (LinkedIn-Standbild)
- **Szene:** Lieferbedingungen, Versicherungsbedingungen, Mietvertrag: lang, und wichtig sind ein paar Stellen.
- **Satz im Bild:** ohne unbelegte Seitenzahl. **Grenze in der Caption:** KI zeigt, wo du genau lesen solltest. Lesen und entscheiden tust du.
- **Hinführung:** Welche Unterlagen dich jeden Monat Zeit kosten, gehört in die Rechnung des Checks.
- **LinkedIn Do:** eigener Text, Abschnitt „Do 03.12.“.

### Fr 04.12. · Reel · Säule 2 · Bewertungen
- **Vorher:** Der Kunde ist zufrieden, sagt es dir, und dabei bleibt es. **Nachher:** Ein paar Tage nach dem Auftrag liegt eine freundliche Bitte vorbereitet da, du schickst sie ab.
- **Grenze:** Nur Kunden, die du fragen willst. Keine gekauften oder vorgeschriebenen Bewertungen.
- **Hinführung:** Ob sich das bei deiner Zahl an Aufträgen lohnt, rechnet der Check mit dir aus.

### Sa 05.12. · Karussell (7) · Säule 4 · Zu teuer
- **Einwand:** „Das ist zu teuer.“ Ernst nehmen.
- **Ideen:** einmal einrichten; laufende Gebühren; deine Zeit für Einführung und Pflege; die Gegenrechnung ist bei jedem Betrieb anders.
- **Grenze:** Wenn die laufenden Kosten die gesparte Zeit auffressen, ist es zu teuer. Dann lass es.
- **Hinführung:** Genau diese Gegenrechnung ist der KI-ROI-Check.

### Storys 1–6 (`posts/storys.js`)
Reine Textstorys, `scene: 'none'`, mittig. Je eine Frage aus dem Thema des Tages, auf die die Antwort „ROI“ ist, dann „Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.“ Keine Sticker, keine zweite Frage. Sechs verschiedene Fragen, kein Satz wie in KW 48.
