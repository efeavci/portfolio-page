// Inhalte der Monitoring-Projektansicht.
import cover from "../../assets/images/monitoring_ksda/title_picture.webp";
import loginShot from "../../assets/images/monitoring_ksda/login_page_monitoringksda.png";
import overviewShot from "../../assets/images/monitoring_ksda/overview1.png";
import productionShot from "../../assets/images/monitoring_ksda/article_production.png";
import classificationShot from "../../assets/images/monitoring_ksda/article_production2.png";
import languageShot from "../../assets/images/monitoring_ksda/channels_by_language.png";
import imageUsageShot from "../../assets/images/monitoring_ksda/image_usage.png";
import publisherShot from "../../assets/images/monitoring_ksda/publisher.png";
import topArticlesShot from "../../assets/images/monitoring_ksda/top50_00.png";
import timelineShot from "../../assets/images/monitoring_ksda/usage_timeline.png";
import alertsShot from "../../assets/images/monitoring_ksda/alerts.png";

export { cover as monitoringCover };

export const monitorTools = [
  "Django / Python",
  "HTML",
  "CSS",
  "JavaScript",
  "MySQL",
  "PostgreSQL",
  "Claude",
];

export const monitoringChapters = [
  {
    short: "Ausgangslage",
    title: "Worum geht es?",
    lead: "Keystone-SDA produziert täglich Nachrichtenartikel und Bilder für Zeitungen, Online-Newsportale und andere Medienunternehmen. Doch nicht jeder produzierte Artikel wird tatsächlich veröffentlicht. Die Monitoring-Plattform zeigt, welche Inhalte die Kunden nutzen, welche ungenutzt bleiben und wie sich die Nachfrage entwickelt.",
    points: [
      "Produktion und tatsächliche Nutzung von Nachrichten und Bildern vergleichen",
      "Redaktion, Vertrieb, Produktmanagement und Geschäftsleitung erhalten eine gemeinsame Datengrundlage.",
    ],
    images: [
      {
        src: cover,
        alt: "Titelbild des Keystone SDA Monitoring Dashboards",
        caption: "Keystone SDA Monitoring",
      },
    ],
  },
  {
    short: "Aufbau",
    title: "Lösung & Aufbau",
    lead: "Eine Django-Webanwendung mit relationalen Datenbanken führt Produktions- und Nutzungsdaten zentral zusammen. Mitarbeitende können Zeiträume, Sprachen, Dienste, Themenkanäle und Genres filtern, vergleichen und auswerten, statt für jede Analyse einzelne Datenbestände manuell aufzubereiten.",
    points: [
      "Backend mit Django / Python, Daten in MySQL und PostgreSQL",
      "Anmeldung mit Google-Konto oder Benutzername und Passwort, Zugriff nach Berechtigung",
      "Einheitliche Filterleiste für alle Bereiche",
    ],
    images: [
      {
        src: overviewShot,
        alt: "Artikelübersicht mit Filterleiste und Kennzahlen",
        caption: "Artikelübersicht mit Filtern und Kennzahlen",
      },
      {
        src: loginShot,
        alt: "Login-Seite des Monitoring Dashboards",
        caption: "Anmeldung mit Google oder Zugangsdaten",
      },
    ],
  },
  {
    short: "Inhalte",
    title: "Artikelproduktion & Inhalte",
    lead: "Wie viel wird produziert, zu welchen Themen und in welcher Sprache? Die tägliche Produktion ist nach Themen aufgeschlüsselt, sodass Schwankungen und Schwerpunkte auf einen Blick erkennbar sind.",
    points: [
      "Tagesproduktion als gestapeltes Balkendiagramm nach Thema",
      "Klassifizierung nach Sentiment, Genre, Story Type, User Needs und Inland/Ausland",
      "Themenverteilung im Vergleich der drei Sprachregionen",
      "Die Redaktion kann erkennen, welche Themen und Formate bei Medienkunden gefragt sind. Nutzungszahlen ergänzen die journalistische Beurteilung, ersetzen sie aber nicht.",
    ],
    images: [
      {
        src: productionShot,
        alt: "Gestapeltes Balkendiagramm der täglichen Artikelproduktion nach Thema",
        caption: "Artikel pro Tag, aufgeteilt nach Themen",
      },
      {
        src: classificationShot,
        alt: "Donut-Diagramme zur Klassifizierung der Artikel",
        caption:
          "Verteilung nach Sentiment, Sprache, Genre und weiteren Merkmalen",
      },
      {
        src: languageShot,
        alt: "Balkendiagramm der Themen nach Sprache",
        caption: "Themenverteilung im Sprachvergleich",
      },
    ],
  },
  {
    short: "Publisher",
    title: "Nutzung durch Medienkunden",
    lead: "Welche Zeitungen und Online-Portale verwenden welche Artikel und Bilder? Die Plattform vergleicht Publisher, zeigt beliebte und ungenutzte Inhalte und macht Veränderungen über die Zeit sichtbar.",
    stat: {
      value: "70 %",
      label: "Fiktives Monatsbeispiel: Von 1’000 produzierten Artikeln werden 700 mindestens einmal verwendet. 300 bleiben ungenutzt (30 %).",
    },
    points: [
      "Publisher-Übersicht mit Online-, Print- und Bildnutzungen",
      "Nutzungsverlauf ausgewählter Publisher im Vergleich zur Vorperiode",
      "Top 50 der meistgenutzten Artikel und Artikel ohne jede Nutzung",
    ],
    images: [
      {
        src: publisherShot,
        alt: "Tabelle der Publisher mit Online-, Print- und Bildnutzungen",
        caption: "Publisher und ihre Nutzungen",
      },
      {
        src: timelineShot,
        alt: "Balkendiagramm der täglichen Nutzung pro Publisher",
        caption: "Nutzungsverlauf ausgewählter Publisher",
      },
      {
        src: topArticlesShot,
        alt: "Tabellen der meistgenutzten und ungenutzten Artikel",
        caption: "Top 50 und ungenutzte Artikel",
      },
      {
        src: imageUsageShot,
        alt: "Auswertung der Bildnutzung nach Publisher und Thema",
        caption: "Bildnutzung nach Publisher und Thema",
      },
    ],
  },
  {
    short: "Alerts",
    title: "Frühwarnsystem (Alerts)",
    lead: "Auffällige Veränderungen sollen nicht erst Wochen später auffallen. Das System vergleicht die durchschnittliche wöchentliche Nutzung jedes Publishers über 13 Wochen und erstellt automatisch eine Warnmeldung, wenn sie stark abweicht.",
    stat: {
      value: "−86 %",
      label: "Fiktives Beispiel: Die wöchentliche Nutzung eines Kunden sinkt innerhalb von sechs Wochen von 500 auf 70 Artikel. Der Rückgang beträgt 86 %.",
    },
    points: [
      "Offene Meldungen werden geprüft und als erledigt markiert",
      "Filter nach Status (offen, erledigt, alle) und nach Regel",
      "Der Vertrieb kann prüfen, ob sich Kundenbedürfnisse verändert haben, technische Probleme bestehen oder ein Kündigungsrisiko vorliegt. Ein Alert ist ein Hinweis, kein Beweis für Kundenabwanderung.",
    ],
    images: [
      {
        src: alertsShot,
        alt: "Übersicht der Warnmeldungen mit Status und prozentualer Veränderung",
        caption: "Warnmeldungen mit Status und Veränderung",
      },
    ],
  },
  {
    short: "Geschäftsnutzen",
    title: "Ergebnis & geschäftlicher Mehrwert",
    lead: "Die Plattform verbindet IT, Datenanalyse und betriebswirtschaftliche Ziele. Sie schafft eine zentrale Grundlage für fundierte Entscheidungen. Die folgenden Vorteile beschreiben das Potenzial des Projekts; konkrete Einsparungen oder Umsatzsteigerungen sind ohne betriebswirtschaftliche Messung noch nicht bezifferbar.",
    points: [
      "Kostenoptimierung: Produktionsressourcen effizienter einsetzen und selten genutzte Inhalte gezielt untersuchen.",
      "Umsatzsicherung: Auffällige Nutzungsrückgänge früh erkennen und gefährdete Kundenbeziehungen gezielt untersuchen.",
      "Verkaufsmöglichkeiten: Bei hoher Nachfrage nach Sportnachrichten kann der Vertrieb beispielsweise ein erweitertes Sportangebot prüfen.",
      "Angebotsoptimierung: Themen, Sprachen und Formate besser auf die Bedürfnisse der Medienkunden ausrichten, unter Wahrung der journalistischen Relevanz.",
      "Zeitersparnis: Zentrale Filter, Auswertungen und Vergleiche reduzieren potenziell den manuellen Analyseaufwand und die Fehleranfälligkeit.",
      "Strategische Entscheidungen: Die Geschäftsleitung kann Nachfrage, Produktentwicklung und Ressourceneinsatz anhand von Daten beurteilen.",
      "Wettbewerbsfähigkeit und Kundenzufriedenheit: Veränderungen im Medienmarkt früher erkennen und gezielter auf Kundenbedürfnisse reagieren.",
    ],
    images: [],
  },
];
