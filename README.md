# Alkoholtracker

Ein Trinktagebuch fürs Handy: Getränke erfassen, Statistik ansehen, Promille grob schätzen.

Die App läuft im Browser, lässt sich installieren und funktioniert ohne Internet. Alle Einträge bleiben im Speicher des Geräts und werden nirgendwohin übertragen. Dieses Repository enthält nur den Programmcode.

- `src/` ist der Quelltext. `python3 src/build.py` (braucht Pillow) baut daraus die Seite nach `docs/`.
- GitHub Pages liefert den Ordner `docs/` aus.
- `src/index.html` läuft auch als Claude-Artifact. `src/lokal.js` ersetzt dort den Speicher durch den des Browsers.

Die Promilleschätzung (Watson, Widmark) sagt nicht, ob jemand fahren darf. Die Schrift Barlow steht unter der SIL Open Font License.
