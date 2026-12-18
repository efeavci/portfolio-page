export const kiTools = ["Whisper", "Ollama", "ElevenLabs", "3CX", "Claude Code"];
export const kiChapters = [
  {
    short: "Ausgangslage",
    title: "Ausgangslage",
    lead: "Im First-Level-Support und im IT-Pikett wiederholen sich viele Anfragen. Gleichzeitig muss bei jedem Anruf schnell klar sein, ob es sich um ein einfaches Anliegen oder um eine echte Störung handelt. Ziel war, Mitarbeitende schneller zu einer Antwort zu führen und das IT-Team zu entlasten.",
    points: [
      "Wiederkehrende Fragen und Routineaufgaben binden Zeit im Support",
      "Im Pikett zählt, echte Störungen schnell von einfachen Anliegen zu unterscheiden",
      "Interne Informationen sind auf viele Quellen verteilt",
      "Konzept, Umsetzung und Betrieb eigenständig neben dem Tagesgeschäft",
    ],
  },
  {
    short: "Sprachassistent",
    title: "KI-Sprachassistent in der 3CX",
    lead: "Ein KI-Sprachassistent nimmt Anrufe direkt in der 3CX-Telefonanlage entgegen. Er versteht die gesprochene Anfrage, löst einfache Anliegen selbst und gibt fundierte Antworten.",
    points: [
      "Ablauf: Anruf → Spracherkennung mit Whisper → Antwort durch ein lokales Sprachmodell (Ollama) → Sprachausgabe mit ElevenLabs",
      "Integration in die bestehende 3CX-Telefonanlage, die ich selbst administriere",
      "Einfache Anfragen beantwortet der Assistent direkt",
      "Bei echten Störungen stellt er Rückfragen, damit das IT-Team gezielt übernehmen kann",
      "Einführung schrittweise: zuerst als Prototyp an einer internen Testdurchwahl",
    ],
  },
  {
    short: "Intranet",
    title: "KI-Assistent im Intranet",
    lead: "Im Intranet steht den Mitarbeitenden ein KI-Assistent zur Verfügung. Statt sich durch viele Seiten und Anleitungen zu klicken, stellen sie eine Frage und erhalten eine verständliche Antwort.",
    points: [
      "Fragen in natürlicher Sprache statt Suche über viele Seiten",
      "Wissensbasis aus internen Informationen und Support-Wissen",
      "Mitarbeitende finden Informationen schneller und lösen einfache Anliegen selbst",
    ],
  },
  {
    short: "Automatisierung",
    title: "Ticket- und Prozessautomatisierung",
    lead: "Neben den Assistenten automatisiere ich wiederkehrende Abläufe im IT-Betrieb. Dadurch bleibt mehr Zeit für Fälle, die wirklich Fachwissen brauchen.",
    points: [
      "Automatisierte Verarbeitung einfacher First-Level-Tickets",
      "On- und Offboarding wird auf Basis von HR-Meldungen angestossen",
      "Standardisierte Schritte statt manueller Routinearbeit",
      "Weniger Wartezeit für Mitarbeitende und weniger vergessene Schritte",
    ],
  },
  {
    short: "Weiterentwicklung",
    title: "Betrieb & Weiterentwicklung",
    lead: "Ein KI-System ist nie fertig. Ich entwickle die Lösungen laufend weiter und prüfe die Antwortqualität an echten Fällen aus dem Support.",
    points: [
      "Wissensbasis erweitern und aktuell halten",
      "System-Prompts und Modellkonfiguration optimieren",
      "Antwortqualität an realen Fällen evaluieren",
      "KI-gestützte Entwicklung mit Claude Code – den generierten Code prüfe und teste ich selbst, bevor er eingesetzt wird",
    ],
  },
];
