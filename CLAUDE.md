# flowkraft Social – Wissen für jede Sitzung

Dieses Repository ist das ganze Social-Media-System von flowkraft. Jede Claude-Sitzung (Mac, Laptop, Cloud, Routine) liest diese Datei zuerst. Entscheidungen von Daniel stehen hier und gehen allem anderen vor. Neue Entscheidungen trägst du hier ein (mit Datum), damit sie auf jedem Gerät gelten.

## Wer und für wen

- **flowkraft**: Daniel, arbeitet allein, Sitz Kärnten. Büroautomatisierung mit KI.
- **Zielgruppe** (19.11.2026): Klein- und Mittelbetriebe mit **1–50 Mitarbeitern** im ganzen DACH-Raum. Typische Einwände, die Posts aufgreifen: „Das ist nur was für große Firmen“, „Zu teuer“, „Meine Leute machen da nicht mit“.
- **Ansprache**: Du. Kein Firmen-„Wir“, „ich“ sparsam. Stimme: `docs/flowkraft-voice.md`.
- **Teamregel**: Agenten geben sich nicht gegenseitig recht, immer kritisch, analytisch, ehrlich (`docs/flowkraft-team-regeln.md`).
- **Ziel** laut Fahrplan: 2.000 Follower und 60 Leads bis 30.06.2027. Start bei 0 Followern.

## Was Daniel entschieden hat

**Rhythmus und Mengen**
- Posten Mo–Sa, **immer 18:00 Uhr Wien**, auf allen Kanälen (12.11.2026).
- Pro Woche 6 Posts + 6 Storys, Reel / Karussell / Post etwa 2 / 2 / 2. Das Team darf Formatwechsel vorschlagen.
- Samstag wechselt zwischen Säule 5 (Praxisbeispiel) und Säule 4 („Rechnet sich das?“).

**Formate**
- **Reels in jeder Variante, aber nie Weiß auf Weiß:** In `mist` sind Schrift, Outline, Schmuckwort und Icons dunkel (Engine angepasst 16.11.2026). Reels laufen **60 % langsamer** als die erste Fassung (Faktor 1,6), damit man die Texte lesen kann (16.11.2026). **Seit 22.12.2026 nochmals 25 % langsamer** (Daniel: „Man kann es sonst nicht lesen!“): Slide-Reels strecken die ganze Zeitachse samt Tönen um 1,25 (Engine-Standard bei `--format reel`, Post-Feld `reelSlow` nur für Ausnahmen), die LinkedIn-4:5-Fassung des Reels ebenso (`render.py --slow 1.25` in `build.py`), Drohnen-Reels in `flight3d.html` mit 2,0 statt 1,6 (`tempo: 'fluss'`) bzw. 1,25 im Stillstand-Tempo.
- **Abwechslung** (16.11.2026): kein Thema zweimal in der Woche und keines aus den letzten 4 Wochen. Jede Szene und jedes Icon höchstens einmal pro Woche, Icons immer wieder neu gestalten.
- **Kennzahlen für Daniel** (17.11.2026): Montags-Mail mit Block „Letzte Woche“ (Reichweite, Interaktionen, Speichern + Teilen, Follower je Kanal mit Zuwachs, bester und schwächster Post, ein Lernpunkt), Freigabeseite zusätzlich mit Tabelle pro Post. Quelle: `content/analysen/KWnn-zahlen.json`. Bei wenig Daten steht das offen da, nichts wird schöngerechnet.
- **Übersicht für Daniel** (16.11.2026): Mail und Freigabeseite zeigen pro Post eine Ampel (grün, gelb, rot) mit einem kurzen Grund, keinen Prüfbericht als Text. Der Prüfer schreibt dafür `content/KWnn/ampel.json`.
- **Reels als gerade Slides, kein Drohnenflug mehr** (Daniel, 21.12.2026: „Die Reels passen gar nicht … alles ist schief dargestellt, manchmal nur ein Icon-Block“): `render.py --format reel`, 9:16, 4 Slides (Problem, Folge, Lösung, Nutzen), auf jeder Slide **Text und Motion Graphic zusammen**, gerade und nicht angeschnitten, F-Ball als Übergang. Jede Slide ein kurzer, vollständiger Satz (höchstens 8 Wörter). Ersetzt den Drohnenflug vom 12.11. und „Bild und Text an getrennten Stationen“ vom 14.12. In der Post-Datei gelten 9:16-Werte unter `tall` (Text oben `layout: 'top'`, Grafik mit `dy` darunter), die 4:5-Fassung für LinkedIn bleibt `stack`. `flight.py` bleibt im Skill, wird seit 21.12.2026 wieder zusätzlich benutzt (siehe nächster Punkt).
- **Drohnen-Reels zusätzlich, Design wie KW 48–50** (Daniel, 21.12.2026: „ich will bei den Reels trotzdem weiterhin die Drohnen-Reels … die müssen besser werden … Design wie vor 2 Wochen, da hat sich nichts überlagert“): **ab der nächsten Produktion** (nicht rückwirkend für KW 52) neben jedem Slide-Reel ein Drohnen-Reel mit `flight.py` (split). Vorlagen sind die Post-Dateien der Branches `claude/woche-KW48`, `-KW49`, `-KW50` (z. B. `content/KW50/posts/di-reel-fristen.js`, `KW49/di-reel-vereinbarungen.js`, `KW48/mo-reel-zahlungserinnerungen.js`): kurze Stationen ohne Fließtext (`p`), Hook `layout: 'center'` mit Szene, sonst `top`/`bottom` mit `dy`, `sceneScale`, `heroPad`; kein `middle`, `row`, `hitPad`, `tall` im Flug. Weicher Flug wie damals mit `tempo: 'fluss'` in der Post-Datei (Engine `flight3d.html`, ohne die Angabe bleibt das Stillstand-Tempo vom 14.12.). Jedes Bild auf Überlagerungen und Anschnitt prüfen, bevor es auf die Freigabeseite kommt. Texte wie das freigegebene Slide-Reel (Gate).
- **Dynamisches Reel einmal pro Woche** (Daniel, 29.12.2026: „diese zwei Testreels sind Beispiele. Die sollen so ähnlich einmal in der Woche ein altes ablösen“): Pro Woche wird **eines** der Reels nicht als Slide-Reel plus Drohnen-Reel gebaut, sondern als dynamisches Reel nach dem Vorbild von Testreel 01 oder 02. Das andere Reel der Woche bleibt wie bisher. Vorlagen (beide KFZ-Werkstatt, KW 53): **Testreel 01** (`content/test-reel-dynamisch/testreel-01/`, Engine `engine/testreel-01.html`: Hook groß mit Kamerafahrt, die in den Text zoomt und ihn oben ablegt, großer Satz, Stationen 01–03 mit rollenden Karussell-Zahlen, ruhiger Nutzen) und **Testreel 02** (`testreel-02/`, Engine `engine/testreel-02.html`: Showreel mit F-Ball-Intro, das Logo baut sich auf, zerlegte Bausteine, Bewegung und Töne auf festem Takt, Blenden aus den Elementen heraus). Gerendert mit `dynamic.py --page …`, keine Musik, nur Code-Töne. Es gelten alle Reel-Regeln: Texte wörtlich aus der Textfreigabe (höchstens 8 Wörter pro Satz), lesbar lange stehen, Logo und Etikett oben, nur Daniels Hintergründe (dunkel, Navy, Mist; kein Hellblau), seine Karussell-Grafiken statt fremder Icons, nichts überlappt oder ist angeschnitten, letzte Szene Nutzen groß und ruhig ohne ROI-Knopf. Thema, Szenen und Ablauf jede Woche neu, nicht die Vorlage mit neuem Text.
- **Einzel-Posts als Standbild** (`clean: true`: ohne Logo, Label, „Speichern“, flowkraft.at).
- **Karussells** als Video-Slides; auf Facebook als Bildergalerie.
- **Storys** automatisch, **ohne Sticker** (keine Umfrage, keine Frage-Box). Die Frage steht als Text, Antworten kommen per DM. Freigabe wie bei den Posts.
- Kein Voiceover, kein Filmmaterial. Keine Musik, nur Soundeffekte aus Code.

**Kanäle**
- **Instagram**: Business-Konto. Seit 16.12.2026 in Zernio **verbunden** (vorher bis zum Firmen-Bankkonto absichtlich nicht). Die Instagram-Posts werden trotzdem jede Woche komplett gebaut: `drafts.py` lädt die Medien hoch und zeigt sie als **Instagram-Vorschau** (ohne Knöpfe) auf der Freigabeseite (Wunsch von Daniel, 12.11.2026). Nicht „reparieren“, Instagram nicht selbst verbinden.
- **Facebook**: Seite, über Zernio verbunden.
- **LinkedIn** (persönliches Profil): nur **Di Video 4:5** (1080 × 1350, 9:16 zeigt schwarze Ränder) und **Do Standbild 4:5**. Kein PDF, kein reiner Textpost, kein Link im Post, höchstens 3 Hashtags. Material aus der Instagram-Woche, nur der Text ist neu. Das Di-Video bleibt die Reel-Slides als 4:5-Videos hintereinander, kein Drohnenflug (Entscheidung 17.11.2026).
- **LinkedIn-Firmenseite „flowkraft“** (10.12.2026): einmal pro Woche, **Mittwoch 18:00**, das Karussell der Woche als 4:5-Bilder, **eigener Text** (Absender flowkraft, kein „ich“, kein Firmen-„Wir“, Du), KI-ROI-Check **mit Link** im Post. Gleiche Zernio-Verbindung wie das private Profil, aber mit `organizationUrn` (`LINKEDIN_FIRMA` in `tools/woche/common.py`). **Privat und Firma nie vermischen:** `drafts.py` legt keinen Entwurf an, wenn ein privater Post auf die Firma oder ein Firmenpost nicht auf die Firmenseite zeigt. Plan-Feld `linkedin_firma`, Text-Block `**Firmenseite LinkedIn**`, Freigabe-Art `linkedin_firma`, auf der Freigabeseite „LinkedIn Firma“ getrennt von „LinkedIn privat“.

**Inhalte**
- Keine erfundenen Zahlen, Kundenstimmen, Preise oder Kundenprojekte. Beispielrechnungen kennzeichnen.
- Praxisbeispiele (Säule 5) sind Use Cases und Musterprojekte aus Daniels Weiterbildung, keine Kundenprojekte. **Auf Slides und in Texten nicht „Musterprojekt aus der Weiterbildung“ schreiben** (Daniel, 21.12.2026: „Warum?“), sondern „So kann das laufen“; nie als Kundenprojekt ausgeben.
- **Zentrierte Slides** (21.12.2026): Text senkrecht mittig (`middle: true`), der CTA-Knopf steht mittig (Engine). Gilt besonders für die letzte Karussell-Slide und die Facebook-/LinkedIn-Bilder.
- **Kurze Captions** (Daniel, 21.12.2026: „überall Captions usw. kürzer halten“): Hook, 1–2 Sätze Problem, 2–3 Sätze Lösung mit der wichtigsten Grenze, ROI-Zeile, Hashtags. LinkedIn ebenso knapp.
- **Logo und Etikett immer oben** (21.12.2026): auch auf mittigen Slides (`middle: true`) stehen Logo und Etikett oben wie auf den anderen Slides, nur der Textblock ist mittig, der Knopf direkt darunter (Engine).
- **Storys zeigen, wer was tut** (21.12.2026): erkennbar, wer schreibt oder anruft (Kunden) und dass „du“ der Chef bist („Deine Kundinnen schreiben …“).
- **Kein Thema, das Standard-Software schon erledigt** (21.12.2026, Daniel zu Lieferantenrechnungen: „prüft jedes Programm schon automatisch“).
- **Nächster Schritt = KI-ROI-Check** (28.11.2026): Homepage ist online, das Formular https://www.flowkraft.at/ki-check/ funktioniert. **Jeder Post** endet damit: Instagram „Kommentiere ROI und du bekommst den Link zum kostenlosen KI-ROI-Check.“ (Link per DM), Facebook Link direkt, LinkedIn „Link in meinem Profil“ (kein Link im Post), Story ohne ROI-Zeile (14.12.2026). Letzte Slide/Station: Instagram-Fassung zeigt „Kommentiere ROI“ (`cta_instagram`, `--kanal instagram`), Facebook-Galerie und LinkedIn „KI-ROI-Check auf flowkraft.at“ (`cta`); das Reel ist die Instagram-Fassung und läuft auch auf Facebook. Details: `docs/lead-magnete.md`. Die Serie „Unser Selbstversuch“ läuft vorerst nicht.
- **Social-Post-Prompt** (19.11.2026): `docs/prompt-social-post.md` gilt zusätzlich für alle Agenten, übernommen in `docs/flowkraft-voice.md` (Abschnitt 13). Bei Widerspruch bleibt: überall Du (auch LinkedIn), Karussell 6–8 Slides, DACH-Raum, kein Voiceover/Musik/Textpost. Der KI-Check aus dem Prompt ist der KI-ROI-Check, seit 28.11.2026 in jedem Post.
- **Persona-Check** (02.12.2026): Fünf simulierte Zielkunden (Werkstatt-Wolfgang, Salon-Sabine, Handwerks-Harald, Solo-Andrea als Ein-Personen-Betrieb, Verwaltungs-Katrin aus Deutschland) prüfen jede Woche Hooks und Texte, bevor gerendert wird. Nur Social Media. Urteil nach festen Regeln (`tools/woche/persona.py`), sichtbar auf der Freigabeseite unter „Was die Kunden sagen“. Ablauf: `docs/personas/README.md`. Filter, keine Entscheidung: Voice und Daniels Regeln gehen vor.
- **Textfreigabe vor der Produktion** (07.12.2026): Erst Planung, dann Texte (alle Bildschirmtexte, Captions, LinkedIn, Story wörtlich in `texte.md`), dann Textfreigabe durch Prüfer und Personas, erst dann Design und Rendern. Freigegeben ab Kunden Ø Handlung **7** (ca. 7 = passt) und Prüfer ok, höchstens **3 Überarbeitungen**, bei jeder geht der Copywriter auf die Personas ein (`persona/aenderungen.json`). Was danach nicht frei ist oder auf Video/Bild anders lautet als freigegeben, wird nicht gerendert (`tools/woche/gate.py`). Ein einziger Persona-Agent pro Runde (haiku), spätere Runden nur für offene Posts, um Tokens zu sparen.
- **Qualität nach KW 51** (Daniel, 14.12.2026, „so kann man keine Kunden ansprechen“):
  - **Ein Thema pro Tag, aber jede Geschichte klar:** `kernaussage` im Plan (Zielkunde, Problem, Folge, Lösung, Nutzen). Der Kunde muss das Problem verstehen, sich angesprochen fühlen und einen klaren Nutzen sehen. Personas sagen, was sie verstanden haben (`verstanden_als`), der Prüfer vergleicht.
  - **Reels:** Bild und Text bleiben an getrennten Stationen (Daniels Wahl), aber jede Station steht still, bis man sie lesen kann (Text 1,2 s + 0,38 s pro Wort, mindestens 3 s; Szene 2,4 s), kurze Flüge, Hook ab dem ersten Bild. Genau 4 Stationen: Problem, Folge, Lösung, Nutzen. Höchstens 8 Wörter pro Station. **Letzte Station = Nutzen groß, kein ROI-Button**; der ROI-Schritt steht in der Caption.
  - **Storys** (neu 21.12.2026, Daniel: „zu viel Text oben, komprimieren und immer eine schöne Motion Graphic dazu“): Etikett (höchstens 4 Wörter, kleine Großbuchstaben, 80 % Deckkraft), Problem groß (höchstens 10 Wörter), **eine** Zeile Nutzen (höchstens 10 Wörter), darunter immer eine Motion Graphic. Folge und Lösung entfallen. Text oben kompakt (`layout: 'top'`, `pack: 300`), Grafik mit `dy` darunter. Die Story darf die Szene ihres eigenen Tagesposts wiederverwenden. Keine ROI-Zeile. Die Story gehört zum Post des Tages (gleicher Zielkunde, gleiches Problem, konkret benannt), der Satz nennt den Nutzen.
  - **Nur echte Automatisierung als Lösung** (Daniel, 14.12.2026): KI oder Automatisierung erledigt Arbeit (lesen, verstehen, sortieren, übertragen, nachfragen, Programme verbinden). Formular, Website, Vorlage, Liste oder Standard-Tool allein sind kein flowkraft-Thema („das kann ein Webdesigner auch“).
  - **Nutzen realistisch:** nur, was der Betrieb selbst in der Hand hat, keine Versprechen über Handwerker, Kunden oder Ämter (Daniel, 14.12.2026). Mehr Text ist ein harter Fehler im Brand-Voice-Gate.
  - **Konkret statt Andeutung:** Hook und erste Station nennen, welcher Betrieb welches Problem hat. Jede Station ist ohne Caption verständlich.
  - **Personas:** Für die Freigabe zählen nur die Zielkunden des Posts; LinkedIn bewerten nur Katrin und Harald. Bis zur letzten Runde wird überarbeitet. Überarbeiten heißt umschreiben für den Zielkunden, nicht pro Persona einen Satz anhängen.
- **Agenten-Ausbau** (09.12.2026, nach Daniels Anleitung, angepasst an diese Cloud-Produktion statt Soloboard):
  - **Brand-Voice-Gate** im Code (`tools/woche/brandvoice.py`, Regeln `docs/brandvoice/flowkraft_brandvoice.json`): verbotene Wörter, Gedankenstriche als Stilmittel, Ausrufezeichen-Ketten, Platzhalter, Sie-Ansprache, zu viele Hashtags/Emojis = harter Fehler; Ton-Wert 1–10 vom Prüfer. Nur „ok“ wird gerendert. Bei „korrigieren“ ändert der Copywriter nur die Fundstellen. LinkedIn ist Du (voice.md); der Skill „flowkraft-brand-voice“ ist seit 09.12.2026 angeglichen.
  - **Persona-Schleife**: zusätzlich Ø unter 4 = verworfen, Ø steigt um weniger als 0,5 zwischen zwei Runden = manuell prüfen (beides nicht gerendert), Verlauf pro Post in `persona/verlauf/`. Keine Einzel-Untergrenze (07.12.2026 bleibt).
  - **Themen-Agenten**: `tools/woche/themen.py` sammelt RSS (`docs/themen/quellen.json`), Mitbewerber (`docs/themen/mitbewerber.json`, Notizen in `content/mitbewerber-notizen/`, nie Social-Posts von Mitbewerbern abrufen), Anlässe (`docs/themen/eventkalender.json`) und Persona-Einwände; `recherche` filtert, `social-media-manager` plant als Head of Content. Plan-Regeln im Code: höchstens 1 News-Post, mindestens 1 Einwand-Post, Persona-Ziel pro Post. Die drei Konfigurationsdateien pflegt Daniel (Einträge mit „BEISPIEL“ ersetzen).
  - **Kommentar-Agent**: Zernio-Inbox statt Meta-App, Routine täglich 12:00 und 20:00, Seite „Kommentare“ auf Netlify mit Vorschlägen (Brand-Voice-geprüft), Mail bei Fragen, Kritik, Kaufsignalen. Antwortet nie selbst; Daniel kopiert und antwortet. Im Repository nur Zählungen ohne Namen.
  - **Lernschleife**: erster Samstag im Monat, Erfolgswert aus Zernio-Zahlen gegen Persona-Wert (Spearman, `docs/lernschleife.json`), Kachel „Persona-Trefferquote“ auf der Freigabeseite. Persona-Änderungen nur als Vorschlag, übernommen nur auf Daniels Ja mit Sicherung.
  - Nicht umgesetzt: Soloboard-Buttons (kein Soloboard-Code hier), Kosten-Kachel (Tokens lassen sich in der Routine nicht messen, Verbrauch steht auf claude.ai), Antworten per Klick senden (bräuchte eine Make-Route mit Zernio-Schlüssel).
- Stil der Motion-Posts: `skill/flowkraft-motion-skill/SKILL.md` (kein Loop, F-Ball, Abwechslung pro Slide, Homepage-Look).

## Nie ohne klares Ja

- **Nichts geht live ohne Daniels Freigabe.** Agenten und Routinen legen nur Entwürfe an (`isDraft: true`).
- Vor jedem echten Einplanen oder Veröffentlichen außerhalb der Freigabeseite eine eigene Ja/Nein-Frage stellen („Das geht öffentlich raus, wirklich posten?“). „Testen“ oder „simulieren“ heißt nicht posten.
- Schlüssel nie in den Chat, nie ins Repository, nie in Web-Formulare tippen. Daniel trägt sie selbst ein.
- Pushen nach GitHub macht Daniel selbst im Terminal.

## Wie das System läuft

Ablauf im Detail: `WOCHE.md`. Kurz:

| Wann (Wien) | Cloud-Routine | Ergebnis |
|---|---|---|
| Sa 01:00 | flowkraft Analyse | `content/analysen/KWnn.md` auf Branch `claude/analyse-KWnn` |
| So 01:00 | flowkraft Produktion | Woche rendern, Zernio-Entwürfe, Freigabeseite; Branch `claude/woche-KWnn` |
| So 06:15, 11:15, 16:15, 21:15 | flowkraft Produktion Fortsetzung | macht nach dem 5-Stunden-Limit weiter, beendet sich sofort, wenn fertig oder der erste Lauf noch arbeitet |
| Mo 08:00 | flowkraft Benachrichtigung | Mail an Daniel mit Link zur Freigabeseite |

- Die Routinen laufen in der Cloud-Umgebung „Default“, verwaltet auf claude.ai/code/routines. Die Cron-Zeiten stehen in UTC, deshalb ab Ende März um eine Stunde anpassen (Routinen mit `CRON_TZ=Europe/Vienna` nicht).
- **Nachtlauf mit Fortsetzung** (21.12.2026): Analyse und Produktion starten um 01:00 Wien. Die Produktion sichert nach jedem Schritt auf ihren Branch; bleibt sie am 5-Stunden-Limit hängen, macht die Fortsetzung ab dem letzten Stand weiter (`WOCHE.md`, „Zwischenstände und Fortsetzung“). Anlass: KW 52 blieb am 20.12. nach dem Rendern stehen, die Montags-Mail hatte keinen Link.
- **Zernio** plant und postet. **Netlify** hostet die Freigabeseite (`tools/woche/freigabe.py`). **Make** hat zwei Szenarien: „flowkraft Freigabe“ setzt Entwürfe auf eingeplant oder löscht sie, „flowkraft Woche bereit“ schickt die Mail per Gmail. Einrichtung: `docs/make-einrichtung.md`, Vorlagen in `docs/make/`.
- Umgebungsvariablen (Cloud-Umgebung, lokal in `~/.flowkraft-motion/*.env`): `ZERNIO_API_KEY`, `MAKE_NOTIFY_URL`, `MAKE_APPROVE_URL`, `NETLIFY_TOKEN`, `NETLIFY_SITE_ID`.
- Agenten: `.claude/agents/` (social-media-manager, recherche, copywriter, persona-check, designer, pruefer, analyst, community). Werkzeuge: `tools/woche/` (themen, brandvoice, persona, gate, build, drafts, freigabe, notify, analyse, lernschleife, kommentare).
- Rendern geht auf dem Mac und in der Cloud (`docs/cloud-render-test.md`). Einrichten mit `bash skill/flowkraft-motion-skill/scripts/setup.sh`.

## Stand (bei Änderungen hier nachtragen)

- 12.11.2026: Alle Teile einzeln getestet: Zernio-Entwürfe, Netlify, Make-Mail, „Nicht posten“, Cloud-Rendern, Cloud-Variablen.
- Noch nie am Stück gelaufen: der erste Durchlauf ist So 15.11.2026 (KW 47) als Trockenlauf. „Freigeben“ wird mit der ersten echten Freigabe zum ersten Mal getestet.
- **Trockenlauf KW 47: Daniel will danach NICHTS posten** (12.11.2026). Das Make-Szenario „flowkraft Freigabe“ ist dafür **ausgeschaltet**. Die KW-47-Entwürfe bleiben in Zernio liegen und werden nach der Durchsicht gelöscht, nicht eingeplant.
- **KW 52 (21.–26.12.2026) ist die erste ECHTE Woche** (Daniel, 14.12.2026: „KW 52 muss sitzen, daraus will ich Postings machen“). Mo bis Sa wie immer, auch an den Feiertagen; an 24.–26.12. passt der Ton zur Feiertagsstimmung (ruhig, kein Verkaufsdruck), die Geschichte bleibt ein echtes Büroproblem mit Automatisierung als Lösung. Produktion normal am So 20.12. **16.12.2026: Instagram ist in Zernio verbunden (Facebook, Instagram, LinkedIn). „flowkraft Freigabe“ in Make ist auf Daniels Anweisung EINGESCHALTET** (Warteschlange war leer). Jeder Klick auf „Freigeben“ plant ab jetzt echt ein.
- **KW 48 (23.–28.11.2026) ist der zweite Testlauf** (Entscheidung 17.11.2026): wie KW 47 nur Entwürfe, nichts posten, „flowkraft Freigabe“ bleibt aus. Ziel: die Änderungen vom 16./17.11. prüfen (Ampel, „Was nicht passt“, Kennzahlen, langsame Reels, Mist mit dunkler Schrift, Abwechslung: kein Thema aus KW 47). Danach Entwürfe löschen.
- 17.11.2026: Alle 14 KW-47-Entwürfe in Zernio gelöscht. Die 16 Testposts vom 09.11. bleiben im Zernio-Verlauf als „veröffentlicht“ stehen: Zernio löscht veröffentlichte Posts nicht, auf den Plattformen sind sie weg. Die Analyse ignoriert sie (älter als 7 Tage).
- 17.11.2026: Warteschlange geleert (14 KW-47-Klicks gelöscht). „Freigeben“ getestet: Make setzt den Zernio-Entwurf auf eingeplant, 18:00 Wien korrekt; Testpost gelöscht. Szenario danach wieder aus. Vor KW 48 (Mo 23.11.2026) einschalten, nur auf Daniels Ja.
- Samstags-Analyse fragt Zernio-Kennzahlen jetzt nach (v2: „syncStatus: pending“ = wird synchronisiert).
- **10.12.2026: Zernio API v2.** Alle Skripte in `tools/woche/` rufen `https://api.zernio.com/v2` auf (gleicher Schlüssel). Getestet: Konten, Posts, Kennzahlen, Follower, Kommentare (nur lesend), Entwurfs-Format über Zernios Probelauf, Upload. Das Make-Szenario „flowkraft Freigabe“ hat Daniel am 10.12.2026 auf v2 umgestellt (PATCH bzw. DELETE auf `https://api.zernio.com/v2/posts/{id}`, geprüft); es ist weiter ausgeschaltet. Die alten Testskripte in `tools/zernio/` bleiben auf v1.
- Vor dem Wiedereinschalten von „flowkraft Freigabe“: in Make die Webhook-Warteschlange von `flowkraft-freigabe` leeren. Ein ausgeschalteter Webhook sammelt Klicks und würde sie beim Einschalten ausführen. Einschalten nur auf Daniels ausdrückliches Ja.
- Instagram wartet auf das Firmen-Bankkonto.
- **28.12.2026: KW 53 komplett eingeplant** (27 Posts, Storys und LinkedIn, alle 18:00 Wien). Storys, Di, Fr und LinkedIn auf Daniels Entscheidung trotz Kunden Ø unter 7 produziert (`content/KW53/daniel-freigabe.json`). Neu: Bild-Vorschläge des Prüfers werden vor dem Rendern umgesetzt (`WOCHE.md` 8a); gelöschte Zernio-Entwürfe nehmen ihre Medien mit.
- 28.11.2026: Homepage online, KI-ROI-Check live. Für „ROI“-Kommentare und -DMs gibt es noch keine Automatik: der Community-Agent entwirft die Antwort mit Link, Daniel schickt sie ab. Daniel trägt den Link noch im LinkedIn-Profil und in der Instagram-Bio ein.

## Geräte

- Ab jetzt ist **das Repository die Hauptquelle**, auch für den Skill: `skill/flowkraft-motion-skill/` ist die maßgebliche Kopie. Auf dem Mac liegt zusätzlich `~/.claude/skills/flowkraft-motion-skill`. Wer den Skill ändert, gleicht beide Kopien ab.
- Laptop: Sitzung auf claude.ai/code mit diesem Repository, oder Claude Code lokal mit einer Kopie des Repositorys. Fürs wöchentliche Freigeben braucht es keinen Chat, nur die Mail und die Freigabeseite.
