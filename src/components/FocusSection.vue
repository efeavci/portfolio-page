<script setup>
import { t } from "../composables/useLocale.js";
const areas = [
  {
    title: "Webentwicklung & Datenanalyse",
    description: "Ich entwickle Webanwendungen und Dashboards, verarbeite strukturierte Daten und visualisiere Ergebnisse für den Arbeitsalltag.",
    tags: ["Python", "Django", "Chart.js", "XML / NewsML"],
  },
  {
    title: "IT-Betrieb & Support",
    description: "Ich betreue Arbeitsplätze und IT-Infrastruktur, analysiere Störungen und leiste First- und Second-Level-Support.",
    tags: ["IT-Infrastruktur", "Incident Management", "Support"],
  },
  {
    title: "Workplace, Identity & Cloud",
    description: "Ich administriere Benutzerkonten, Berechtigungen und Client-Systeme und arbeite mit Cloud- und Virtualisierungstechnologien.",
    tags: ["Microsoft 365", "Entra ID", "Intune", "Azure"],
  },
  {
    title: "IT-Projekte & Automatisierung",
    description: "Ich begleite Rollouts, Migrationen und Modernisierungen, automatisiere wiederkehrende Aufgaben und dokumentiere technische Lösungen.",
    tags: ["PowerShell", "Bash", "Python", "IT-Projekte"],
  },
];
</script>

<template>
  <section class="focus" id="focus">
    <div class="focus-inner">
      <header class="section-heading">
        <p class="eyebrow">{{ t("WAS ICH MACHE") }}</p>
        <h2>{{ t("Von der Idee bis zur Umsetzung.") }}</h2>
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
