export const sbcTools = ["Raspberry Pi", "3CX SBC", "Linux", "SIP / VoIP", "Netzwerk"];
export const sbcChapters = [
  {
    short: "Ausgangslage",
    title: "Ausgangslage",
    lead: "Die 3CX-Telefonanlage von Keystone-SDA wurde vom eigenen Rechenzentrum in die Cloud migriert, und ich habe bei dieser Migration mitgeholfen. Danach mussten die IP-Telefone an den Standorten zuverlässig und sicher mit der Anlage in der Cloud verbunden werden – ohne für jedes Telefon eigene Portfreigaben einzurichten.",
    points: [
      "Mithilfe bei der Migration der 3CX vom Rechenzentrum in die Cloud",
      "Mehrere Standorte, eine Telefonanlage in der Cloud",
      "IP-Telefone hinter der Firewall des jeweiligen Standorts",
      "Ohne SBC drohen typische VoIP-Probleme wie fehlende Registrierung oder einseitiger Ton",
    ],
  },
  {
    short: "Lösung",
    title: "Lösung: 3CX SBC auf Raspberry Pi",
    lead: "An jedem Standort läuft ein 3CX Session Border Controller (SBC) auf einem Raspberry Pi. Er bündelt die Verbindungen der Telefone vor Ort und leitet sie über einen einzigen Tunnel zur 3CX in der Cloud weiter.",
    points: [
      "Raspberry Pi als kompakte, stromsparende und günstige Hardware",
      "Ein Tunnel pro Standort statt Freigaben für jedes einzelne Telefon",
      "Die Telefone verbinden sich lokal mit dem SBC",
      "Zentrale Verwaltung weiterhin in der 3CX",
    ],
  },
  {
    short: "Umsetzung",
    title: "Einrichtung & Konfiguration",
    lead: "Ich habe die SBCs selbst aufgesetzt, konfiguriert und vor Ort in Betrieb genommen.",
    points: [
      "Raspberry Pi mit Linux (Raspberry Pi OS) vorbereiten und aktualisieren",
      "3CX SBC installieren und mit der 3CX in der Cloud verbinden",
      "Netzwerkanbindung im lokalen Netz des Standorts einrichten",
      "Telefone dem SBC zuordnen, Inbetriebnahme vor Ort und Funktionstests mit echten Anrufen",
    ],
  },
  {
    short: "Betrieb",
    title: "Betrieb & Fehlersuche",
    lead: "Nach der Einrichtung gehören Überwachung, Updates und Fehlersuche zum Betrieb.",
    points: [
      "Status der SBCs in der 3CX-Verwaltung überwachen",
      "System und SBC aktuell halten",
      "Fehlersuche bei Registrierungs- oder Audioproblemen",
      "Konfiguration und Vorgehen dokumentieren, damit weitere Standorte gleich eingerichtet werden können",
    ],
  },
  {
    short: "Ergebnis",
    title: "Ergebnis & Learnings",
    lead: "Die IP-Telefone der Standorte sind über die SBCs an die 3CX in der Cloud angebunden. Das Setup ist einheitlich und lässt sich für weitere Standorte wiederholen.",
    points: [
      "Praktische Erfahrung mit SIP, VoIP und NAT",
      "Linux-Administration auf kleiner Hardware",
      "Saubere Dokumentation spart bei jedem weiteren Standort Zeit",
      "Gründliche Tests vor Ort sind bei Telefonie unverzichtbar",
    ],
  },
];
