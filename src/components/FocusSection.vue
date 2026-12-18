<script setup>
import { t } from "../composables/useLocale.js";
const areas = [
  {
    title: "IT-Betrieb & Support",
    description: "First- und Second-Level-Support für über 200 Mitarbeitende, punktuell Third-Level-Support, Betreuung der IT-Infrastruktur und des gesamten Arbeitsplatz-Lebenszyklus.",
    tags: ["IT-Infrastruktur", "Incident Management", "Support"],
  },
  {
    title: "Workplace, Identity & Cloud",
    description: "Administration von Active Directory und Entra ID, Betrieb von Microsoft 365 und Google Workspace sowie Client Engineering mit Intune und MECM (SCCM).",
    tags: ["Microsoft 365", "Entra ID", "Intune", "Azure"],
  },
  {
    title: "Netzwerk & Systemtechnik",
    description: "Betreuung von Switches, WLAN, DNS, DHCP und VPN, standortübergreifende Netzwerkanbindung sowie VoIP-Telefonie. Erfahrung mit Servern, virtuellen Systemen und Cloud-Plattformen.",
    tags: ["DNS / DHCP", "VPN", "3CX", "Wireshark"],
  },
  {
    title: "Webentwicklung & Datenanalyse",
    description: "Webanwendungen mit Django und Python, Datenimporte aus XML/NewsML und interaktive Auswertungen mit Chart.js.",
    tags: ["Python", "Django", "Chart.js", "XML / NewsML"],
  },
  {
    title: "KI & intelligente Automatisierung",
    description: "Entwicklung von KI-Assistenten für den IT-Support und das Intranet, darunter ein Sprachassistent mit Telefonie-Integration. Automatisierung von Routineaufgaben mit lokalen Sprachmodellen.",
    tags: ["Ollama", "Whisper", "ElevenLabs", "3CX"],
  },
  {
    title: "IT-Projekte & Automatisierung",
    description: "Mitwirkung an IT-Rollouts und Migrationen, Übernahme von Teilprojektleitungen sowie Automatisierung wiederkehrender Aufgaben mit PowerShell, Bash und Python.",
    tags: ["PowerShell", "Bash", "Python", "IT-Projekte"],
  },
];
</script>

<template>
  <section class="focus" id="focus">
    <div class="focus-inner">
      <header class="section-heading">
        <p class="eyebrow">{{ t("WAS ICH MACHE") }}</p>
        <h2>{{ t("Meine Tätigkeitsbereiche") }}</h2>
      </header>
      <div class="focus-grid">
        <article v-for="(area, index) in areas" :key="area.title">
          <span class="focus-no">{{ String(index + 1).padStart(2, "0") }}</span>
          <div>
            <h3>{{ t(area.title) }}</h3>
            <p>{{ t(area.description) }}</p>
            <div class="focus-tags">
              <span v-for="tag in area.tags" :key="tag">{{ t(tag) }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
