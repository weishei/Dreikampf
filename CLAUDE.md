# Dreikampf – Anleitung für Claude

Partyquiz für mehrere Handys von Basti (Sebastian). Live: https://weishei.github.io/Dreikampf/
Läuft über GitHub Pages, Spielstände und Profile liegen in Firebase (Projekt „dreikampf“).

## Mit Basti arbeiten
- Er ist kein Programmierer: kurz antworten, in Stichpunkten, einfaches Deutsch, keine Fachbegriffe.
- Präzise und ehrlich sein, auch wenn es unangenehm ist. Keine erfundenen Zahlen oder Zitate, unsichere Stellen markieren.
- Vor jeder Nachricht an Lovable erst nachfragen (gilt für seine anderen Projekte).
- Geheimes (Gründer-Link-Schlüssel, Profil-Codes) nie ins Projekt schreiben und nie in Gruppen posten. Das Projekt ist öffentlich.
- Es arbeitet immer nur eine Claude-Sitzung am Spiel. Vor jeder Arbeit `git pull`.

## Aufbau
- Das ganze Spiel steckt in **einer** Datei: `index.html` (ca. 1,2 MB, HTML, CSS und JS in einem).
  Die frühere Bearbeitungsdatei und das Build-Skript gibt es nicht mehr. Es wird direkt in `index.html` gearbeitet.
- Daneben: `version.json`, `sw.js` (Offline-Cache, lässt .mp4 aus), `manifest.json`, Icons, zwei Videos
  (`profil-mitnehmen.mp4` für die Erklärung „Profil mitnehmen“, `weihnachtsspot.mp4`), `migr.json`.
- Die Datei ist sehr lang. Nicht komplett lesen, sondern mit Suche oder kleinen Python-Skripten gezielt ändern.
  Jede Ersetzung vorher prüfen: Der Suchtext muss genau einmal vorkommen.

## Neue Version veröffentlichen
1. Änderungen in `index.html`.
2. `BUILD_ID="…"` in `index.html` **und** `{"v": "…"}` in `version.json` auf denselben neuen Wert setzen
   (aktuelle Unix-Zeit). Nur dann bekommen die Spieler „✨ Neue Version da“.
3. Commit mit kurzer deutscher Nachricht, `git push origin main`. GitHub Pages ist nach etwa einer Minute aktuell.
   Fehler beim Push nie verschweigen.

## Fragen-Daten
- **Auswahlfragen** `MC`: `{"q":Frage,"a":[richtig,falsch,falsch,falsch],"f":Erklärung,"d":1|2|3}`
  (d = leicht/mittel/schwer, ältere Fragen haben kein d). Die Antworten werden im Spiel gemischt.
- **Kategorie** je Frage im Parallel-Array `THEME_MC`, gleiche Reihenfolge wie `MC`.
- **Finale** `FIN`: `{"c":Kategorie-Name,"q","a":[...],"f"}`, Kategorie in `THEME_FIN`.
  Jedes Thema braucht Finalfragen, sonst stürzt die Spielauswahl ab.
- **Schätzfragen** `EST`: `{"q","a":Zahl,"u":Einheit,"f"}`, Jahre mit `"y":true`.
- **Themen** `THEMES`: `schlüssel:["Name",[Kategorien]]`. `mix` (Gemischt) nimmt alles außer `xmas`.
  `sport` enthält `sportlerinnen`. Symbole in `THEME_ICON`.
- Eigene Stapel: `IQ` (Logik), `BABY`/`BABY_MYTH`/`BABY_EST` (Baby & Eltern), `KI_MC` (KI-Prüfungstraining).
  Weihnachten (`xmas`) nur vom 20.11. bis 6.1. (`xmasOn`, seit 20.11.2026 auf Bastis Wunsch, vorher ab 1.12.).
- **Neue Fragenblöcke** stehen als eigener Block **direkt vor** der Zeile
  `(function(){const m=[{"q":"In welchem Land entstand das Lied`. Muster (so sind Berge, Biologie,
  Zeitgeschichte und Wirtschaft & Politik eingebaut):
  ```js
  const NEU_MC=[...];MC.push.apply(MC,NEU_MC);THEME_MC.push.apply(THEME_MC,NEU_MC.map(()=>"neu"));
  const NEU_FIN=[...];FIN.push.apply(FIN,NEU_FIN);THEME_FIN.push.apply(THEME_FIN,NEU_FIN.map(()=>"neu"));
  const NEU_EST=[...];EST.push.apply(EST,NEU_EST);
  ```
  Dann in `THEMES` `neu:["Name",["neu"]]` ergänzen und in `THEME_ICON` ein Symbol.
  Ein Thema mit eigener Schätzrunde (wie `berge`, `bio`) bekommt zusätzlich einen Zweig in `modeSteps0`
  (`m==="est"&&used.theme==="…"`).

## Ablauf für neue Fragen (Bastis Wunsch, immer so)
1. Mit öffentlichen Quellen recherchieren und jede Antwort an der Quelle prüfen.
2. Freigabe-Liste zeigen: Frage, richtige und falsche Antworten, Erklärung, Quelle,
   Schwierigkeit etwa je ein Drittel, ein paar Schätzfragen, unsichere Stellen oben markiert.
3. Erst nach Bastis **„Freigabe“** einbauen.
- Vorher auf Dopplungen mit bestehenden Fragen prüfen.
- Falsche Antworten müssen eindeutig falsch sein. Bei Logik-Fragen muss die Regel für die ganze Reihe gelten.
- Zeitgebundene Fakten mit Jahr in die Frage schreiben. Politik nur neutral, ohne Wertung.

## Testen
- Keine Testumgebung im Projekt. Bewährt hat sich: eine **Kopie** von `index.html` mit einem eingeschleusten Hook
  vor `function buildSteps(` (z. B. `window.__bs=(...x)=>buildSteps(...x);window.__x=()=>({MC,THEME_MC,FIN,THEME_FIN,EST,THEMES});`),
  in Playwright öffnen (alle Netzwerkzugriffe blocken) und je Thema ein paar hundert Spiele mit
  `__bs({theme:"…",len:"normal"},[{},{},{}])` bauen lassen. Erwartet: keine Fehler, `MC.length === THEME_MC.length`,
  `FIN.length === THEME_FIN.length`, das Finale kommt aus dem richtigen Thema.
- Firebase ist aus Sandboxen meist nicht erreichbar, Mehrspieler-Abläufe also nur von Hand auf dem Handy testen.

## Stand (Dezember 2026)
- Etwa 1.980 Auswahlfragen, 323 Finalfragen, 489 Schätzfragen (gezählt im Spiel nach dem Alkohol-Filter, 27.12.2026).
  Themen: Bayern & München, Sport, Sportlerinnen,
  Geschichte & Welt, Natur & Wissen, Kultur & Unterhaltung, Essen & Alltag, Logik & IQ, Weihnachten,
  Baby & Eltern, Berge, Biologie, Zeitgeschichte, Wirtschaft & Politik, Künstliche Intelligenz (Schlüssel `kint`,
  weil `ki` schon der Google-Prüfungsmodus ist), Neujahr 2027 / Jahresrückblick 2026 (Schlüssel `neujahr`).
- Spielräume (mehrere Gruppenspiele gleichzeitig), Profile mit PIN, Code, Mail und Laden, Gründer-Statistik.

## Messung und Verbesserungen (seit 15.11.2026)
**Vorgehen:** erst Daten (Export „📊 Statistik → 📥 Daten exportieren“), dann kurze Entscheidungsliste, gebaut wird nur nach Bastis
„Freigabe“. Exportdateien enthalten Namen: nie ins Projekt legen oder committen (`.gitignore`), nur außerhalb ablegen.
Erfolgszahlen rechnet `python3 -I tools/auswertung.py <export.json>` (Spiele, Räume pro Spiel, nie gestartete Räume je Woche).

**Vorher-Werte (Export 14.11.2026):** Gruppenspiele je Woche KW40–46: 15, 44, 15, 1, 6, 0, 4. Verschiedene Spieler KW41: 14,
danach 2–6. Räume pro fertigem Spiel seit 15.10.: 1,14 (KW46: 2,0). Nie gestartete Räume: 13 von 25. Leitung verlässt
Raum allein: 11-mal. Meldungen mit Grund: 0 von 5. Quiz 62 % richtig, Finale 49 %. 9 überzählige Profile, alle vor dem 12.10.
entstanden. Start bis Startseite bedienbar (eigene Messung, langsames Netz, 4× langsamer Prozessor): 5,3 s.

**Freigegeben und gebaut (15.11.2026):**
1. Spielende: Leitung „🔁 Nochmal spielen“ (Revanche) und „⚙️ Thema oder Länge ändern“. Diese Lobby nimmt alle aus dem
   letzten Spiel automatisch mit (`G.carry`, Auto-Beitritt in `onChange`). Mitspieler sehen „✋ Ich will nochmal“
   (`P.again`), die Leitung sieht „✋ x von y wollen nochmal“. „Raum schließen“ nur noch im Menü mit Rückfrage.
2. Ereignis `app_geoeffnet` mit `via` (start/link/homescreen) und `dev` (ios/android/computer). Neu gezählt außerdem:
   `revanche`, `neue_runde`, `nochmal_signal`, `raum_gewechselt`, `beitritt` mit `via:"weiter"`.
3. Vor „Neuen Raum eröffnen“: Hinweis auf einen frisch eröffneten Raum anderer (`freshRoom`). Zwei gleichzeitig eröffnet:
   der später eröffnete Raum bekommt „Dorthin wechseln“ (`twinRoom`, `roomswitch`).
5. „Frage melden“ fragt den Grund (falsch, unklar, zu schwer, Tippfehler), Feld `g` in `reports`.
8. Firebase-Dateien mit `defer`, `fbInit` wartet auf `fbReady()`. Messung: Startseite bedienbar 5,3 → 5,1 s (kleiner Effekt;
   die eigentliche Bremse ist die Größe von `index.html`).
Nach 1–2 Wochen: neuen Export mit `tools/auswertung.py` gegen die Vorher-Werte vergleichen und hier eintragen.

**Offener Befund:** Im Firebase-Nachbau (Emulator) lädt beim gleichzeitigen Eröffnen zweier Räume bei etwa 1–3 von 16
Versuchen der eigene neue Raum auf dem Handy des Eröffners nicht (Raum existiert in der Datenbank, Handy zeigt Startseite).
Kommt auch in der Version vor dem 15.11. vor. Ob es im echten Firebase passiert, ist unbekannt.

**Testen mit mehreren Spielern:** Firebase-Emulator (`firebase-tools`, Firestore + Auth) außerhalb des Projekts starten,
eine Kopie von `index.html` lädt Firebase aus `node_modules/firebase` statt gstatic und ruft `auth.useEmulator(...)` sowie
`fs.settings({host:"127.0.0.1:8085",ssl:false})` auf. Dann mehrere Playwright-Fenster als getrennte Spieler.
Vor jedem Lauf die Test-Datenbank leeren (sonst fragt die PIN-Abfrage nach bekannten Namen).

## Gejagte und Phönixflug-Zeit (21.11.2026, Basti: „Bau alles“)
- Gejagte: 60-s-Grenze gilt nicht im Finale (`expired`, `hcClamp`) und nicht mehr nach der eigenen Antwort (Uhr zeigt dann Rundenzeit).
  An der Uhr „🎯 60 s“ (`.hc60`). Bei Schätzen, Größenwahn, Prozent-Regler Hinweis `hcNote()` „Abstand zählt doppelt“.
  Ehrenpreis beim Schätzen rechnet mit derselben (verdoppelten) Wertung wie die Punkte.
- Phönixflug: Start meldet `ans.s{idx}=1` im eigenen Spieler-Eintrag (`phxMark`, Fehler werden geschluckt). Die Leitung löst nach
  Rundenende erst auf, wenn alle Gestarteten fertig sind, höchstens `PHX_WAIT` (35 s) länger. `skDeadline` bricht laufendes
  Phönixflug nicht ab, Start nur bei ≥ 3 s Restzeit. Uhr zeigt „⏳“, solange noch jemand spielt.
  Ungeprüft: ob die Stufe-A-Regeln das Feld `ans.s…` erlauben (Joker nutzt `ans.jk`, daher wahrscheinlich). Wenn nicht, bricht nichts,
  es gilt dann das alte Verhalten. Getestet nur mit eingeschleustem Hook (Firebase-Nachbau aus der Sandbox nicht ladbar).
- Christstollen-Frage im Prozent-Regler umformuliert.

## Keine Alkohol-Fragen (21.11.2026, Basti: „Alles mit Alkohol raus“)
- Auswahl- und Finalfragen: Laufzeit-Filter direkt nach dem Weihnachts-Block (`/* Keine Fragen rund um Alkohol … */`, Menge `X`),
  entfernt aus `MC`/`FIN` und zieht `THEME_MC`/`THEME_FIN` mit. **Nicht** im Quelltext löschen, sonst verrutscht die Themen-Zuordnung.
- Schätzfragen, Prozent-Regler, Umfragen, Mehrheits-Paare, Zuordnen, Bluff, Außenseiter-Listen, Lacher-Sätze: im Quelltext gelöscht.
  Kritzel-Begriffe Maßkrug/Bierzelt → Gamsbart/Hirschgeweih (Gruppe bleibt bei 25). Viktualienmarkt-Hinweis ohne Bier.
- Bleiben bewusst: Alkohol nur als falsche Antwort oder Nebensatz, Film „Die Feuerzangenbowle“, Oktoberfest-Anstich,
  Neue Fragen ohne Alkohol-Thema.
- Avatar & Titel (21.11.2026, Basti: „auch hier alles rund um Alkohol raus“): Schlüssel bleiben gleich (gespeicherte Ausrüstung bleibt gültig),
  nur Name/Bild neu: `mass` = Kakaotasse, `bier` = Limo-Dusche (🥤🧃), `biergarten` = Kastaniengarten, `stammtisch` = Spieletisch (Würfel statt Krüge),
  Hintergrund „Holzstube“, Titel Spieleabend-Rookie/-Ältester/-Legende, Quizabend-Held, Raumname „🎡 Riesenrad-Duell“, Wurst-Spruch 🌭🥨.

## Design-Schicht (26.12.2026, Basti: Freigabe nach Befund + Vorschau)
- Ein CSS-Block `/* ===== Design-Schicht … */` am Ende des Haupt-`<style>` (vor `</style>` im `<head>`), ca. 3,7 KB. Nur CSS, keine Logik geändert.
- Regelwerk: Schrift 12/14/16/19/24/34 (Variablen `--fs1…--fs6`), Abstände 4/8/12/16/24, Rundung 10/16/rund, Tippfläche ≥ 44 px
  (kleine Knöpfe über unsichtbares `::after`), Text nie unter 12 px.
- Inhalt: Schnee hinter `#app` (`#snow` z-index 0), Hinweise (`#toasts`) unten, Spielernamen bis 2 Zeilen, eigene Antwort `.opt.mine`
  mit „Deine Antwort“, `.rows.many` immer einspaltig, Phönixflug ohne `.skrule`-Text und Feld per `max-height:calc(100svh - 330px)` mit
  `aspect-ratio:3/4` (Treffer rechnen über getBoundingClientRect, bleiben korrekt), Lobby: PIN-Karte nach unten (`order`), kompakte Reihen,
  Endstand kompakter, Themen-Rad ohne Ausgrauen. Bei `zoom` (fitZoom) Knöpfe mit größerer Mindesthöhe. `:has()` braucht iOS 15.4+.
- Gemessen (Kopie, Playwright, echte Schriften): 218 Bildschirme; abgeschnittener Text 89 → 2, zu kleine Tippflächen im Spiel 453 → 232
  (Rest fast nur „Menü“, das per `::after` 46 px Fläche hat; die einfache Messung zählt nur die sichtbare Größe), Kontrastfehler im Spiel 99 → 63,
  Phönixflug auf 393×852 Feld 373–854 → 315–793 px, Ladezeit 2,70 → 2,71 s (Schwankung ±0,06 s, eigene Messung, gzip, ohne Firebase).
- Grenzen: Auf 375×667 sind Auflösungen 4–9 px zu hoch (kurzes Scrollen), Phönixflug-Feld dort schmaler (253 statt 343 px).
  Garderobe, Statistik, Solo-Einstellungen noch nicht nach Regelwerk. Befund und Vorschau liegen als private Seiten bei Basti (Namen im Bild).

## Gemini-Feinschliff (eingebaut 28.12.2026, Basti: „Freigabe“)
- **Stand 28.12.2026:** Geminis CSS (2 Teile) kam zurück, Basti: „Ja“ zum Korrigieren. Korrigierte Fassung: `docs/gemini-feinschliff.css`
  (Spielerleiste, Zeitstrahl, Zuordnen, Tasten, Brezn-Jagd, Figur-Entwicklung so niedrig wie vorher). **Im Spiel** als Block
  `/* ===== Gemini-Feinschliff … */` am Ende des Haupt-`<style>`, nach der Design-Schicht. Zurücknehmen: diesen Block löschen, neue Version.
  Gemessen (214 Bildschirme): Schrift < 12 px 60 → 0, abgeschnitten 2 → 0, Kontrast 161 → 132, kleine Tippflächen 329 → 298; auf 375×667 sind
  Startseite, Lobby, Endstand, Solo 23–43 px länger, Garderobe 67. Auf echtem iPhone ungeprüft.
- Weihnachtsvideo (`xmasIntro`) startet nicht, solange `nyOn()`; im Menü dann nur noch für den Gründer. Gründer-Eintrag per Link entfernt (28.12.2026).
- Basti will das Design des ganzen Spiels von Gemini überarbeiten lassen. Schwerpunkte (seine Wahl): Gesamtlook, Start & Lobby,
  Ergebnisse & Profil. Er nutzt Gemini am iPhone (nur Datei-Upload, kein GitHub-Import).
- Paket (außerhalb des Projekts erzeugt, nicht im Repo): PDF mit 13 Bildschirmen (393×852, erfundene Namen, Saison-Effekte aus,
  Testdaten mit Pseudonymen) und Textdatei mit beiden CSS-Blöcken plus HTML-Gerüst dieser Bildschirme (SVG gekürzt).
- Auftrag an Gemini: genau EIN CSS-Block zum Anhängen nach der Design-Schicht, nur überschreiben, Regelwerk der Design-Schicht einhalten,
  Avatare (svg), Minispiel-Felder (canvas) und Saison-Looks (`body.xmas`, `body.ny`) nicht anfassen.
- Rückläufer: als eigene Schicht `/* ===== Gemini-Feinschliff … */` nach der Design-Schicht in einer Kopie einbauen, messen wie am 26.12.
  (abgeschnittener Text, Tippflächen, Kontrast, 375×667 und 393×852, seitliches Scrollen), auch Weihnachts- und Neujahrs-Look prüfen,
  vorher/nachher zeigen, erst nach Bastis „Freigabe“ veröffentlichen.

## Neujahrsspecial und Jahresrückblick 2026 (eingebaut 27.12.2026, Basti: „Freigabe“)
- Zeitraum `nyOn()`: 27.12.2026 bis 20.1.2027. Thema-Schlüssel `neujahr`, Kategorie `rb26`. Name „Neujahr 2027“ (Symbol 🎆), ab 21.1.2027
  „Jahresrückblick 2026“ (🗓️) ohne Spaßrunden. Der Name wird beim Laden berechnet. Im Themen-Rad bis 20.1. an Platz 2 (vor Weihnachten), danach am Ende.
- Daten direkt vor der Weihnachts-Zeile: `RB26_MC` (100: Sport 35, Welt & Wissen 32, Bayern & München 33; leicht/mittel/schwer 34/35/31),
  `RB26_FIN` (12, Kategorien „Sport 2026“, „Welt 2026“, „Bayern 2026“), `RB26_EST` (20, eigene Schätzrunde `rbest`, „est“ wird wie bei Berge
  immer gewählt), `NY_FUN` (know 22, maj 20, lach 22). Alles außer `NY_FUN` ist auch in „Gemischt“.
- Spaßrunden nur im Thema `neujahr` bis 20.1.: `extraSteps` nimmt `NY_FUN.maj`/`NY_FUN.know` (Schlüssel `nymaj`, `nyknow`), Lacher `NY_FUN.lach`
  (Schlüssel `nylach`). In `buildSteps` ist dann mindestens eine Runde aus maj/know/lach dabei (ersetzt einen Nicht-Schätz-Modus), wenn die
  Spielerzahl passt. Bei „Kurz“ und im Solo gibt es keine.
- Zwei Mehrheits-Paare der Freigabeliste („Sport am Morgen/Abend“, „Fitnessstudio/Joggen draußen“) gab es schon in `MAJ`: nicht eingebaut.
- Look `body.ny` (Nachtblau/Gold, Sterne) in Lobby und Spiel der Themen `neujahr` **und** `xmas`, solange `nyOn()`: ersetzt den grünen Weihnachts-Look,
  das Weihnachtsthema bleibt bis 6.1. wählbar. `#nysky` liegt hinter dem Inhalt (z-index 0): funkelnde Sterne, alle 8–16 s eine kleine Rakete,
  großes Feuerwerk (`nyBig`) bei Spielstart (`idx` 0) und am Spielende. Nur mit `fxAllowed()`, bei „Bewegung reduzieren“ aus. Kein Countdown.
- Geprüft (27.12.2026, Hook-Kopie): je 300 Spiele für neujahr (Normal, Lang, Kurz, 2 Spieler), Gemischt, Weihnachten, Sport, Berge: keine Fehler,
  `MC`/`THEME_MC` und `FIN`/`THEME_FIN` gleich lang, Thema-Fragen, Finale und Schätzfragen nur aus `rb26`, Spaßrunde in jedem passenden Spiel,
  Inhalte nur aus `NY_FUN`. Mit Datum 21.1.2027: Name „Jahresrückblick 2026“, keine Neujahrs-Spaßrunden. Screens 393×852 und 375×667 ohne
  seitliches Scrollen. Ladezeit 2,74 → 2,84 s (eigene Messung, langsames Netz, 4× langsamer Prozessor, ohne Firebase).
- Freigabeliste mit Quellen liegt als private Seite bei Basti.
- Weitere Stellen (28.12.2026, Basti: „Freigabe 1-6“), alle nur bis 20.1.: Startseite im `ny`-Look mit „Guten Rutsch!“/ab 1.1. „Frohes neues Jahr!“
  (`nyHome`, `nyNew`), Karte `nyCard`, neue Räume starten immer mit Thema `neujahr` (`newLobby`). Nur bei Neujahrs-/Weihnachtsthema: Einladungstext,
  Endstand-Spruch, Siegerbild (`nyShotFx`). Bewusst nicht gebaut: Glückskeks-Karte, Abzeichen, Countdown, Look bei allen Themen, Startvideo.
- Raumnamen (28.12.2026, Bastis Wunsch): `roomNames()` liefert bis 20.1.2027 `ROOM_NY` (12), bis 1.1. zusätzlich `ROOM_SV` (4 Silvester-Namen), danach wieder `ROOM_NAMES`.
- **Avatare (eingebaut 28.12.2026, Basti: „Freigabe Avatare: Schornsteinfeger A, Rakete B, Kleeblatt A, Glücksschwein weg, Zylinder weg,
  Marienkäfer A, Glücksklee rein, Jubel ersetzen“):** Block `const NYAV=(function(){…})();` direkt nach den Weihnachts-Avataren
  (`…FIG_IDS.push("santa","reindeer","xbaum","birne");`). Figuren `feger`, `rakete`, `klee` (in `FIG_IDS`, nicht in `FIG_HASH`, kein `FIG_LOCK`),
  Hand `gklee` (Glücksklee), Haustier `kaefer` (Marienkäfer), umhüllt `handSvg`/`petSvg`. Sofort für alle: `NY_FREE` → `UNLOCKS[i]=[…,()=>true]`,
  und `emptyProg` startet mit `NY_FREE` (sonst hätten Spieler ohne Spiel sie nicht). Sprüche in `FIGFX`. Jubel `feuerwerk` (Schlüssel bleibt) zeigt jetzt
  Raketen statt 🎆-Symbolen: `fwCheer()` im `#fx`-Layer (vor dem Inhalt), nutzt `nyRocket(big,host)`, nur mit `fxAllowed()`.
  Entwürfe und Vorschau: `docs/neujahr-avatare-entwurf.js`, `docs/neujahr-avatar-vorschau.html`. Nicht gebaut: Glücksschwein (gibt es als `ferkel`),
  Glückszylinder (Hut `zylinder` gibt es). Geprüft: Garderobe (Figuren im Rad, Glücksklee/Marienkäfer ohne Schloss bei 0 Spielen), alle 15 Stufen
  gezeichnet, fremde Hüte verdecken den eigenen Zylinder, Jubel läuft und räumt sich nach ~5 s auf, bei „Bewegung reduzieren“ kein Jubel, keine Fehler.
  Raketen-Minispiel: siehe „Gipfelrakete“ (eingebaut 28.12.2026).

## Gipfelrakete (Geschick-Spiel, eingebaut 28.12.2026, Basti: „Passt – so einbauen“, „Schnellere Raketen“)
- Testrunde Basti (alte Testseite, langsamere Raketen): 238 Punkte, „Erst nach 1–2 Raketen“ verstanden, „Zu leicht“, „Läuft flüssig“.
  Daraufhin: Raketen schneller (Gipfel nach 0,7–1,3 s statt 0,9–1,7 s), Wertung unverändert, Erklärung als bewegte Vorschau im Spielfeld.
- Regeln: 5 Raketen steigen nacheinander auf, Höhe `y/H = 1-(1-t/T)²` (bremst bis zum Gipfel bei `T`, fällt dann zurück).
  Tippen ins Feld zündet. Punkte je Rakete nach Abstand zum Gipfel `d` in ms (`rkPoints`): bis 30 ms 100, sonst
  `round(100·max(0,1-d/450)^1.3)` (100 ms ≈ 72, 200 ms ≈ 47, ab 450 ms 0). Nicht getippt bis 600 ms nach dem Gipfel = verpasst (0).
  Höchstens 500 Punkte, mehr = besser (Standardzweig in `skMetric`, 0 Punkte = nicht platziert). Dauer etwa 14–19 s.
- Gleiche Raketen für alle über `st.seed` (`rkSchedule(seed)`, PRNG mulberry32): je Rakete Wartezeit 450–1400 ms, `T` 700–1300 ms,
  Höhe 52–86 %, Position, Farbe. Tippen nutzt `e.timeStamp`. Tippen vor dem Start der Rakete zählt nicht (Hinweis „Warte, bis die Rakete steigt“).
- Code: Block `const RAK=(function(){…})();` direkt vor `/* ========== Ende GESCHICK ========== */`. Zustand in `SK` (`rp` = wait/fly/show/end,
  `i`, `T`, `res`, `sc`). Anbindung: `SKILLS`/`SKG` (`rak`), `skStage` (Canvas `#rakcv`, Start `#skb` bei 25 % Höhe), `skTap` (`RAK.start`),
  `skTick` (`RAK.tick`, Ende → `skFinish(sc)`), `skAfter` (`RAK.bind`), `skDeadline` (bisherige Punkte), `skFmt`, `urgentTick` (kein Ticken),
  `BOT_SK.rak=[180,280,380]` (**geschätzt**, nach echten Ergebnissen anpassen).
- Hinweis „Tippe, wenn die Rakete ganz oben ist!“ bei Rakete 1 (und bei Rakete 2, wenn Rakete 1 unter 50 Punkte hatte). Nach jeder Rakete:
  Gipfel-Linie, „Perfekt!/Super!/Gut/Knapp/Daneben“ und Abstand in s. Funken nur mit `fxAllowed()`, sonst ein Ring.
  Regeltext (`.skrule`) ausgeblendet wie bei Phönixflug (`#main:has(.rakbox)`), Erklärung steht im Spielfeld. Feldbreite per CSS
  `max-width: … (100svh - 310px)·0,75`.
- Häufigkeit: bis 20.1.2027 (`nyOn()`) doppelt (`pick(used, SKILLS.concat(["rak"]), …)`), danach wie die anderen 12.
  Rahmen „jedes Geschicklichkeitsspiel mindestens einmal gespielt“ (`fr_allround`) verlangt die Gipfelrakete nicht, damit niemand ihn verliert.
- Testseite `docs/raketen-test.html` erzeugt `python3 -I tools/raketen-testseite.py` aus genau dem Spielcode: oben ein kleiner Ersatz
  für das Spiel (`SK`, `step`, `G` …), dann der RAK-Block und das RAK-CSS wörtlich, dann Start/Ende. Nach Änderungen am RAK-Block neu erzeugen.
  Diese Datei hat Basti am 28.12.2026 für einen Design-Feinschliff mit Gemini bekommen. Rückläufer: nur Aussehen übernehmen,
  `rkSchedule`, `rkPoints`, `MISS`, `SHOW`, `N`, Ablauf und Wertung nicht.
- Geprüft (28.12.2026, Hook-Kopie, Playwright): 6.500 Spiele heute: Gipfelrakete 14,0 % der Geschick-Runden (erwartet 2/14), danach 7,8 % (1/13);
  feste Folge: 4 von 28 bzw. 2 von 26. Automatisch getippt mit 0 / +100 / −200 ms Versatz: 500 / 351 / 242 Punkte, ohne Tippen 0, Antwort wird
  gespeichert, Neuzeichnen mitten im Flug stört nicht, „Bewegung reduzieren“ geht. 375×667: Feld 296–655 px, Start sichtbar, kein seitliches Scrollen;
  393×852: Feld 296–780 px. Neujahrs-Test wiederholt, unverändert. Keine Fehler. Datei +13 KB (gzip +5 KB), Ladezeit nicht neu gemessen.
- Offen: Test mit Freunden auf echten Handys (Schwierigkeit, Verständnis, iPhone-Ton), Computer-Gegner nachstellen.

## Erklärvideo „Profil zwischen den Spielen“ (eingebaut 29.12.2026, Basti: „Freigabe für den Einbau und beide Apps“)
- `profil-rallye.mp4` (720×1280, 61 s, mit Ton: eigene Musik und Tipp-Töne, keine Stimme, Basti will keine). Liegt nur hier, die Rallye lädt dieselbe
  Datei über `/Dreikampf/profil-rallye.mp4`. Nicht umbenennen oder löschen, ohne die Rallye anzupassen (dort `film`).
- Öffnen: Menü → „Mein Profil“ → „▶️ Zur Rallye“ (`howtory`, Ereignis `video_rallye`). `howtoVideo(datei, ton)`: startet mit Ton, wenn Sound im Spiel an ist;
  lässt das Handy das nicht zu, stumm mit „🔊 Ton an“. Das alte Video bleibt „▶️ So geht’s“.
- Ändern sich PIN-Seite, Menü oder die Anmeldung in der Rallye sichtbar, passt das Video nicht mehr. Bilder: erfundenes Profil „Alex“, PIN 1234.
- PIN-Seite repariert: „PIN festlegen“ war seit dem Gemini-Feinschliff unter „Zurück“ gerutscht und grau.
- Geprüft auf 393×852 und 375×667 mit nachgebauter Datenbank. Auf echtem iPhone ungeprüft (vor allem Ton beim Start).

## Rallye-Belohnungen im Quiz (eingebaut 29.12.2026, Basti: „Freigabe“)
- Rallye-Belohnungen kommen aus `/Rallye/belohnung.js` (Block `RY`). Werden Freischalt-Regeln (`UNLOCKS`, `LEVEL_ITEMS`, `BADGE_ITEMS`, `FIG_LOCK`,
  `buildProg`) geändert oder neue Gegenstände ergänzt, muss die Rallye nachziehen: dort `tools/dreikampf-regeln.mjs` ausführen und neue Gegenstände
  in `DK` eintragen.
- 13 Belohnungen, nur Aussehen. Zahlen aus der Realtime Database `rallye/board` (nur lesen). Fehlt die Datei oder die Verbindung, läuft das Quiz wie bisher.
  Die Datei wird vor dem Hauptskript geladen: Antwortet sie langsam, startet das Quiz später.
- Geprüft (Kopie, 18 Testprofile): Level, XP, Siege, Abzeichen, Liga gleich; `UNLOCKS` 97 → 110, `ITEMS` 166 → 179; ohne Datei und bei
  Zugriffsfehler (401) keine Fehler. Echte Datenbank vom Quiz aus noch ungeprüft.

## Offen für den 4.1.2027
**Erklärvideo `profil-rallye.mp4` prüfen, aktualisieren und austauschen** (Auftrag von Basti, eingetragen 31.12.2026). Nicht vor dem 4.1.2027 anfangen.
1. `git pull`, diese Datei lesen. Aktuelle Rallye holen (`github.com/weishei/Rallye`): dort nur lesen, nichts ändern.
2. Basti fragen, ob die Rallye an diesem Tag schon fertig geändert ist (die Startseite ändert sich wohl noch einmal). Erst danach anfangen.
3. Grundlage ist Bastis angehängte Datei (2.893.933 Bytes, 61,2 s, 720×1280, 30 Bilder/s), **nicht** das Video im Projekt (2.528.438 Bytes):
   Nur in der angehängten Datei ist die neue Anmeldung schon drin. Stimmt die Größe nicht: stopp und Basti Bescheid sagen.
   Die Datei liegt nicht im Projekt und kam am 31.12.2026 nicht in der Sitzung an: Basti muss sie am 4.1. neu anhängen.
4. Das ganze Video Bild für Bild mit aktueller Rallye und aktuellem Dreikampf vergleichen, Basti alles nennen, was nicht mehr stimmt.
   Schon bekannt: Startseite der Rallye veraltet („Losfahren“, „Umziehen“), Sekunde 0 bis 3,4 und 41,4 bis 44,7.
5. Nur die veralteten Stellen ersetzen. Neue Bilder aus dem echten Spiel (393×852), erfundenes Profil „Alex“, Faultier im Marienkäfer.
   Nie echte Namen oder PINs zeigen. Beide Stellen sind stehende Bilder: erste x 380 bis 671, y 355 bis 984; zweite x 151 bis 567, y 309 bis 1213.
   Runde Ecken und Überblendungen beibehalten.
6. Länge, Ton, Musik und Texte sonst unverändert lassen.
7. Basti das fertige Video zeigen und auf seine Freigabe warten.
8. Erst nach der Freigabe `profil-rallye.mp4` austauschen, Name bleibt gleich (die Rallye lädt es von dort). `BUILD_ID` und `version.json` hochzählen.
9. Prüfen, dass es unter „Mein Profil“ bei „Zur Rallye“ startet, hochladen, kurz berichten.
10. Diese Aufgabe hier als erledigt eintragen.
Sonst nichts ändern: kein Quiz, keine Punkte, keine Liga, kein anderes Video.

## Offene Punkte
- **Sicherheit:** Stufe A (strengere Datenbank-Regeln, 17.11.2026) im Nachbau getestet, seit 17.11.2026 in Firebase aktiv.
  Neue Bereiche in der Datenbank brauchen ab dann eine eigene Regel, sonst wird das Schreiben abgelehnt.
  Gründer-Aufräumen löscht nichts mehr (20.11.2026), weil Bastis Handy-Anmeldung nicht zum Gründer-Eintrag passt: Meldungen bekommen
  `done:1` (ausgeblendet), PIN wird `{h:""}`, Zusammenführung `{to:""}`; beim Einlesen werden leere/erledigte Einträge übergangen.
  Stufe B (Profile wirklich schützen, braucht Firebase-Tarif Blaze) später. Details nicht ins öffentliche Projekt schreiben.
- **Phönixflug** (Geschick-Minispiel, früher „Dohlen-Schützenfest“): **eingebaut (12.11.2026)**. Offen:
  Test auf echten Handys (vor allem iPhone), Computer-Gegner nach echten Ergebnissen nachstellen.
  Details im Abschnitt unten.
- **Kreativität**: ins Spiel eingebaut (17.11.2026, Basti: „Bau ein“), im Nachbau getestet. Offen: Test mit Freunden auf echten Handys. Details im Abschnitt unten.
- **Fortschritt 21–30 und Weihnachts-Avatare**: eingebaut 20.11.2026, Details im Abschnitt unten.
- **Anfang 2027** die zeitgebundenen Fragen prüfen (Mindestlohn, Deutschlandticket, Haushalt, Euro-Länder,
  Bundespräsident usw. in „Wirtschaft & Politik“). Im Jahresrückblick: Erklärung der Aigner-Frage nach der Wahl am 30.1.2027 anpassen
  („Gewählt wäre sie die erste Frau …“), UN-Übergangs-Generalsekretärin (Quelle vom 23.12.2026) nachprüfen.
- **Profile:** Die Automatik `autoOnce` (ordnete beim Gründer in jedem neuen Browser alle Zusammenführungen neu nach Namen) ist seit 28.12.2026 entfernt.
  `doAuto` läuft nur noch über den Knopf im Gründer-Menü mit Rückfrage. Nicht wieder automatisch aufrufen.
- Ton-Problem auf manchen Handys: Ursache noch offen, Details von Basti abwarten.

## Phönixflug (Geschick-Minispiel, früher „Dohlen-Schützenfest“)
**Im Spiel (seit 12.11.2026):** Schlüssel `phx` in `SKILLS`/`SKG`, kommt so oft dran wie die anderen Geschick-Spiele (bis 20.1.2027 kommt die Gipfelrakete doppelt so oft).
Code-Block `const PHX=(function(){…})();` direkt vor `/* ========== Ende GESCHICK ========== */`, darin die
`dh…`-Funktionen wörtlich aus dem Prototyp. Anbindung: `skStage` (Spielfeld), `skTap` (Start, `data-sk="rl"` = Nachladen),
`skTick` (`PHX.tick`, nach 25 s `skFinish(Punkte)`), `skAfter` (`PHX.bind` nach jedem Neuzeichnen), `skDeadline`,
`skFmt`. Zustand liegt in `SK`. Wertung: mehr Punkte = besser (Standardzweig in `skMetric`), 0 Punkte = nicht platziert.
Ton über `ac`/`soundOn` des Hauptspiels, Effekte nach `fxAllowed()`. Startzahl = `st.seed` der Geschick-Runde.
Computer-Gegner `BOT_SK.phx=[100,190,300]` sind geschätzt (nur ein echtes Ergebnis: 205), nach Tests anpassen.

**Umbenennung (Basti, 08.11.2026):** Statt Alpendohlen fliegt ein Phönix, abgeleitet vom App-Symbol `icon.svg`
(Flammenfarben Rot/Orange/Gelb, Fächer aus Flammenfedern, Krone aus drei Flammen). Brezn und Gold-Brezn bleiben.
Treffer-Effekt neu: Glut und Funken, der Phönix zerfällt kurz zu Asche und steigt als Flämmchen davon.
Regeln, Zielfolge, Trefferbereiche und Punkte bleiben **unverändert** (Funktionen `dh…` nicht anfassen).
Im Code heißt die Zielart weiter `"dohle"`, damit die Zielfolge gleich bleibt.

- Spielbarer Prototyp mit Konzept (noch mit Dohlen): `docs/dohlen-prototyp.html`.
- Stilseite mit drei Varianten: `docs/phoenix-stil.html`. **Gewählt (10.11.2026): Variante B** (Sticker-Stil
  mit hellem Rand, Sternennacht), weil am leichtesten erkennbar.
- Spielbare Testseite mit neuer Optik: `docs/phoenixflug-test.html` (enthält auch „Alte Dohlen“ zum Vergleich,
  5-Sekunden-Standbild, Checkliste). Zeichnung als vorbereitete Bilder (Sprites), Hintergrund als ein Bild
  plus Wolken, damit es auf schwachen Handys flüssig bleibt. `#fps` an die Adresse hängen zeigt die Bildrate.
- Geprüft: `dh…`-Funktionen Zeichen für Zeichen gleich wie im Prototyp, Zielfolge und Treffer für 300 Folgen gleich,
  kein sichtbares Pixel von Phönix, Brezn oder Gold-Strahlen liegt außerhalb des Trefferbereichs.
- Treffer-Stopp friert nur den getroffenen Phönix kurz ein, nicht das ganze Bild (sonst würde die Runde länger).
- Ton: Web Audio, startet erst nach Tippen, `navigator.audioSession.type="playback"` wie im Hauptspiel
  (ab iOS 17 Ton trotz Stumm-Schalter, Musik anderer Apps pausiert). Nicht auf echtem iPhone geprüft.
- Phönix muss in den alten Dohlen-Umriss passen (etwa 30 Einheiten Radius), sonst wirkt der Trefferbereich unfair.
- Spielablauf und Logik aus dem Prototyp übernehmen (Funktionen `dh…`), nicht neu erfinden.

**Regeln laut Prototyp**
- 25 s, Phönixe (früher Alpendohlen) und Brezn fliegen quer über den Himmel. Antippen = Schuss.
- Drei Tiefen, erkennbar an der Größe: vorn 5, Mitte 10, hinten 25 Punkte. Zweimal pro Runde goldene Brezn: 50.
- 6 Schuss, dann Nachladen (0,6 s, Knopf oder Antippen der Patronen).
- Alle Spieler bekommen dieselbe Zielfolge über dieselbe Startzahl wie die anderen Minispiele (`dhSchedule(seed)`).
- Trefferbereich 35 % größer als die Figur, mindestens fingerbreit, das vorderste Ziel zählt.
- Kein Blut, keine Waffe im Bild. Getroffene Phönixe zerfallen zu Glut und steigen als Flämmchen auf.
- Wertung im Dreikampf wie bei den anderen Geschick-Spielen über die Platzierung.

**Testergebnis (Basti, 08.11.2026)**
- Ohne Erklärung verstanden: ja.
- 205 Punkte, 16 Treffer bei 18 Schuss (vorn 5, Mitte 8, hinten 2, Gold 1). Er schießt also genau, aber wenig.
- Die simulierten Werte (Gelegenheit 115, normal 280, Profi 470) sind damit vermutlich zu hoch.
  Solo-Gegner nach echten Ergebnissen einstellen, nicht nach der Simulation. Basti nach weiteren Testrunden fragen.
- Auf der Testseite überlappt am Handy der Nachladen-Knopf den Text (nur Layout der Testseite).

**Vor dem Einbau mit Basti klären**
- **Optik:** Basti will, dass es „noch schöner“ wird. Erst fragen, was genau (z. B. Figuren, Hintergrund,
  Treffer-Effekte, Animationen, Ton). Vorschläge zeigen, bevor gebaut wird.
- Dauer (25 s ist deutlich länger als Treffsicher ~7 s und Brezn-Jagd 10 s), Häufigkeit, Name.
- Ablauf, wenn die Zeit der Runde endet, während jemand noch spielt (wie bei den anderen Zeitspielen werten).
- Auf echten Handys testen, vor allem iPhone.

## Kreativ-Runden (eingebaut 17.11.2026)
**Idee:** neue Säule „Kreativität“ mit zwei Gruppen-Spielen. Entschieden (Basti): als **Überraschungsrunden** wie Bluff und
Mehrheit, **nur ab 3 echten Spielern, nur bei Normal und Lang, nie im Solo, nie mit Computer-Gegnern** (in `SOLO_NO`
und `MIN3`). Bluff-Runde bleibt unverändert. Design: **gemischt** – Entwurf A (Notizzettel, Antworten A–D) für
Kritzel-Raten, Entwurf B (bunte Zettel, 😂-Stempel) für Lacher der Runde. Entwürfe: `docs/kreativ-entwurf.html`.

**Kritzel-Raten ✏️:** 3 Zeichnungen pro Runde (reihum, niemand doppelt). Der Zeichner sieht geheim einen Begriff,
3 s Countdown, 45 s zeichnen (6 Farben, 2 Stiftdicken, Zurück, Löschen, keine Buchstaben/Zahlen). Die anderen sehen die
Zeichnung live und tippen eine von 4 Antworten (3 falsche aus derselben Gruppe), nur ein Tipp. Punkte: richtig 100 plus
Tempo-Bonus bis 100 (`100*(1-t/45s)`), Zeichner 50 pro richtigem Tipp, höchstens 300, falsch 0.
Begriffe (freigegeben): 150 in 6 Gruppen zu je 25 – Tiere, Essen, Bayern, Sport, **Tätigkeiten** (statt Berufen, damit
nichts gegendert werden muss), Gegenstände.

**Lacher der Runde 😂:** 2 Aufgaben pro Runde. Alle schreiben in 60 s eine Antwort (max. 60 Zeichen), dann anonyme
Abstimmung (40 s), eigene nicht wählbar, leere Antworten werden nicht gezeigt, die Leitung kann eine Antwort ausblenden
(zählt dann 0). Punkte: 100 pro Stimme plus 100 für die meisten Stimmen (bei Gleichstand alle Besten, nur wenn > 0).
Lückensätze (freigegeben): 80 Stück. Spielertexte immer mit `h()` als Text, nie als HTML.

**Testseite `docs/kreativ-prototyp.html`:** beide Spiele komplett, gleiche Bausteine und CSS wie `index.html`.
Mehrere Fenster im selben Browser spielen zusammen (gemeinsamer Speicher im Browser statt Firebase, Raum über
`?room=NAME`, Name über `&name=`). Datenaufbau wie im Spiel: Spielstand mit `steps`, `idx`, `reveal`, Antworten-Schnappschuss
`A`, Spieler-Einträge mit `ans`. Testhilfen: weiteres Fenster, schlechtes Netz (1,5 s Verzögerung), Fenster verlassen.
Zeichnung: Striche vereinfacht (Ramer-Douglas-Peucker, 1000er-Raster) und alle 300 ms als eigenes kleines Paket gesendet
(im Spiel: eigene Firestore-Dokumente pro Paket, damit Zuschauer nur Neues bekommen).

**Geprüft (17.11.2026, 4–5 Fenster, 30 Prüfungen bestanden):** Punkte beider Spiele inkl. Tempo-Bonus und Gleichstand,
Zeichner verlässt das Spiel (Runde übersprungen, niemand bekommt oder verliert Punkte), Zeit läuft ab, später Gast schaut zu,
zwei Räume gleichzeitig getrennt, schlechtes Netz, eingeschleuster HTML-Code wird nur als Text gezeigt, Leitungsübergabe.
Datenmenge pro Zeichnung: normal ~2,3 KB in ~45 Paketen, ungünstigster Fall (41 s Dauerkritzeln) ~12 KB in ~160 Paketen
(nur Nutzdaten, Firebase-Zuschlag pro Paket kommt dazu). Kleines iPhone (375×667): kein seitliches Scrollen,
Werkzeuge und Antworten ohne Scrollen sichtbar.
Beim Test gefunden und behoben: Wiederbeitreten muss den Spieler-Eintrag neu anlegen (sonst wandern alte Antworten mit),
Zeichner gilt erst nach Verlassen oder 20 s ohne Lebenszeichen als weg (kurzer App-Wechsel erlaubt).

**Im Spiel (seit 17.11.2026):** Block `const KR=(function(){…})();` direkt vor `/* ========== Ende GESCHICK ========== */`,
darin Begriffe und Lückensätze. Modus-Schlüssel `kz` (Kritzel-Raten) und `lach` (Lacher), Schritt-Arten `kz`, `lw` (schreiben),
`lv` (abstimmen). Angebunden über `POOL_MODES`, `MODES`, `MIN3`, `SOLO_NO`, `fits` (Sperre bei „Kurz“), `buildSteps`
(`KR.steps`), `STEP_T` (sonst wird der Spielstand als kaputt verworfen!), `QTYPES`, `NOBONUS`, `extraPoints` (`KR.points`),
`expired`, `myWindow` (`KR.total`), `hostTick` (`KR.timing`, `KR.hostCheck`, „skip“ setzt `G.skip[idx]`), `vMain` (`KR.view`),
`mainKey` (`KR.viewKey`), `afterMain` (`KR.after`), `act` (kzguess, kzcol, kzwid, kzundo, kzclr, lwsend, lvvote, lvhide).
Ausblenden durch die Leitung: `G.hid[idx][uid]`. Zeichnung: eigene Dokumente `kzs/{G.v}_{idx}_{seq}` mit Feld `g`=G.v (Abfrage `where("g","==",G.v)`, `o` = JSON-Text,
nur anlegen, nicht ändern); sperren die Datenbank-Regeln das, schickt das Handy die Pakete im eigenen Spieler-Eintrag (`kz.{v_idx}.cNNNN`, etwa jede Sekunde).
Zeichner-Lebenszeichen: `seen` alle 5 s während der eigenen Zeichnung. Häufigkeit: in etwa jedem 9. Normal-/Lang-Spiel mit
≥ 3 Leuten je eine der beiden Runden (Messung mit `buildSteps`, 300 Spiele).
**Geprüft im Firebase-Nachbau (17.11.2026, 4 Spieler + Gast, 45 Prüfungen, zweimal: offene Regeln und gesperrter
Zeichnungs-Speicher):** Auswahl (nie Kurz, nie Solo, nie unter 3), live zeichnen inkl. Zurück, später Gast schaut zu,
Punkte inkl. Tempo, alle Handys rechnen gleich, Zeit läuft ab, Zeichner verlässt das Spiel, Schreibfeld bleibt beim Neuzeichnen
offen, leere Antwort, HTML-Code nur als Text, Gleichstand, Ausblenden, Spiel läuft bis zum Ende, keine Fehler.
**Offen:** Test mit Freunden auf echten Handys (vor allem iPhone: Zeichnen mit dem Finger, Tastatur beim Lacher).
Die Regeln (Stufe A) erlauben `kzs` nur zum Anlegen, max. 20.000 Zeichen pro Paket. Ersatzweg bleibt als Absicherung im Code.


## Fortschritt: Levels 21–30 und Weihnachts-Avatare (eingebaut 20.11.2026)
**Freigegeben (Basti, 19./20.11.2026):** Liste `docs/fortschritt-liste.html`, Vorschau `docs/avatar-vorschau.html` (je Figur Entwurf A gewählt).
- **Levels:** `LEVELS` hat 30 Stufen, Abstand wächst um 200 XP (Level 21 bei 28.200 … Level 30 „Quizgott²“ bei 66.000). Alles, was früher fest
  mit 20 rechnete (`levelTitle`, `levelSpan`, `nextReward`), nutzt jetzt `LEVELS.length`. Figurgröße in `avatarSVG` auf Level-20-Größe begrenzt.
  Figur-Stufen bleiben 5 (`stageOf`, letzte Stufe ab Level 17).
- **Neuer Code-Block `const AVN=(function(){…})();`** direkt vor `/* ---------- Level, XP, Abzeichen ---------- */`: Figuren `santa`, `reindeer`,
  `xbaum`, `birne` (Geistesblitz), neue Gegenstände, Hintergründe, Effekte, Rahmen. Die alten Zeichenfunktionen (`hatSvg`, `glSvg`, `handSvg`,
  `neckSvg`, `petSvg`, `fxSvg`, `frameSvg`) werden direkt danach umhüllt: zuerst AVN, sonst alt. `avatarSVG` ruft `F.d(s,eq)` auf, damit
  Weihnachtsmütze, Geweih, Stern und Rentier-Halsband verschwinden, wenn ein anderer Hut bzw. ein anderes Hals-Teil getragen wird.
- **Belohnungen** in `LEVEL_ITEMS`/`LEVEL_ITEMS2` (21–30), neue Bedingungen in `UNLOCKS`, Figuren in `FIG_LOCK`, Jubel in `cheerFx`
  (`goldregen`, `schneegestoeber`, `schneeball` mit eigenem CSS `.fx-sb`/`.fx-splat`), Figuren-Sprüche in `FIGFX`.
- **Weihnachten:** `buildProg` zählt `xmG`/`xmW` (Gruppe) und `xmS`/`xmWS` (Solo, zählt halb) nur für Ergebnisse mit `xm` **und** Datum
  im Weihnachtszeitraum 20.11.–6.1. (`xmasOn(g.at)`, ohne Datum zählt nicht). Freischaltung bleibt, weil die Ergebnisse gespeichert bleiben.
  Nichts Neues in der Datenbank, Stufe-A-Regeln unverändert.
- **Schneefall/Fragezeichen** bewegen sich per CSS (`.avn-snow`, `.avn-spin`), stehen still bei „Bewegung reduzieren“ und ohne Effekte.
- **Geprüft (20.11.2026):** echte Daten (Export 14.11.) alt gegen neu: niemand verliert etwas, XP/Level unverändert; Testprofile 0/10.000/25.000/
  40.000/66.000 XP; Level-Grenzen; Weihnachtsspiele im/außerhalb des Zeitraums, ohne Datum, Solo halb; alle 34 Gegenstände gezeichnet und mit
  Bedingung; Lobby, Rangliste, Profil, Garderobe auf 375×667 ohne seitliches Scrollen, keine Fehler.
- **Weihnachts-Haustiere (21.11.2026, Basti: „Bau weihnachtliche Haustiere ein“):** in `AVN.pet` und `ITEMS_NEW` (xm:1), Bedingungen in `UNLOCKS`:
  `pinguin` (Pinguin mit Mütze, 1 Weihnachtsspiel), `lebkuchen` (Lebkuchenmann, 3 Spiele), `schneemann` (Mini-Schneemann, 1 Sieg), `eisbaer` (Eisbär-Baby, 3 Siege).
- **Offen:** Schneefall auf alten Handys ungeprüft. Rentier ohne rote Nase lassen (geschützte Figur).
