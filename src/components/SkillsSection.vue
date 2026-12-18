<script setup>
import { t } from "../composables/useLocale.js";
const skills = [
  { title: "KI & Sprachmodelle", tools: "Ollama · lokale Sprachmodelle · Whisper · ElevenLabs · Prompt Engineering · KI-Assistenten" },
  { title: "Webentwicklung & Daten", tools: "Python · Django · JavaScript · HTML5 · CSS3 · Vue · Vite · jQuery · Chart.js · REST-APIs · XML / NewsML" },
  { title: "Netzwerk & Security", tools: "TCP/IP · DNS · DHCP · VPN · Firewall · Switches · Access Points · WLAN · VoIP / 3CX · Wireshark · Endpoint Protection" },
  { title: "Automatisierung & IT-Projekte", tools: "PowerShell · Bash · Python · Git · Confluence · Rollouts · Migrationen · Systemdokumentation" },
  { title: "Client-Management & Support", tools: "Windows 10/11 · macOS · Intune · MECM (SCCM) · Windows Autopilot · Paketierung · First- und Second-Level-Support" },
  { title: "Server & Identity", tools: "Windows Server · Active Directory · Entra ID · Group Policies · Identity & Access Management" },
  { title: "Cloud & Virtualisierung", tools: "Microsoft 365 · Exchange Online · Teams · SharePoint · Google Workspace · Azure · Hyper-V · VMware · Proxmox" },
  { title: "Requirements & Dokumentation", tools: "Requirements Engineering (CPRE) · User Stories · Confluence · Ticketsysteme · System- und Betriebsdokumentation · technische Anleitungen" },
];
</script>

<template>
  <section class="section skills" id="skills">
    <header class="section-heading">
      <p class="eyebrow">{{ t("SKILLS") }}</p>
      <h2>{{ t("Technologien & Werkzeuge.") }}</h2>
    </header>
    <div class="skill-grid">
      <article v-for="(skill, index) in skills" :key="skill.title">
        <span>{{ String(index + 1).padStart(2, "0") }}</span>
        <h3>{{ t(skill.title) }}</h3>
        <p>{{ t(skill.tools) }}</p>
      </article>
    </div>
  </section>
</template>
