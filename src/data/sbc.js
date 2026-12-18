export const sbcTools = ["Raspberry Pi", "3CX SBC", "Linux", "SIP / VoIP", "Netzwerk"];
export const sbcChapters = [
  {
    short: "Ausgangslage",
    title: "Ausgangslage",
    lead: "Keystone-SDA telefoniert über eine zentrale 3CX-Telefonanlage. Die IP-Telefone an den Standorten müssen zuverlässig und sicher mit dieser Anlage verbunden sein – ohne für jedes Telefon eigene Portfreigaben einzurichten.",
    points: [
      "Mehrere Standorte, eine zentrale Telefonanlage",
      "IP-Telefone hinter der Firewall des jeweiligen Standorts",
      "Ohne SBC drohen typische VoIP-Probleme wie fehlende Registrierung oder einseitiger Ton",
    ],
  },
  {
    short: "Lösung",
    title: "Lösung: 3CX SBC auf Raspberry Pi",
    lead: "An jedem Standort läuft ein 3CX Session Border Controller (SBC) auf einem Raspberry Pi. Er bündelt die Verbindungen der Telefone vor Ort und leitet sie über einen einzigen Tunnel zur zentralen 3CX weiter.",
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
      "3CX SBC installieren und mit der Telefonanlage verbinden",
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
    lead: "Die IP-Telefone der Standorte sind über die SBCs an die zentrale 3CX angebunden. Das Setup ist einheitlich und lässt sich für weitere Standorte wiederholen.",
    points: [
      "Praktische Erfahrung mit SIP, VoIP und NAT",
      "Linux-Administration auf kleiner Hardware",
      "Saubere Dokumentation spart bei jedem weiteren Standort Zeit",
      "Gründliche Tests vor Ort sind bei Telefonie unverzichtbar",
    ],
  },
];
