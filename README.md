# Portfolio – Efe Avci

Persönliche Portfolio-Seite, gebaut mit Vue 3 und Vite.

**Live:** https://efeavci.github.io/portfolio-page/

## Entwicklung

```bash
npm ci
npm run dev      # Entwicklungsserver
npm run build    # Produktions-Build nach dist/
npm run preview  # gebauten Stand ansehen
```

## Aufbau

- `src/components/` – eine Komponente pro Abschnitt
- `assets/css/main.css` – Styles
- `.github/workflows/deploy.yml` – automatisches Deployment auf GitHub Pages bei jedem Push auf `main`

## Sprache und Design

- Deutsch ist die Quellsprache. Englisch, Französisch und Italienisch werden
  bei Bedarf über die Fetch-API aus `public/locales/{en,fr,it}.json` geladen.
- `LanguagePicker.vue` und `LanguageFlag.vue` bilden die responsive,
  tastaturbedienbare Sprachauswahl mit lokal eingebetteten SVG-Flaggen.
- `src/composables/useLocale.js` verwaltet Übersetzungen, Cache, Fehlerbehandlung
  und die gespeicherte Sprachwahl. Die Vue-Komponenten verwenden `t()` für Texte
  und barrierefreie Beschriftungen.
- Diese statische Übersetzung benötigt keinen externen Übersetzungsdienst oder
  API-Schlüssel. Bei Ladefehlern bleibt die bisherige Sprache erhalten.
- Beim ersten Besuch ist das dunkle Design aktiv. Die Seite speichert die Auswahl lokal.

## Automatisierte Tests

Mit Node.js 22 oder neuer im Projektverzeichnis ausführen.

```bash
npm ci
npx playwright install chromium
npm run check
```

- `npm test` prüft Chatverläufe, API-Validierung, Fehlerfälle und Übersetzungen mit dem Node-Test-Runner.
- `npm run build` erzeugt das Produktionspaket.
- `npm run test:e2e` startet die Vorschau des gebauten Pakets und prüft mit Chromium Navigation, Layout, Dialoge, Zertifikate und Chat. Die Chat-API wird simuliert.
- `npm run check` führt alle drei Schritte nacheinander aus.

## Technische Umsetzung

**Architektur**
- Vue 3 (Composition API) mit Vite; eine Single-File-Component pro Abschnitt
- Wiederverwendbare Logik in Composables: `useLocale` (Übersetzungen), `useProjectDialog` (Öffnen/Schliessen, Fokus-Rückgabe, Deep Links), `useChapterNav` (Kapitelnavigation beim Scrollen)
- Projektinhalte getrennt vom Markup in `src/data/`; `CaseStudyDialog.vue` stellt textbasierte Projektdokumentationen aus diesen Daten dar

**Mehrsprachigkeit (DE/EN/FR/IT)**
- Übersetzungen werden bei Bedarf per Fetch-API aus `public/locales/*.json` geladen
- In-Memory-Cache (`Map`), Timeout per `AbortSignal`, Validierung der JSON-Antwort, Fehlermeldung ohne Sprachverlust
- Gewählte Sprache wird in `localStorage` gespeichert, `<html lang>` wird angepasst

**Efe AI (KI-Chat)**
- Eigenes Backend als Cloudflare Worker (`worker/efe-ai`) mit Workers AI – kein API-Schlüssel im Browser
- Origin-Prüfung (CORS), Validierung von Rollen, Anzahl und Länge der Nachrichten, Begrenzung der Request-Grösse
- Globales Rate-Limit über eine Cloudflare-Rate-Limiting-Bindung
- Begrenzter Gesprächsverlauf, Timeout und Fehlerbehandlung ohne interne Details für Besucher
- Häufige Projektfragen beantwortet die Seite direkt aus der Projektdokumentation. Für andere Fragen übermittelt sie bis zu drei vorangehende Frage-Antwort-Paare mit jeweils höchstens 500 Zeichen pro Nachricht.
- Hinweis im Chat, dass Nachrichten an Cloudflare Workers AI übermittelt werden

**Barrierefreiheit & UX**
- Native `<dialog>`-Elemente mit Escape, Klick auf den Hintergrund und Fokus-Rückgabe
- Skip-Link, sichtbarer Tastaturfokus, tastaturbedienbare Sprachauswahl
- `prefers-reduced-motion` für alle Animationen; Light- und Dark-Mode

**Responsivität**
- CSS Grid (inkl. Subgrid für gleich hohe Projektkarten) und Flexbox
- `clamp()` für Typografie, Media Queries für Desktop, Tablet und Smartphone (auch Querformat), `dvh` und Safe-Area-Abstände

**Deployment**
- GitHub Actions prüft den Produktionsbuild bei jedem Push auf `main` vor der Veröffentlichung auf GitHub Pages.
- Cloudflare Workers wird separat bereitgestellt. Das Pages-Deployment aktualisiert den Worker nicht.

**Nachweise**
- Zertifikate als geschwärzte PDF-Kopien in `public/certificates/`
