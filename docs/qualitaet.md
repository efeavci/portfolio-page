# Prüfprotokoll für EWEB HS26

Stand der lokalen Prüfung am 18. Dezember 2026. Die [GitHub-Actions-Läufe](https://github.com/efeavci/portfolio-page/actions/workflows/deploy.yml) zeigen das Ergebnis je Commit.

## Was die Tests prüfen

| Datei | Abdeckung |
| --- | --- |
| [chat.test.js](../tests/chat.test.js) | 11 Node-Tests. Getrennte Längenlimits, UTF-8-Grösse, ungültige Nachrichten, Origin, fehlende Bindungen, Rate-Limit, Modellfehler, Projektwissen und Übersetzungen |
| [portfolio.spec.js](../tests/portfolio.spec.js) | 12 Chromium-Tests. Layout, Navigation, Designs, Übersetzungs-Cache samt Ausfall, sechs Projektansichten mit 31 Kapiteln, Bildergalerie, sieben Nachweis-Buttons mit drei verschiedenen PDF-Dateien, Chat und Direktlinks |
| [features.spec.js](../tests/features.spec.js) | 3 Chromium-Tests. Zwei axe-Prüfungen sowie ein Bedienablauf mit Kopieren, Textformatierung, Projektlink, Abbruch und Löschen des Chats |
| [compatibility.spec.js](../tests/compatibility.spec.js) | 2 Abläufe pro Browser-Engine. Filter, Browserverlauf, Skill-Verweise, Zoom, aktive Navigation und Lesefortschritt in Chromium, Firefox und WebKit |

Ein vollständiger Lauf umfasst 11 Node-Tests sowie 21 Browserfälle. Im lokalen Arbeitsbereich liefen Chromium und Firefox. WebKit läuft auf dem Ubuntu-Runner mit zusätzlich installierten Systembibliotheken. Der WebKit-Test ist eine Prüfung der Browser-Engine. Safari auf einem echten iPhone kann sich bei Bildschirmtastatur, Systemleisten und Touch-Bedienung anders verhalten.

Die erste vollständige CI-Prüfung dieser Erweiterung bestand [alle 29 damaligen Tests](https://github.com/efeavci/portfolio-page/actions/runs/50353906390), einschliesslich WebKit. Der getrennte Linktest erhielt HTTP 200 für Hot Chilli Pepper, EcoCharge, den BFH-Showroom und das GitHub-Profil. Der anschliessende Live-Test zeigte eine Verwechslung von Restaurantname und Strassenadresse in einer Modellantwort. Die Website nutzt für Hot Chilli Pepper nun die Projektkapitel. Ein zusätzlicher Node-Test deckt diese Korrektur ab.

### Responsivität

Der Layout-Test kombiniert Deutsch, Englisch, Französisch und Italienisch mit 320 × 568, 360 × 740, 390 × 844, 667 × 375, 768 × 1024, 1024 × 768, 1120 × 760, 1121 × 760, 1280 × 720 und 1920 × 1080 Pixeln. Damit sind 40 Kombinationen abgedeckt. Die benachbarten Breiten 1120 und 1121 prüfen den Wechsel von zwei auf drei Projektspalten.

Zwei zusätzliche Tests prüfen die Bedienung. Bei 320, 667 und 1440 Pixeln wechselt der KI-Button zwischen Einleitung und Kopfzeile. Escape gibt ihm den Fokus zurück. In EcoCharge wählt der Test das zweite Bild, stellt die Browseruhr um 20 Sekunden vor und prüft, dass die Auswahl bestehen bleibt. Er prüft beide Pfeile am Anfang und Ende der Galerie sowie den Bildwechsel in Monitoring und in der vergrösserten Ansicht.

Die Tests vergleichen die Dokumentbreite mit dem sichtbaren Bereich. Sie kontrollieren ausserdem die Position des Chatbuttons, die Grenzen der SBC-Grafik sowie die Breite der Projekttexte, Nachweis-Buttons und Navigation. Ein menschlicher Blick bleibt für Bildwirkung und Lesefluss wichtig.

### Barrierefreiheit

axe-core prüft die Hauptansicht, das KI-Projekt, die erste Zertifikatsansicht und den geöffneten Chat im hellen und dunklen Design. Die Auswahl umfasst automatisch prüfbare Regeln aus WCAG 2.0 und 2.1 der Stufen A und AA. Gefundene Probleme mit Kontrast, zugänglichen Bezeichnungen und der Tastaturbedienung scrollbarer Dialoge wurden korrigiert.

Die Prüfung ersetzt keinen vollständigen WCAG-Audit. Für eine manuelle Kontrolle mit der Tabulatortaste zum ersten Projekt wechseln, es mit Enter öffnen, die Kapitel durchgehen und mit Escape schliessen. Der Fokus soll wieder auf der Projekt-Schaltfläche liegen. Dasselbe mit einem Nachweis wiederholen und die Zoom-Schritte testen.

### Chat und Datenschutz

Die automatisierten Tests simulieren KI-Antworten und Fehler. Sie verbrauchen kein Workers-AI-Kontingent und prüfen keine Verfügbarkeit des externen Dienstes. Ein Regressionstest verwendet eine Antwort mit 980 Zeichen und simuliert anschliessend HTTP 400. Er kontrolliert die einmalige Wiederholung ohne Verlauf sowie die Anzeige bei HTTP 429.

Der Worker behandelt externe Eingaben getrennt von der Browserlogik. Für sensible Eingaben ist der Chat ungeeignet. Bei den Nachweisen und internen Projekten sind nur für die Veröffentlichung freigegebene Kopien zu verwenden. Eine geänderte Datei in der aktuellen Version entfernt keine früheren Kopien aus der Git-Historie.

## Lighthouse und Ladeverhalten

Vergleich lokaler Vite-Produktionsbuilds im mobilen Lighthouse-Profil mit Lighthouse 12.8.2 und Chromium. Der Ausgangspunkt war Commit 82dc641. Die beiden Messungen der Überarbeitung erfolgten vor der letzten Änderung der 3CX-Wortmarke. Die Ergebnisse sind Laborwerte. Rechnerlast und Netzwerkbedingungen können sie verändern.

| Metrik | Ausgangspunkt | Überarbeitung, Lauf 1 | Überarbeitung, Lauf 2 |
| --- | ---: | ---: | ---: |
| Performance | 92 | 95 | 99 |
| Barrierefreiheit | 96 | 100 | 100 |
| Best Practices | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 |
| Übertragene Daten | 851 KiB | 265 KiB | 265 KiB |
| Total Blocking Time | 340 ms | 220 ms | 60 ms |
| Largest Contentful Paint | 1,6 s | 2,0 s | 1,9 s |
| Cumulative Layout Shift | 0 | 0 | 0 |

Die übertragenen Daten gingen in diesen Läufen um rund 69 Prozent zurück. Das grösste sichtbare Element erschien dabei etwas später. Für belastbare Aussagen über diese Zeit sind mehrere vergleichbare Messungen auf realen Geräten sinnvoll.

Vite verkleinert beim Build das dekorative Monitoring-Titelbild mit Sharp auf höchstens 1100 Pixel Breite. Die ausgelieferte WebP-Datei sank von 574,94 auf 50,53 kB. Quellbild, Nachweise und lesekritische Screenshots bleiben unverändert. Bilder in zunächst geschlossenen Ansichten werden über natives Lazy Loading angefordert. Für das Restaurantlogo sind Breite und Höhe vor dem Laden bekannt.

Zum Wiederholen erst `npm run build`, danach `npm run audit:page` ausführen. Bei Bedarf den Browser über `CHROME_PATH` auswählen. Das Skript startet die lokale Vorschau auf Port 4178 und schreibt `lighthouse-report.json`. Der Bericht ist in Git ignoriert.

## Einordnung im Bewertungsraster

- **Erreichbarkeit** – Der [öffentliche Link](https://efeavci.github.io/portfolio-page/) und das [Repository](https://github.com/efeavci/portfolio-page) sind die beiden Abgabelinks.
- **Responsivität** – Flexible Raster, umbrochene Kapitel, überarbeitete Kopfzeile und Messungen an den Layoutgrenzen.
- **Codequalität** – Vue-Komponenten, ausgelagerte Daten, gemeinsam genutzte Funktionen, Fetch mit Cache, Worker mit Validierung, ESLint, automatisierte Tests und CI.
- **Commit-Historie** – Der [Verlauf auf main](https://github.com/efeavci/portfolio-page/commits/main/) zeigt die Entwicklung. Nach der Abgabe sind gemäss Aufgabenstellung keine weiteren Commits erlaubt.
- **Gestaltung und Bedienung** – Navigation mit Fortschritt, Projektfilter, interaktive Projektansichten, verknüpfte Skills, Nachweise, Sprachwahl und Chat.

Die Einzelkriterien im Aufgabenblatt ergeben zusammen 60 Punkte. Die angegebene Gesamtsumme lautet 50. Über die Gewichtung entscheidet die Lehrperson.
