# Gegenposition KW 50 (07.–12.12.2026)

Der Social-Media-Manager schreibt das vor dem Plan, nach Teamregel 6. **Fakt**, **Annahme** und **Vermutung** sind getrennt.

Grundlagen: `CLAUDE.md`, `WOCHE.md`, `tools/woche/PLAN.md`, `docs/flowkraft-voice.md`, `docs/flowkraft-team-regeln.md`, `docs/lead-magnete.md`, `docs/prompt-social-post.md`, `docs/personas/README.md`, `content/ideen.md` (main und alle `origin/claude/woche-*`), `content/analysen/KW49.md`, `skill/flowkraft-motion-skill/SKILL.md` und `references/scenes.md` (25 Szenen plus `none`), KW 47, 48 und 49 (plan, texte, gegenposition, posts, STATUS, recherche) sowie die Probewoche `content/kw47/`.

## Der Plan in einer Zeile pro Tag

| Tag | Format | Säule | Thema | Einwand | LinkedIn |
|---|---|---|---|---|---|
| Mo 07.12. | Karussell (7 Slides) | 3 Haltung | Keine Vertretung: Wer dein Büro übernimmt, wenn du zwischen den Feiertagen zusperrst | **„Nur was für große Firmen“** | – |
| Di 08.12. | Reel (Drohnenflug) | 2 Vorher/Nachher | Fristen im eigenen Betrieb: Prüfungen und Wartungen, die nur einer im Kopf hat | – | Video 4:5 aus diesem Reel |
| Mi 09.12. | Post (Standbild) | 1 Zeitfresser | Die schwierige Mail: fünf Zeilen, die du seit Tagen vor dir herschiebst | – | Quelle für das Do-Standbild |
| Do 10.12. | Karussell (7 Slides) | 4 Rechnet sich das? | Das fehlende Teil: was eine Extrafahrt zum Großhandel kostet (Beispielrechnung) | – | Standbild 4:5 aus dem Mi-Post |
| Fr 11.12. | Post (Standbild) | 3 Haltung | KI-Klartext: Viele Abläufe brauchen keine KI, sondern eine feste Regel | (berührt KI-Skepsis, kein Standard-Einwand) | – |
| Sa 12.12. | Reel (Drohnenflug) | 5 Praxisbeispiel | Musterprojekt Wissenssystem mit Faktenprüfung: Antwort nur mit Quelle, sonst „steht nicht drin“ | – | – |

- **Formatfolge** Karussell, Reel, Post, Karussell, Post, Reel. KW 49 war Post, Reel, Karussell, Post, Reel, Karussell: Mo, Mi, Do, Fr und Sa haben diese Woche ein anderes Format, nur Di bleibt Reel. Gegen KW 48 (Reel, Karussell, Post, Reel, Post, Karussell) sind Mo, Di, Do und Sa anders (Fakt, Vergleich der plan.json).
- **Warum Di Reel bleibt (Fakt, `tools/woche/build.py` Zeilen 36–59):** `linkedin_video` entsteht nur bei Reels, `linkedin_bild` nur bei Posts. Das Di-Video soll aus einem Reel am selben oder am Vortag kommen. Ein Mo-Reel hätte die Folge wieder an KW 47/48 angenähert, darum ist Di selbst das Reel.
- **LinkedIn Do aus dem Mi-Post:** Do ist diesmal ein Karussell. Das Do-Standbild kommt aus dem Mi-Post (so auch in KW 48). „Die Mail, die du seit Tagen vor dir herschiebst“ ist auf LinkedIn sachlich genug und spricht Chefs in allen drei Ländern an. Texte stehen in `texte.md` unter „Di 08.12.“ und „Do 10.12.“, beide 18:00.
- **Reels nicht an Nachbartagen** (Di, Sa). Die beiden Karussells (Mo, Do) und die beiden Standbilder (Mi, Fr) liegen auch nicht nebeneinander.
- **Samstag Säule 5**, weil KW 49 am Samstag Säule 4 hatte (CLAUDE.md: Samstag wechselt).
- **Feld `szene_vorschlag`** in `plan.json` ist nur ein Hinweis für den Designer. Fakt: `build.py`, `drafts.py`, `freigabe.py`, `notify.py` und `common.py` lesen die Posts nur über feste Schlüssel (`tag`, `format`, `post`, `datum`, `zeit`, `texte`, `story`, `linkedin`). Ein zusätzliches Feld stört nicht.

## Warum diese Woche scheitern könnte

### 1. Säule 5 hat kein freies Material (größtes inhaltliches Risiko)
- **Fakt:** `docs/praxisbeispiele.md` fehlt weiter (KW-49-STATUS). Voice 10 nennt fünf Use Cases aus Daniels Weiterbildung. Der Fehlerwächter lief in KW 48. Die anderen vier stoßen an Themen der letzten 4 Wochen: Kundenservice-Agent und Sales-Agent an „Anfragen“ (KW 47 Do), Meetingvorbereitung an „Termine“ (KW 47 Mo) und „Vereinbarungen nach dem Gespräch“ (KW 49 Di), das Wissenssystem an „Dateien suchen“ (KW 47 Fr).
- **Entscheidung:** **Wissenssystem mit Faktenprüfung**, und zwar nur der Teil **Faktenprüfung**. Gegenstand ist nicht „wo liegt die Datei“, sondern „kann ich einer KI-Antwort trauen“: Die Antwort kommt nur aus den freigegebenen Unterlagen des Betriebs, zeigt ihre Quelle, und wenn nichts drinsteht, sagt das System genau das. Das ist der häufigste Einwand skeptischer Leser gegen KI („die erfindet doch was“) und in KW 47 nicht vorgekommen (Grep über KW-47-texte: „Quelle“, „erfinden“, „prüfen“ als Gegenstand: kein Treffer im Fr-Karussell, dort ging es um Ablage und Suchzeit).
- **Warum nicht ein freies „Musterbeispiel aus dem Büroalltag“:** CLAUDE.md sagt, Säule 5 sind Use Cases und Musterprojekte aus Daniels Weiterbildung. Ein selbst ausgedachtes Beispiel als Säule 5 zu verkaufen, wäre näher an „erfunden“ als ein Use Case aus der Liste in Voice 10. KW 48 Sa wurde gelb, weil das Beispiel frei gewählt war.
- **Kennzeichnung (Pflicht):** „Musterprojekt aus meiner Weiterbildung, kein Kundenprojekt“ in der Caption, „Beispielablauf“ im Reel. Keine Ergebnisse, keine Trefferquote, keine Testwerte, solange Daniel keine nennt. Keine Garantie: nicht „erfindet nichts“, sondern „ist so gebaut, dass es die Quelle zeigt; nachlesen kannst du selbst“.
- **Annahme:** Das Musterprojekt aus der Weiterbildung arbeitet so (Antwort aus eigenen Unterlagen, mit Quellenangabe, Abbruch ohne Beleg). Das beschreibt das übliche Prinzip solcher Systeme, nicht Daniels konkretes Projekt. **Für Daniel:** bitte bestätigen oder korrigieren. Ohne `docs/praxisbeispiele.md` erwartet der Plan beim Prüfer Gelb, nicht Rot.
- **Ehrliche Grenze:** Das System kennt nur, was in den Unterlagen steht. Sind die Unterlagen alt oder falsch, ist die Antwort es auch.

### 2. Der Einwand „nur was für große Firmen“ kam schon in KW 48
- **Fakt:** KW 48 Di hieß „Automatisieren ohne IT-Abteilung“. Daniel will die Einwände regelmäßig aufgegriffen haben (CLAUDE.md), die 4-Wochen-Regel verbietet aber das **Thema**, nicht den Einwand.
- **Abgrenzung:** KW 48 argumentierte mit der **Größe des Vorhabens** (ein Ablauf, kein Server, keine IT-Leute). Mo KW 50 argumentiert mit der **fehlenden Vertretung**: Eine große Firma hat ein Sekretariat und jemanden, der einspringt. Bei dir hängt das Büro an dir oder an einer Person. Wenn du zwischen den Feiertagen zusperrst, wartet im Jänner alles. Gerade deshalb hilft dir ein Stück Büro, das im Hintergrund weiterläuft, mehr als einem Konzern.
- **Tabu am Mo:** „IT-Abteilung“, „Server“, „ein Ablauf reicht“, „1 bis 50 Leute“ als Pin-Tag (KW 48 Di), Szene `pin`. Kein automatisches Beantworten von Anfragen als Beispiel (KW 47 Do). Kein „Frist“ (Di).
- **Vermutung:** „Zwischen den Feiertagen zu“ trifft am 07.12. den richtigen Zeitpunkt: Wer Betriebsurlaub plant, plant ihn jetzt. In Deutschland und der Schweiz sperren nicht alle Betriebe zu; Copy deshalb „Urlaub, krank oder zwischen den Feiertagen“, nicht nur Betriebsurlaub.
- **Ein-Personen-Betrieb:** Der Post ist für Solo-Andrea der stärkste der Woche („keine Vertretung“ ist ihr Hauptschmerz laut `docs/personas/README.md`). Er darf „deine Leute“ nicht voraussetzen.

### 3. Di 08.12. ist in Österreich Feiertag
- **Fakt:** Mariä Empfängnis ist gesetzlicher Feiertag in Österreich (Handel darf öffnen), in Deutschland normaler Arbeitstag, in der Schweiz nur in einigen katholischen Kantonen und in Liechtenstein frei.
- **Vermutung:** Österreichische Leser scrollen am Feiertag eher privat, LinkedIn-Reichweite in Österreich dürfte niedriger sein, in Deutschland normal. Keine Daten dazu (Analyse KW 49: 0 Posts). Die Zeit bleibt 18:00 (Daniel).
- **Entscheidung:** Kein Feiertagsbezug im Bild, im Hook oder im LinkedIn-Text, weil er Deutschland ausschließt (Verwaltungs-Katrin). Das Di-Thema ist ruhig und ohne Druck. Höchstens ein Halbsatz in der Caption, wenn er auch ohne Feiertag funktioniert (z. B. „Ein ruhiger Tag ist ein guter Tag, um nachzuschauen, was demnächst fällig ist.“). Nicht nötig.

### 4. Zwei Posts zeigen „rechtzeitig Bescheid wissen“ (Di und Do)
- **Annahme:** Wer Di und Do sieht, könnte zweimal dasselbe Prinzip erkennen: Etwas meldet sich, bevor es zu spät ist.
- **Abgrenzung:** Di handelt von **Daten** (Prüfung, Wartung, Nachweis läuft ab), Do von **Material** und rechnet die **Extrafahrt**. Do zeigt als Lösung nicht die Warnung, sondern die **gesammelte Bestellung**: Was fehlt, landet auf einer Liste, daraus wird einmal pro Woche ein Bestellentwurf, du schickst ihn ab. Tabu Di: „Lager“, „bestellen“, „Material“. Tabu Do: „Frist“, „fällig“, „Erinnerung“, „Kalender“. Mi liegt dazwischen und hat einen ganz anderen Gegenstand.

### 5. Zwei Haltungs-Posts und zwei Mal „KI macht einen Entwurf“
- **Mo und Fr** sind beide Säule 3. Mo beantwortet einen Einwand gegen Automatisierung, Fr ist KI-Klartext. Fr nimmt kein Beispiel aus dieser Woche und keins aus den letzten 4 Wochen. Vorschlag: im Bild nur der Satz, in der Caption ein neutrales „Wenn das passiert, dann mach das“.
- **Fr und Sa** sind Nachbarn und berühren beide die Frage „Wann braucht es KI?“. Fr: oft reicht eine Regel, KI erst bei Sprache und Unschärfe. Sa: wo KI eingesetzt wird, muss man sehen, woher die Antwort kommt. Fr erwähnt kein „Erfinden“ und keine Quellen, Sa sagt nicht „Regel statt KI“.
- **Mi** (schwierige Mail) und KW 47 Do (Anfragen: „Die Antwort ist vorbereitet“) teilen den Entwurf als Werkzeug. Gegenstand ist aber nicht die Routine-Anfrage, sondern die **eine unangenehme Mail**, die liegen bleibt (Reklamation beantworten, Nein sagen, einen Fehler zugeben). Tabu Mi: „Anfrage“, „Rechnung“, „Zahlung“, „mahnen“ (KW 48 Mo), „Preis“, „Preiserhöhung“ (Nähe zu „zu teuer“ KW 49 Sa). Grenze: Den Ton bestimmst du, abschicken tust du.

### 6. Do rechnet mit einer Extrafahrt, die es so vielleicht nicht gibt
- **Fakt:** Es gibt keine belegten Zahlen zu Fahrten zum Großhandel. Die Rechnung ist eine **Beispielrechnung** mit sichtbaren Annahmen (Minuten pro Fahrt, Fahrten pro Monat). Keine Zahlen aus KW 47–49 wiederholen (nicht 132 h, 220 h, 73 h, 276 h, 60 €).
- **Annahme:** Für Werkstatt-Wolfgang und Handwerks-Harald ist das Alltag, für Salon-Sabine (Farbe, Pflegeprodukte) und Solo-Andrea (Verbrauchsmaterial) kleiner, für Verwaltungs-Katrin kaum. **Vermutung:** Katrin bewertet Do niedrig. Das nehme ich in Kauf, weil Di, Mi und Sa für sie besonders gut passen (Wartungsfristen in Objekten, Mieterbeschwerden, Hausordnung).
- **Ehrliche Grenze (Pflicht):** Wer ein kleines Lager hat und es im Kopf behält, braucht das nicht. Dann lass es.
- **Kein Wert für die Stunde:** Der Stundenwert lief in KW 48 Do. Do rechnet in Zeit (Fahrt plus Warten) und nennt Euro nur, wenn die Annahme sichtbar dasteht.

### 7. Der KI-ROI-Check sechsmal als Schritt
- **Fakt (KW-49-Recherche, Seite gelesen am 29.11.2026):** Der Check fragt u. a. nach Zeitfressern, Programmen, „Wo passieren Fehler oder geht etwas verloren?“ (mit „Infos stecken in Köpfen“), Freitext „Welche Aufgabe würdest du am liebsten nie wieder machen?“. Der Report liefert eine geschätzte Zeitersparnis als Spanne, drei Ideen mit Aufwand und geschätzter Ersparnis, einen Quick Win „auch ganz ohne mich“, einen Vorschlag zum Anfangen. **Er nennt keine Kosten, keine Euro-Ersparnis, keine Garantie.** „Zwölf kurze Fragen“ nicht wiederholen (es sind elf plus Kontakt).
- **Risiko Gleichklang:** Der Instagram-Satz ist fest. Deshalb hat jeder Tag unten eine eigene Hinführung, die an genau eine Stelle des Checks andockt. `recherche` prüft, ob die Seite noch so aussieht.
- **Risiko Versprechen:** Do darf nicht sagen, der Check rechne die Fahrtkosten. Er schätzt nur die Zeitseite.
- **Offen bei Daniel (CLAUDE.md 28.11.2026):** Link im LinkedIn-Profil und in der Instagram-Bio. Ohne Profil-Link läuft der LinkedIn-Schritt ins Leere. Für „ROI“-Kommentare gibt es keine Automatik.

### 8. Fristen (Di) dürfen nicht nach Rechtsauskunft klingen
- **Fakt:** Prüfintervalle (Feuerlöscher, Leitern, elektrische Geräte, Hebebühnen) sind in Österreich, Deutschland und der Schweiz unterschiedlich geregelt. Ich kenne keine belegte Zahl, die für alle drei Länder stimmt.
- **Entscheidung:** Kein Intervall, kein Gesetz, keine Norm im Post, außer `recherche` belegt es mit offizieller Quelle und Landesangabe. Der Post zeigt den Schmerz („Wann war die letzte Prüfung? Das weiß nur einer.“) und den Ablauf (alle Fristen an einem Ort, rechtzeitig eine Meldung an dich, du vereinbarst den Termin). Keine Strafen, keine Angst. Kein Kundentermin, keine Termin-Mails (KW 47 Mo).
- **Grenze:** Die Meldung ersetzt nicht, dass jemand die Prüfung macht.

### 9. Szenen: Mit 25 Szenen geht die Woche auf, für die Storys bleibt fast nichts
- **Fakt:** Die Feed-Posts brauchen 22 Szenen (Karussells je 6 plus eine Textslide, Reels je 4, Standbilder je 1). Es gibt 25 plus `none`.
- **Nachbarregel über die Wochengrenze:** Sa 05.12. (KW 49) nutzte `waage`, `chaos`, `ranking`, `calendar`, `team`, `roiform`. Mo nimmt keine davon.
- **Entscheidung:** Keine neuen Szenen. Der Designer gestaltet Icons neu und variiert Props. Vorschlag unten, Tausch erlaubt, solange die Regeln halten.
- **Storys** bleiben reine Textstorys (`scene: 'none'`), wie in KW 48 und 49, Variante `navy` (KW 49: `dark`). Grund: Nach dem Feed bleiben drei Szenen frei (`feierabend`, `team`, `sterne`), sechs Storys bräuchten sechs. Offen bei Daniel seit KW 48: Textstorys bestätigen oder Story-Szenen bauen lassen.

### 10. Messen geht weiter nicht
- **Fakt:** Analyse KW 49: 0 veröffentlichte Posts, keine Kennzahlen, LinkedIn 11 Follower (+6, ohne Posts, Ursache unklar), Facebook 0, Instagram nicht verbunden. Nichts im Plan stützt sich auf Ergebnisse.
- **Offen:** Ob KW 50 veröffentlicht wird, entscheidet Daniel auf der Freigabeseite. „flowkraft Freigabe“ ist laut CLAUDE.md aus; Einschalten nur auf sein ausdrückliches Ja und nach dem Leeren der Make-Warteschlange.

### 11. Die Themen werden knapp (Fortsetzung aus KW 49)
- **Vermutung:** Diese Woche hält die 4-Wochen-Regel nur mit Themen, die näher am Rand von Büroautomatisierung liegen (Materialbestellung, interne Fristen, schwierige Mail). Ab KW 51 werden die KW-47-Themen frei (Termine, Angebote, Excel, Anfragen, Suchen, drei Fragen), dann wird es leichter.
- **Weiter offen für Daniel:** Regel auf „kein gleicher Winkel“ statt „kein gleicher Gegenstand“ präzisieren oder eine Themenliste freigeben. `docs/praxisbeispiele.md` anlegen (Säule 5 im Wechsel alle zwei Wochen).

### 12. Keine Förderung, keine Preise
- **Fakt (KW-49-STATUS):** KMU.DIGITAL ist ausgeschöpft und wird 2027 nicht fortgeführt. Es gibt keine freigegebene Preisspanne. Diese Woche keine Förder- und keine Preisaussage, auch nicht in den Hinführungen.

## Säulen über zwei Wochen

- **Fakt:** KW 49: Säule 1 ×2, 2 ×2, 3 ×1, 4 ×1, 5 ×0. KW 50: 1 ×1, 2 ×1, 3 ×2, 4 ×1, 5 ×1. Zusammen: 1 ×3, 2 ×3, 3 ×3, 4 ×2, 5 ×1.
- **Annahme:** Der Fahrplan liegt nicht im Repository. „Nah am Fahrplan“ heißt hier gleichmäßig plus Samstagsregel. Säule 5 bleibt durch die Samstagsregel dünn; ein zweites Praxisbeispiel unter der Woche gibt das Material nicht her (Risiko 1).

## Persona-Mix

| Persona | stark | schwach |
|---|---|---|
| Werkstatt-Wolfgang (KFZ, 12 MA, AT) | Do Material, Di Fristen (Hebebühne, Geräte) | Fr (abstrakt) |
| Salon-Sabine (6 MA, AT) | Mi schwierige Mail (No-Show ansprechen), Mo | Di |
| Handwerks-Harald (25 MA, AT) | Do Material, Di Fristen | Sa |
| Solo-Andrea (allein, AT) | Mo keine Vertretung, Mi | Do, Sa (wer fragt das System?) |
| Verwaltungs-Katrin (9 MA, DE) | Di (Wartungsfristen in Objekten), Mi (Mieterbeschwerde), Sa (Hausordnung) | Do |

Kein Post setzt ein Team voraus, außer Sa teilweise (Copy: „du oder wer bei dir im Büro sitzt“). Keine Austriazismen in Hooks, keine österreichischen Programme, kein „Jänner“ im Hook (in der Caption mit „Januar“ für DE abwägen, Copywriter entscheidet; „Jänner“ nur, wenn „im neuen Jahr“ nicht reicht).

## Warum kein Thema doppelt ist

### Gegen die letzten 4 Wochen
**Fakt:** Quellen sind `origin/claude/woche-KW47`, `-KW48`, `-KW49` (als Kopie gelesen) und `content/kw47/`. Einen Branch für KW 46 gibt es nicht; KW 46 hatte nur Testposts mit den KW-47-Texten. `content/ideen.md` ist auf main leer (nur Überschrift) und auf keinem Woche-Branch vorhanden, es gab also nichts zu übernehmen oder zu streichen.

Die 18 Themen der letzten 4 Wochen: Termine, Angebote, Excel-Listen, Anfragen, Dateien suchen, drei Fragen (KW 47); Zahlungserinnerungen, ohne IT-Abteilung, Stundenzettel, Abendbüro, Team entscheidet mit, Fehlerwächter (KW 48); Monatsüberblick, Vereinbarungen nach dem Gespräch, Kundendaten und KI, Kleingedrucktes, Bewertungen, zu teuer (KW 49).

| Neues Thema | Nächstes altes Thema | Warum es nicht dasselbe ist | Tabu in der Copy |
|---|---|---|---|
| Mo Keine Vertretung | KW 48 Di ohne IT-Abteilung; KW 48 Do Abendbüro | Gleicher Einwand, anderer Grund: fehlende Vertretung statt Größe des Vorhabens. Kein Abend, kein Stundenwert. | „IT-Abteilung“, „Server“, „Abend“, „Anfrage beantworten“, `pin` |
| Di Fristen im Betrieb | KW 47 Mo Termine; KW 48 Sa Fehlerwächter | Keine Kundentermine, keine Termin-Mails. Der Fehlerwächter überwacht einen laufenden Ablauf, hier geht es um Daten, die ablaufen. | „Termin-Mail“, „Kunde bucht“, „Ablauf hängt“ |
| Mi Schwierige Mail | KW 47 Do Anfragen; KW 48 Mo Zahlungserinnerungen | Nicht die Routine-Anfrage und nicht die Mahnung, sondern die eine unangenehme Nachricht, die liegen bleibt. | „Anfrage“, „Rechnung“, „mahnen“, „Preis“ |
| Do Fehlendes Teil | KW 48 Do Abendbüro; KW 49 Sa zu teuer | Rechnet nicht die eigene Stunde und nicht die Kosten der Lösung, sondern die Zeit für Extrafahrten. | Stundenwert, „Abend“, „Kosten der Automatisierung“ |
| Fr Regel statt KI | KW 47 Sa drei Fragen; KW 48 Di ohne IT | Nicht „lohnt sich Automatisieren?“, sondern „braucht es dafür überhaupt KI?“. Keine Checkliste „oft, gleich, ungeliebt“. | „oft, gleich, ungeliebt“, „IT-Abteilung“ |
| Sa Faktenprüfung | KW 47 Fr Dateien suchen; KW 49 Do Kleingedrucktes; KW 49 Mi Kundendaten | Nicht finden, nicht lesen, nicht Datenschutz, sondern: Woher kommt die Antwort, und was passiert, wenn nichts drinsteht. | „suchen“, „Ordner“, „Ablage“, „Vertrag“, „Datenschutz“ |

### Innerhalb der Woche
Sechs Gegenstände: Vertretung, interne Fristen, unangenehme Mail, Material, Werkzeugwahl, Herkunft einer Antwort. Nah beieinander liegen Di/Do (Risiko 4), Mo/Fr und Fr/Sa (Risiko 5). Weitere Paare:
- **Mo und Di:** Mo spricht über dich und deine Abwesenheit, Di über Fristen, die unabhängig von dir ablaufen. Mo nennt keine Fristen, Di keinen Urlaub.
- **Mi und Sa:** beide Text und KI. Mi: KI schreibt einen Entwurf, du gibst den Ton vor. Sa: KI beantwortet eine Frage aus deinen Unterlagen. Mi sagt nichts über Quellen, Sa nichts über Formulieren.

## Szenen-Vorschlag für den Designer

Regeln: jede Szene höchstens einmal in der Woche, keine Szene in Nachbar-Posts (auch Sa 05.12. → Mo 07.12.), jedes Icon höchstens einmal und neu gestaltet, keine fremden Logos. Variante pro Tag anders als in KW 49.

| Tag | Variante (KW 49) | Szenen |
|---|---|---|
| Mo Karussell | `navy` (mist) | 1 `zuerst` (a „Du“, b „Vertretung“ gestrichen), 2 `pile` (folder „Nach dem Urlaub“), 3 `none`, 4 `mailscan` (tag „Dringend“), 5 `hourglass` (`text` „Wartet“), 6 `beforeafter` (2 Punkte, ehrliche Grenze), 7 `calculator` (`blank`, beide CTAs) |
| Di Reel | `mist` (dark) | 1 `calendar` (`months: true`, ein Monat leuchtet zu spät), 2 `waechter` (Punkt bleibt grau: „Wer weiß es noch?“), 3 `flowpanel` (Liste → F → Meldung → du), 4 `extract` (Felder „Was“, „Fällig“, „Wer“), letzte Station mit `cta_instagram` und `cta`, **kein** `comment` (LinkedIn-Fassung) |
| Mi Post | `dark` (navy) | `retype` (links „Entwurf 1“, rechts wird getippt und gelöscht; `messy`) |
| Do Karussell | `navy` (dark) | 1 `pin` (tag „Großhandel“, Icon neu), 2 `chaos` (`badge: false`, „Teil fehlt“), 3 `clock` (`coin` neu), 4 `yeargrid` nur mit gekennzeichneter Beispielrechnung, sonst `none`, 5 `dochub` (`sources` drei Zettel → ein Bestellentwurf), 6 `none` (Grenze), 7 `roiform` als Formular ohne Euro, beide CTAs |
| Fr Post | `mist` (mist, bewusst gleich: Haltungs-Standbild hell) | `waage` (left „Regel“, right „KI“) |
| Sa Reel | `dark` (dark, wie die Referenz „Termine“) | 1 `datenweg` (Frage wandert zu den Unterlagen, letzte Station „?“), 2 `folders` (`out` „Quelle“), 3 `ranking` (`labels` drei Unterlagen, die mit der Antwort wird markiert), 4 `comment` (`word: 'ROI'`, `title`/`sub` neu, nicht KMU.DIGITAL) |

Kontrolle:
- Benutzt (22): zuerst, pile, mailscan, hourglass, beforeafter, calculator, calendar, waechter, flowpanel, extract, retype, pin, chaos, clock, yeargrid, dochub, roiform, waage, datenweg, folders, ranking, comment. Frei: feierabend, team, sterne.
- **Konflikt:** `ranking`, `chaos`, `calendar`, `waage`, `roiform` liefen in KW 49 Sa. Nachbar von KW 49 Sa ist nur Mo KW 50; Mo nutzt keine davon. Do, Di, Fr und Sa sind keine Nachbarn von KW 49 Sa.
- Nachbarn KW 50: Mo/Di, Di/Mi, Mi/Do, Do/Fr, Fr/Sa teilen keine Szene.
- `pin` nicht am Mo (KW 48 Di, gleicher Einwand). `comment` nur im Sa-Reel, weil es keine LinkedIn-Fassung hat.
- `waage` am Fr: gleiche Szene wie KW 49 Sa, nicht Nachbar. Props und Beschriftung neu.
- Wenn `flowpanel` im Di-Reel wieder `heroPad` braucht: siehe KW 49 Di.

## Aufträge pro Post (für recherche, copywriter, designer)

Für alle: Du (auch LinkedIn), DACH-Raum, keine erfundenen Zahlen, Preise, Kunden, Förderungen. Beispielrechnungen kennzeichnen. Hook höchstens 7 Wörter mit starkem Schlusswort, drei Varianten. Caption 50–150 Wörter, 3–5 Hashtags (LinkedIn höchstens 3, kein Link). Karussell 6–8 Slides. **Jeder Post endet mit dem KI-ROI-Check** in der Form aus `docs/lead-magnete.md`: Instagram der feste Satz, davor die Hinführung des Tages; Facebook mit Link; LinkedIn „über den Link in meinem Profil“; Karussell und Reel letzte Slide `cta_instagram: 'Kommentiere ROI'` und `cta: 'KI-ROI-Check auf flowkraft.at'`; Standbild ohne CTA im Bild. Kein „folgen“, „speichern“, „teilen“. Tabu-Wörter aus der Tabelle oben gelten.

### Mo 07.12. · Karussell (7) · Säule 3 · Keine Vertretung · Einwand „nur was für große Firmen“
- **Einwand ernst nehmen:** Große Firmen haben ein Sekretariat und eine Vertretung. Du hast dich.
- **Ideen pro Slide:** Hook; zwischen den Feiertagen zu, im neuen Jahr liegt alles da; in der großen Firma springt jemand ein; bei dir hängt das Büro an einer Person; was im Hintergrund weiterlaufen kann (Eingang vorsortiert: was heute, was diese Woche, was warten kann); ehrliche Grenze; Schritt.
- **Grenze:** Entscheiden, Kunden anrufen, Angebote freigeben tust du, wenn du wieder da bist. Nicht alles läuft ohne dich, und das soll es auch nicht.
- **Hinführung zum Check:** Womit du anfangen kannst, wenn alles an dir hängt, steht im Report des KI-ROI-Checks.
- **Ein-Personen-Betrieb:** muss ausdrücklich gemeint sein.

### Di 08.12. · Reel · Säule 2 · Fristen im Betrieb (LinkedIn-Video)
- **Vorher:** Wann war die letzte Prüfung der Leitern, der Feuerlöscher, der Geräte? Das weiß einer, und der ist gerade nicht da. Man merkt es, wenn es schon vorbei ist.
- **Nachher:** Alle Fristen an einem Ort, rechtzeitig vorher eine Meldung an dich mit dem, was zu tun ist. Du vereinbarst die Prüfung.
- **Beispiele** für alle Branchen und Länder ohne Intervall-Zahl. Hausverwaltung: Wartungen in den Objekten.
- **Grenze:** Die Meldung erledigt die Prüfung nicht.
- **Hinführung:** Wo bei dir etwas untergeht, ist eine der Fragen im KI-ROI-Check.
- **LinkedIn Di:** eigener, sachlicher Text, Abschnitt „Di 08.12.“, kein Feiertagsbezug.

### Mi 09.12. · Post (Standbild) · Säule 1 · Die schwierige Mail (Quelle LinkedIn Do)
- **Szene:** Die Reklamation, die Absage, das Nein an einen guten Kunden. Fünf Zeilen, und sie liegen seit Tagen im Entwurf.
- **Satz im Bild:** einer, der hängen bleibt, ohne Zahl. **Lösung in der Caption:** Ein erster Entwurf in sachlichem Ton liegt in einer Minute da (als Beispiel, keine belegte Zeit), du änderst, was nicht nach dir klingt, und schickst ab.
- **Grenze:** Den Ton bestimmst du. Was rausgeht, schickst du selbst ab. Keine Kundendaten in Dienste, die du nicht geprüft hast (Verweis auf KW 49 Mi nur sinngemäß, nicht wiederholen).
- **Hinführung:** „Welche Aufgabe würdest du am liebsten nie wieder machen?“ fragt der KI-ROI-Check. Vielleicht ist es diese Mail.

### Do 10.12. · Karussell (7) · Säule 4 · Das fehlende Teil
- **Szene:** Beim Kunden fehlt ein Teil, das „eh immer da“ ist. Also Fahrt zum Großhandel, der Kunde wartet.
- **Ideen:** Problem; Beispielrechnung mit sichtbaren Annahmen (Minuten pro Fahrt, Fahrten im Monat); was sie kostet außer Zeit (der Kunde wartet, ohne Wertung); Lösung: was zur Neige geht, landet auf einer Liste, daraus wird einmal pro Woche ein Bestellentwurf; Ergebnis; ehrliche Grenze; Schritt.
- **Grenze:** Kleines Lager, alles im Kopf: lass es.
- **Hinführung:** Wie viel Zeit bei dir in solchen Wegen steckt, schätzt der KI-ROI-Check als ehrliche Spanne. (Keine Euro-Ersparnis versprechen.)

### Fr 11.12. · Post (Standbild) · Säule 3 · Regel statt KI
- **Satz im Bild:** Nicht alles braucht KI. Schlusswort stark (z. B. „Regel.“).
- **Caption:** Viele Büroabläufe laufen mit einer festen Regel („Wenn das passiert, dann mach das“). KI braucht es erst, wo Sprache, Handschrift oder Unschärfe drin sind. Ehrlich: Das ist billiger und leichter zu prüfen. Kein Beispiel aus dieser Woche.
- **Hinführung:** Der Report des KI-ROI-Checks nennt auch einen Quick Win, den du ganz ohne flowkraft umsetzen kannst. Oft ist das genau so eine Regel. (Nur so formulieren, wie die Seite es deckt.)

### Sa 12.12. · Reel · Säule 5 · Musterprojekt Wissenssystem mit Faktenprüfung
- **Ablauf (Beispielablauf):** Frage → das System sucht nur in deinen freigegebenen Unterlagen → Antwort mit Quelle → steht nichts drin, sagt es das.
- **Kennzeichnung:** Musterprojekt aus Daniels Weiterbildung, kein Kundenprojekt, keine Ergebnisse.
- **Grenze:** Es weiß nur, was in den Unterlagen steht. Alte Unterlagen, alte Antworten. Nachlesen kannst du immer.
- **Hinführung:** Wenn bei dir viel Wissen in Köpfen steckt: Das fragt der KI-ROI-Check ab, und der Report zeigt, ob so etwas bei dir Zeit spart.
- **Auftrag an `recherche`:** eine offizielle oder neutrale Quelle (z. B. Behörde) dafür, dass KI-Sprachmodelle falsche Angaben machen können und Quellenbezug das prüfbar macht. Ohne Quelle keine allgemeine Aussage, nur der Beispielablauf.

### Storys 1–6 (`posts/storys.js`)
Reine Textstorys, `scene: 'none'`, Variante `navy`. Je eine Frage aus dem Thema des Tages, dann „Schreib mir ROI, dann schick ich dir den Link zum KI-ROI-Check.“ (Formulierung darf leicht variieren, Keyword bleibt). Keine Sticker, keine zweite Frage, kein Satz aus KW 48 oder 49.
