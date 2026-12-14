# Wochenplan `content/KWnn/plan.json`

```json
{
  "kw": 48,
  "jahr": 2026,
  "theme_default": "dark",
  "posts": [
    {"tag": "Mo", "datum": "2026-11-23", "zeit": "18:00", "format": "reel",      "saeule": "1 Zeitfresser",
     "post": "posts/mo-reel-termine.js", "texte": "Mo 23.11.", "story": 1,
     "thema": "Terminbestätigungen von Hand", "quelle_typ": "einwand", "quellen": [],
     "persona_ziel": ["wolfgang", "sabine"], "hook_idee": "Ein Termin. Drei Mails.",
     "linkedin": null},
    {"tag": "Di", "datum": "2026-11-24", "zeit": "18:00", "format": "karussell", "saeule": "4 Rechnet sich das?",
     "post": "posts/di-karussell-angebote.js", "texte": "Di 24.11.", "story": 2,
     "linkedin": {"datum": "2026-11-24", "zeit": "18:00", "typ": "video", "quelle": "Mo", "texte": "Mo 23.11."}},
    {"tag": "Mi", "format": "post", "...": "...",
     "linkedin_firma": {"datum": "2026-11-25", "zeit": "18:00", "quelle": "Di", "texte": "Mi 25.11."}}
  ],
  "storys": "posts/storys.js"
}
```

- `format`: `reel` (Drohnenflug), `karussell` (Video-Slides; Facebook bekommt die Bildergalerie), `post` (Standbild, `clean: true`).
- `texte`: Überschrift des Tages in `texte.md` (`## Mo 23.11. · …`), daraus kommen Caption und LinkedIn-Text.
- `story`: Nummer der Slide in `storys.js`. Storys werden **automatisch und ohne Sticker** gepostet (Instagram und Facebook), zur selben Zeit wie der Post. Die Frage steht als Text in der Story.
- `linkedin`: nur Di (`typ: video`, 4:5 aus dem genannten Reel) und Do (`typ: bild`, Standbild); `quelle` = Tag, dessen Post die Medien liefert; `texte` = Abschnitt mit dem LinkedIn-Text.
- `linkedin_firma` (seit 10.12.2026): **LinkedIn-Firmenseite „flowkraft“**, einmal pro Woche im Mittwochs-Eintrag. `quelle` = Tag des Karussells der Woche (dessen Slides als 4:5-Bilder; ohne Karussell das Standbild); `texte` = Abschnitt mit dem Block `**Firmenseite LinkedIn**`. Geht nur auf die Firmenseite, `linkedin` bleibt das private Profil.
- **Alle Posts um 18:00** Ortszeit Wien, auch LinkedIn (Entscheidung von Daniel, 12.11.2026).
- `thema`, `quelle_typ` (news | einwand | saison | mitbewerber | eigen), `quellen` (Links, Pflicht bei news und mitbewerber), `persona_ziel` (wolfgang, sabine, harald, andrea, katrin), `hook_idee`: Pflicht seit dem Agenten-Ausbau (09.12.2026). `python3 tools/woche/themen.py pruefen content/KWnn` prüft: höchstens 1 News-Post, mindestens 1 Einwand-Post, kein Thema doppelt oder aus den letzten 4 Wochen.
- `kernaussage` (Pflicht seit 14.12.2026, Daniel: „Der Kunde muss das Problem verstehen, sich angesprochen fühlen und einen klaren Nutzen sehen“):
  `{"zielkunde": "Inhaber einer KFZ-Werkstatt mit 10 Leuten", "problem": "…in einem Satz, wie er es selbst sagen würde", "folge": "was es ihn kostet (Zeit, Geld, Ärger, Feierabend)", "loesung": "was die Automatisierung oder KI selbst erledigt, konkret (kein Formular, keine Website, keine Liste)", "nutzen": "was er danach hat, greifbar"}`
  Jeder Post erzählt genau diese Geschichte in dieser Reihenfolge. Reel: 4 Stationen = Problem, Folge, Lösung, Nutzen + ROI.
