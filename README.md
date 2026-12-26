# Stozer Play – Website

Statische Studio-Website für App Store Connect, Google Play Console und Werbenetzwerke. Kein Build, keine Abhängigkeiten: Dateien ändern, pushen, fertig.

| Datei | Zweck |
|---|---|
| `index.html` | Startseite, Spiele, Support und FAQ |
| `privacy.html` | Datenschutzerklärung für alle Spiele |
| `imprint.html` | Impressum |
| `app-ads.txt` | Publisher-IDs der Werbenetzwerke |
| `assets/` | Design, Sprachumschalter, Schriften, Icons |

## 1. Auf GitHub Pages veröffentlichen

1. Das Repository muss **`podbihis-sys.github.io`** heißen und **öffentlich** sein.
   - Der Name ist wichtig: Werbenetzwerke suchen `app-ads.txt` nur direkt unter der Domain. Bei jedem anderen Namen läge die Datei in einem Unterordner und würde nicht gefunden.
   - Private Repositories brauchen für Pages einen bezahlten GitHub-Tarif.
2. Im Repository: **Settings → Pages → Build and deployment**. Source: **Deploy from a branch**, Branch: **main**, Ordner: **/ (root)**, dann **Save**.
3. Nach ein bis zwei Minuten <https://podbihis-sys.github.io/> öffnen.

Jeder Push auf `main` aktualisiert die Website.

## 2. Vor dem Eintragen in den Stores

- [ ] `imprint.html` und `privacy.html` (Abschnitt 1): Vor- und Nachnamen des Betreibers ergänzen, auf Englisch **und** Deutsch. Nach Eintragung der d.o.o.: Firma, Geschäftsführer, Registergericht und Registernummer eintragen.
- [ ] `privacy.html`: Vertreter in der EU (Art. 27 DSGVO) klären und in Abschnitt 1 ergänzen.
- [ ] `privacy.html`: prüfen, ob alles zum fertigen Spiel passt, am besten auch rechtlich prüfen lassen. Die Seite verspricht unter anderem:
  - Einwilligungsabfrage in EWR, Großbritannien und der Schweiz, auf iOS zusätzlich die Tracking-Abfrage
  - Die Einwilligung lässt sich in den Einstellungen des Spiels ändern
  - Nutzungsstatistik nur nach Zustimmung, Löschung nach spätestens 13 Monaten
  - Spiele richten sich nicht an Kinder unter 13 (muss zur Zielgruppe in der Play Console passen)
- [ ] `assets/recycling-chaos-icon.svg`: durch das endgültige App-Icon ersetzen.

## 3. Diese URLs eintragen

### App Store Connect

| Feld | URL |
|---|---|
| Support URL | `https://podbihis-sys.github.io/#support` |
| Marketing URL | `https://podbihis-sys.github.io/` |
| Privacy Policy URL (App Privacy) | `https://podbihis-sys.github.io/privacy.html` |

Die Marketing URL ist bei Apple freiwillig, für `app-ads.txt` aber nötig: Darüber finden die Werbenetzwerke deine Domain.

### Google Play Console

| Feld | URL |
|---|---|
| Website (Kontaktdaten im Store-Eintrag) | `https://podbihis-sys.github.io/` |
| Datenschutzerklärung (App-Inhalte) | `https://podbihis-sys.github.io/privacy.html` |

### AppLovin, AdMob, Unity Ads, Mintegral

| Feld | URL |
|---|---|
| Website / Developer URL | `https://podbihis-sys.github.io/` |
| Privacy Policy | `https://podbihis-sys.github.io/privacy.html` |
| app-ads.txt (wird automatisch gesucht) | `https://podbihis-sys.github.io/app-ads.txt` |

Für deutsche Store-Einträge: `?lang=de` anhängen, zum Beispiel `https://podbihis-sys.github.io/privacy.html?lang=de`.

## 4. `app-ads.txt` füllen

Jedes Werbenetzwerk zeigt im Dashboard fertige Zeilen für `app-ads.txt` an. Kopiere sie unverändert unter die passende Überschrift, ohne `#` am Anfang. Beispiel für AdMob:

```
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
```

Das Spiel muss dafür im Store veröffentlicht sein und die Website von oben im Store-Eintrag stehen. Bis die Netzwerke die Datei einlesen, kann es einen Tag oder länger dauern.

## 5. Weiteres Spiel ergänzen

In `index.html` steht unter dem ersten Spiel ein Kommentar **ADD ANOTHER GAME** mit einer fertigen Vorlage: Icon in `assets/` legen, Block aus dem Kommentar kopieren, Texte ausfüllen. Neue Spiele erscheinen untereinander.

Nutzt ein neues Spiel weitere Werbe- oder Analysedienste, ergänze sie auch in `privacy.html`.

## Eigene Domain (optional)

Unter **Settings → Pages → Custom domain** eintragen. Danach alle URLs in den Stores auf die neue Domain ändern, sonst wird `app-ads.txt` dort nicht gefunden.

## Schriften

Lilita One und Nunito, beide unter der SIL Open Font License (`assets/fonts/OFL-*.txt`).
