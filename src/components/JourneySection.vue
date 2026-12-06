<script setup>
const journey = [
  {
    period: "10/2024 — HEUTE",
    organization: "KEYSTONE-SDA ATS AG · BERN",
    title: "IT-Administrator / Supporter & Web-Entwickler",
    description: "IT-Betrieb und Support für über 200 Mitarbeitende, Client Engineering, Infrastruktur, IT-Projekte und Automatisierung. Entwicklung interner Webanwendungen und Dashboards zur Datenanalyse.",
  },
  {
    period: "09/2024 — HEUTE",
    organization: "BERNER FACHHOCHSCHULE",
    title: "BSc Digital Business & Artificial Intelligence",
    description: "Bachelorstudium in Wirtschaftsinformatik mit Schwerpunkten in Software Engineering, Prozessmanagement, Digital Business und künstlicher Intelligenz.",
  },
  {
    period: "01/2026",
    organization: "IREB · ZERTIFIKAT",
    title: "CPRE Foundation Level",
    description: "Certified Professional for Requirements Engineering.",
  },
  {
    period: "08/2023 — 07/2024",
    organization: "GIBB · BERN",
    title: "Technische Berufsmaturität",
  },
  {
    period: "08/2020 — 07/2024",
    organization: "TECHNISCHE FACHSCHULE BERN",
    title: "Informatiker EFZ",
    description: "Praxis in den Fachgruppen Betrieb, Netzwerk, Entwicklung und ICT-Security sowie Leitung von Fachgruppen mit Lernenden.",
  },
];
</script>

<template>
  <section class="section journey" id="journey">
    <header class="section-heading">
      <p class="eyebrow">WERDEGANG</p>
      <h2>Ausbildung & Erfahrung.</h2>
    </header>
    <div class="timeline">
      <article v-for="entry in journey" :key="entry.title">
        <time>{{ entry.period }}</time>
        <div>
          <p class="meta">{{ entry.organization }}</p>
          <h3>{{ entry.title }}</h3>
          <p v-if="entry.description">{{ entry.description }}</p>
        </div>
      </article>
    </div>
    <div class="journey-languages">
      <p class="eyebrow">SPRACHKENNTNISSE</p>
      <div class="about-chips">
        <span>Deutsch · Muttersprache</span>
        <span>Englisch · Fliessend</span>
        <span>Französisch · Gute Kenntnisse</span>
        <span>Italienisch · Grundkenntnisse</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.journey-languages { margin-top: 36px; }
</style>
