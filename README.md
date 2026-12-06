# Portfolio – Efe Avci

Persönliche Portfolio-Seite, gebaut mit Vue 3 und Vite.

**Live:** https://efeavci.github.io/portfolio-page/

## Entwicklung

```bash
npm install
npm run dev      # Entwicklungsserver
npm run build    # Produktions-Build nach dist/
npm run preview  # gebauten Stand ansehen
```

## Aufbau

- `src/components/` – eine Komponente pro Abschnitt
- `assets/css/main.css` – Styles
- `.github/workflows/deploy.yml` – automatisches Deployment auf GitHub Pages bei jedem Push auf `main`

## Sprache und Design

- Deutsch ist die Quellsprache. Englisch wird bei Bedarf über die Fetch-API
  als JSON-Ressource aus `public/locales/en.json` geladen.
- `src/composables/useLocale.js` verwaltet Übersetzungen, Cache, Fehlerbehandlung
  und die gespeicherte Sprachwahl. Die Vue-Komponenten verwenden `t()` für Texte
  und barrierefreie Beschriftungen.
- Diese statische Übersetzung benötigt keinen externen Übersetzungsdienst oder
  API-Schlüssel. Bei Ladefehlern bleibt die bisherige Sprache erhalten.
- Die Website startet immer im Dark Mode. Der Light Mode lässt sich im Header
  für den aktuellen Seitenaufruf aktivieren.
