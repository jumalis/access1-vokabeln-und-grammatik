# Access 1 – Vokabeltrainer

Vokabeltrainer für die Vokabeln aus *Access 1* (Englisch, 5. Klasse, „Here we go“ bis Unit 5), ähnlich wie Anki oder Quizlet.

## Funktionen

- **Gemischte Abfrage:** Deutsch → Englisch schreiben, Lückensatz, Englisch → Deutsch schreiben, Karteikarte umdrehen
- **Strenge Rechtschreibprüfung:** jeder Buchstabe zählt; Groß-/Kleinschreibung, Satzzeichen, „a/an“ und „(to)“ werden ignoriert
- **Fehler abschreiben:** Bei einem Fehler werden die falschen Buchstaben markiert, das Wort muss einmal richtig abgeschrieben werden
- **Lernkartei:** 5 Fächer, Wiederholung nach 1, 2, 4, 8 und 16 Tagen
- **Auswahl:** einzelne Units oder Teile (z. B. Unit 2, Part A) zur Testvorbereitung
- **Vorlesen:** englische Aussprache (britisch) per Lautsprecher-Knopf
- Der Lernstand wird im Browser gespeichert (localStorage, pro Gerät)

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | die App (eine Seite, ohne Abhängigkeiten außer Google Fonts) |
| `vocab.json` | Vokabeldaten, wird von `index.html` geladen |
| `vocab.txt` | Quelle der Vokabeln, gut lesbar und bearbeitbar |
| `build_data.py` | erzeugt `vocab.json` aus `vocab.txt` |

## Lokal starten

`index.html` lädt `vocab.json` per `fetch`, deshalb über einen kleinen Webserver öffnen (nicht per Doppelklick):

```sh
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Vokabeln korrigieren

1. In `vocab.txt` die Zeile ändern. Format: `Englisch | Deutsch | Beispielsatz mit {Wort} | Hinweis (optional)`; Abschnitte beginnen mit `@Unit 2 | Part A`.
2. `python3 build_data.py` ausführen – das prüft die Datei und schreibt `vocab.json` neu.

Hinweis: Der Lernstand hängt an Englisch + Deutsch eines Eintrags. Wird ein Eintrag geändert, startet dieses Wort wieder als „neu“.

## Hinweis zum Inhalt

Die Wortliste stammt aus dem Schulbuch *Access 1* (Cornelsen) und ist nur für den privaten Gebrauch gedacht. Die Beispielsätze sind größtenteils selbst geschrieben.
