# Efe Avci · Portfolio

[Portfolio öffnen](https://efeavci.github.io/portfolio-page/) · [Repository](https://github.com/efeavci/portfolio-page) · [Tests und Veröffentlichungen](https://github.com/efeavci/portfolio-page/actions/workflows/deploy.yml)

Das Portfolio für EWEB im Herbstsemester 2026 zeigt meine Arbeit in IT-Betrieb, Webentwicklung und KI. Die Projektansichten erklären die Ausgangslage, meine Aufgaben und die technische Umsetzung. Bei internen Arbeiten führt der Link zur Dokumentation im Portfolio.

| Projekt | Schwerpunkt | Filter |
| --- | --- | --- |
| [KI & Automatisierung](https://efeavci.github.io/portfolio-page/#ki-details) | 3CX-Sprachassistent mit Whisper, Ollama und ElevenLabs, Intranet, Tickets und HR-Abläufe | KI |
| [Monitoring](https://efeavci.github.io/portfolio-page/#monitoring-details) | Nutzung von Nachrichten und Bildern auswerten | Web |
| [Hot Chilli Pepper](https://efeavci.github.io/portfolio-page/#hotchilli-details) | Restaurant-Website mit Speisekarte und Kontakt | Web |
| [EcoCharge](https://efeavci.github.io/portfolio-page/#ecocharge-details) | Ladeplanung anhand von Strompreisen, Solarertrag und Einstellungen | Web |
| [3CX SBC auf Raspberry Pi](https://efeavci.github.io/portfolio-page/#sbc-details) | Mitarbeit beim Wechsel vom Rechenzentrum in die Cloud und Einrichtung der Session Border Controller | Infrastruktur |
| [Migration zu Google Workspace](https://efeavci.github.io/portfolio-page/#gws-details) | Wechsel von Microsoft zu Google Workspace, Datenübernahme, Geräte und Support | Infrastruktur |

## Lokal starten

Node.js 22 ab 22.13 oder Node.js 24 und npm verwenden. Vite stellt die Website unter dem Basispfad `/portfolio-page/` bereit.

```sh
npm ci
npm run dev
```

Für einen vollständigen Testlauf mit Browsern einmalig die Playwright-Browser installieren. Auf Linux installiert die Option `--with-deps` auch die erforderlichen Systembibliotheken.

```sh
npx playwright install --with-deps chromium firefox webkit
npm run check
```

## Bedienung

- Die Navigationsleiste markiert den aktuellen Abschnitt mit einer Unterstreichung und `aria-current`. Die schmale Linie zeigt den Lesefortschritt. «Frag Efe AI» steht bei den Aktionen der Einleitung. Beim Scrollen wechselt derselbe Button über Vue Teleport als Stern in die Kopfzeile. So bleibt der Text darunter frei. Beim Zurückscrollen erscheint wieder die Beschriftung.
- Die Filter grenzen die Auswahl auf KI, Web oder Infrastruktur ein. «Alle» stellt die sechs Karten wieder her. Passende Skills und Chatantworten führen direkt zum Projekt. Beim Öffnen erhält der Dialog eine eigene URL, die sich über die Adressleiste teilen lässt.
- In EcoCharge, Monitoring und der Bildansicht wählen Besucher das Bild über Pfeile oder direkt über die Punkte aus. Nach dem letzten Bild führt der rechte Pfeil wieder zum ersten Bild. Der längere Strich markiert die Auswahl. Es gibt keinen Timer. EcoCharge merkt sich die Auswahl pro Kapitel, bis das Projekt neu geöffnet wird. In der vergrösserten Ansicht funktionieren auch die Pfeiltasten.
- Kapitel lassen sich per Tastatur anwählen. Escape schliesst die Bildansicht oder das aktuelle Dialogfenster. Die Dialoge geben den Fokus an den Auslöser zurück. Bei schmalen Ansichten verteilt sich die Kapitelnavigation auf mehrere Zeilen.
- Die Zertifikatsansicht zeigt Informatiker EFZ, Berufsmaturität und IREB CPRE. Mit Plus und Minus lässt sich der Scan zwischen 100 und 300 Prozent vergrössern. Ein Klick auf die Prozentzahl setzt den Zoom zurück. Die PDF-Kopien stehen zusätzlich zum Download bereit.
- E-Mail-Adresse und Chatantworten lassen sich über die Zwischenablage kopieren. Blockiert der Browser den Zugriff, bleibt der Text zum manuellen Kopieren sichtbar.
- Die Seite merkt sich Sprache und Design lokal. Die erste Ansicht ist deutsch und dunkel. Im hellen Design trennen weisse Karten, ein hellblauer Hintergrund und dunkelblaue Texte die Inhaltsbereiche. Wer im Betriebssystem reduzierte Bewegung aktiviert, überspringt unter anderem die Namensanimation.

## Architektur

| Pfad | Verantwortung |
| --- | --- |
| `src/App.vue`, `src/components/` | Vue 3 mit Composition API, Navigation, Projektkarten, Dialoge, Zertifikate und Chat |
| `src/data/` | Kapitel, Werkzeuge, Referenzen auf Bilder und Nachweise sowie Zuordnung von Projektlinks |
| `src/composables/` | Lesefortschritt, Sprache, Chatverlauf, Dialogzustand und Kapitelnavigation |
| `assets/css/` | Gemeinsame Gestaltung, beide Farbschemata, CSS Grid, Subgrid, Flexbox und Media Queries |
| `public/locales/` | Englische, französische und italienische Wörterbücher |
| `worker/efe-ai/` | Cloudflare Worker mit Workers AI, Eingabeprüfung und Anfragelimit |
| `tests/`, `scripts/` | Node-Tests, Browserprüfungen, Barrierefreiheit, Linkprüfung und Lighthouse |

Vite erzeugt die statischen Dateien in `dist/`. Die Übersetzungen werden erst beim Sprachwechsel über die Fetch-API geladen. Eine Map hält bereits geladene Wörterbücher im Speicher. Die Anwendung validiert die Antwort und bricht die Anfrage nach acht Sekunden ab. Bei Fehlern bleiben Sprache und Inhalt erhalten.

Die Scrollposition wird höchstens einmal pro Animationsframe ausgewertet. Ein ResizeObserver berücksichtigt Änderungen der Seitenhöhe, etwa nach einem Filterwechsel. Vue bindet die aktiven Zustände an Navigation und Filter.

## Efe AI

Häufige Fragen zu den Projekten beantwortet die Website aus den übersetzten Projektdaten und kennzeichnet die Herkunft. Der Projektüberblick enthält alle sechs Arbeiten. Fragen zur 3CX-Migration und zu Google Workspace greifen direkt auf die jeweiligen Projektkapitel zu. Andere Anfragen gehen an den Cloudflare Worker. Die Zuordnung arbeitet mit Suchbegriffen und kann mehrdeutige Fragen falsch einordnen.

```mermaid
flowchart TD
  A["Frage bis 500 Zeichen"] --> B{"Passende Projektinformation?"}
  B -->|Ja| C["Lokale Dokumentation"]
  B -->|Nein| D["Cloudflare Worker"]
  D --> E["Validierung und Anfragelimit"]
  E --> F["Workers AI"]
  C --> G["Antwort und Projektlinks"]
  F --> G
```

- Das Eingabefeld akzeptiert bis zu 500 Zeichen. Für die externe Anfrage werden bis zu drei vorherige Frage-Antwort-Paare mit maximal 500 Zeichen pro Nachricht und einem Gesamtbudget von 8.000 UTF-8-Bytes verwendet. Die angezeigte Antwort bleibt vollständig.
- Bei HTTP 400 oder 413 mit Verlauf sendet der Client die aktuelle Frage einmal ohne Verlauf. Für HTTP 429 und Zeitüberschreitungen gibt es eigene Hinweise. Ein AbortController beendet die Anfrage nach 25 Sekunden oder bei einem manuellen Stopp.
- «Verlauf löschen» entfernt die Nachrichten der aktuellen Sitzung aus dem Browser und stoppt eine laufende Anfrage. Bereits an Cloudflare übermittelte Daten werden dadurch nicht zurückgerufen. Auch vorherige lokale Antworten können bei Folgefragen Teil des übertragenen Verlaufs sein. Keine vertraulichen oder persönlichen Angaben eingeben.
- Chatantworten unterstützen Fettschrift und Inline-Code. Vue rendert Text und fest definierte Elemente. Projektlinks stammen aus einer lokalen Liste. Modellantworten können kein HTML einfügen.
- Die Beispielanfragen wechseln je nach letzter Antwort. Eine Antwort lässt sich kopieren. Die Projektverweise öffnen die zugehörige Dokumentation.

Der Produktionsendpunkt steht in `.env.production`. Für eine eigene Entwicklungskonfiguration kann `VITE_EFE_AI_API_URL` in `.env.local` gesetzt werden. Der erlaubte Ursprung im Worker muss zur jeweiligen Website passen. In Vite-Variablen gehören keine geheimen Schlüssel. Der Worker wird getrennt von GitHub Pages bereitgestellt. [Einrichtung und Betrieb](worker/efe-ai/README.md).

## Prüfungen und Veröffentlichung

| Befehl | Zweck |
| --- | --- |
| `npm run lint` | ESLint für Vue, JavaScript, Worker, Tests und Hilfsskripte |
| `npm run format` | Quelltexte mit Prettier formatieren. Der Befehl schreibt Dateien. |
| `npm test` | Node-Tests für Chat, Worker, Grenzwerte und Übersetzungen |
| `npm run build` | Produktionspaket mit Vite erstellen |
| `npm run preview` | Den letzten Build lokal anzeigen |
| `npm run test:e2e` | Den gebauten Stand mit Playwright testen |
| `npm run check` | Lint, Node-Tests, Build und Browserprüfungen der Reihe nach |
| `npm run links` | Externe HTTPS-Ziele aus dem gebauten Portfolio in Chromium öffnen |
| `npm run audit:page` | Lokalen Build mit Lighthouse und installiertem Chrome oder Chromium messen |

[GitHub Actions](.github/workflows/deploy.yml) prüft jeden Push auf `main` sowie manuell ausgelöste Durchläufe. Nur ein bestandener Build wird als Pages-Artefakt veröffentlicht. Der externe Linktest läuft separat, damit ein vorübergehender Ausfall einer fremden Website die Veröffentlichung nicht verhindert. Er prüft HTTP-Antwort und Seiteninhalt auf grundlegende Erreichbarkeit, keine Logins oder Geschäftsprozesse. Der Workflow ändert den Quellcode nicht.

Die genaue Testabdeckung, Messwerte und Grenzen stehen im [Prüfprotokoll](docs/qualitaet.md).
