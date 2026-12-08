<script setup>
import { t } from "../composables/useLocale.js";
const areas = [
  {
    title: "Webentwicklung & Datenanalyse",
    description: "Webanwendungen mit Django und Python, Datenimporte aus XML/NewsML und interaktive Auswertungen mit Chart.js.",
    tags: ["Python", "Django", "Chart.js", "XML / NewsML"],
  },
  {
    title: "IT-Betrieb & Support",
    description: "First- und Second-Level-Support, Betreuung von Arbeitsplätzen und IT-Infrastruktur sowie Analyse von Störungen.",
    tags: ["IT-Infrastruktur", "Incident Management", "Support"],
  },
  {
    title: "Workplace, Identity & Cloud",
    description: "Verwaltung von Benutzerkonten, Zugriffsrechten und Endgeräten mit Microsoft 365, Entra ID und Intune.",
    tags: ["Microsoft 365", "Entra ID", "Intune", "Azure"],
  },
  {
    title: "IT-Projekte & Automatisierung",
    description: "Rollouts und Migrationen begleiten, wiederkehrende Aufgaben mit PowerShell, Bash oder Python automatisieren.",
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
