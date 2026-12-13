# Access 1 – Vokabeln und Grammatik

Vokabel- und Grammatiktrainer für *Access 1* (Englisch, 5. Klasse), ähnlich wie Anki oder Quizlet. Läuft im Browser, gemacht fürs iPad.

## Vokabeln

- 944 Wörter, neue Wörter kommen gemischt aus allen ausgewählten Teilen, von „Here we go“ bis Unit 5, jedes mit **5 Beispielsätzen**. Bei jeder Abfrage wird ein anderer Satz gewählt, damit man sich nicht den Satz statt des Wortes merkt.
- **8 Abfragearten**, die pro Wort abwechseln (die zwei zuletzt benutzten werden ausgelassen):
  Deutsch → Englisch schreiben · Lückensatz schreiben · Hören und schreiben (Diktat) · Englisch → Deutsch schreiben · Multiple Choice (englisches Wort / deutsche Bedeutung / Lückensatz) · Karteikarte (beide Richtungen)
- **Strenge Rechtschreibprüfung:** jeder Buchstabe zählt, ebenso Groß-/Kleinschreibung, Apostrophe, Bindestriche und Kommas (auch bei Deutsch). Nicht gewertet werden nur Satzzeichen am Satzende, Leerzeichen sowie „a/an“ und „(to)“ am Anfang; Kurz- und Langform (don't / do not) gelten beide. Bei Fehlern werden die falschen Buchstaben markiert, und das Wort muss einmal richtig abgeschrieben werden.
- **Lernkartei mit 5 Fächern** (Wiederholung nach 1, 2, 4, 8, 16 Tagen). Leichte Abfragearten (Auswahl, Karteikarte) bringen ein Wort höchstens bis Fach 2 – weiter kommt es nur, wenn es richtig **geschrieben** wurde.

## Grammatik

22 Themen nach dem Grammar File (GF 1–17), z. B. be, there is/are, can, simple present, s-Genitiv, Häufigkeitsadverbien, simple past, Plural, present progressive, Wortstellung. Jede Aufgabe wird aus Vorlagen neu zusammengesetzt; Aufgabenformen: Lücke schreiben, Auswahl, „Welcher Satz ist richtig?“, Satz umformen, Wörter sortieren. Auch hier zählen Groß-/Kleinschreibung und Apostrophe (Abby's ≠ Abbys, Does ≠ does am Satzanfang).

## Speichern

Der Lernstand liegt **auf dem Gerät** (localStorage), nicht auf GitHub.

- Die App auf dem iPad über **Safari → Teilen → Zum Home-Bildschirm** installieren und immer über dieses Symbol öffnen. Die Home-Bildschirm-App hat einen eigenen Speicher, getrennt von Safari, und wird nicht automatisch gelöscht.
- Unter *Einstellungen und Sicherung* gibt es einen **Sicherungscode** zum Kopieren und Wiederherstellen (z. B. für ein neues Gerät).

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | die App |
| `grammar.js` | Grammatik-Aufgaben (Vorlagen und Regeln) |
| `vocab.txt` | Wörter: `Englisch \| Deutsch \| Beispielsatz mit {Wort} \| Hinweis`; Abschnitte `@Unit 2 \| Part A` |
| `saetze.txt` | je 4 weitere Beispielsätze pro Wort, gleiche Reihenfolge wie `vocab.txt` |
| `build_data.py` | prüft beide Dateien und erzeugt `vocab.json` |
| `vocab.json` | erzeugte Daten, wird von der App geladen |
| `manifest.webmanifest`, `sw.js`, `*.png` | Home-Bildschirm-App und Offline-Nutzung |

## Vokabeln korrigieren

1. Zeile in `vocab.txt` bzw. `saetze.txt` ändern.
2. `python3 build_data.py` ausführen (meldet Fehler, schreibt `vocab.json` neu).
3. Commit und Push – GitHub Pages aktualisiert die App nach ca. einer Minute.

Hinweis: Der Lernstand hängt an Englisch + Deutsch eines Eintrags. Wird ein Eintrag geändert, startet dieses Wort wieder als „neu“.

## Lokal starten

```sh
python3 -m http.server 8000   # dann http://localhost:8000 öffnen
```

## Hinweis zum Inhalt

Die Wortliste und die Grammatikthemen stammen aus dem Schulbuch *Access 1* (Cornelsen) und sind für den privaten Lerngebrauch gedacht. Die Beispielsätze und Aufgaben sind größtenteils selbst geschrieben.
