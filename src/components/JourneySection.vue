<script setup>
import { t } from "../composables/useLocale.js";
import CredentialLink from "./CredentialLink.vue";
const journey = [
  {
    period: "10/2024 — HEUTE",
    organization: "KEYSTONE-SDA ATS AG · BERN",
    title: "IT-Administrator / Supporter & Web-Entwickler",
    description: "IT-Support für über 200 Mitarbeitende in der Schweiz, Administration von Infrastrukturen, Client Engineering, Netzwerk und Cloud. Mitarbeit an IT-Projekten sowie Entwicklung interner Web- und KI-Anwendungen.",
  },
  {
    period: "SEIT DER LEHRE",
    organization: "NEBENBERUFLICHE KUNDENPROJEKTE",
    title: "Selbstständiger IT-Dienstleister / Freelancer",
    description: "Konzeption und Umsetzung kundenspezifischer Webanwendungen, Websites und Softwarelösungen. Anforderungserhebung, technische Planung und Koordination kleiner IT-Projekte.",
  },
  {
    period: "09/2024 — HEUTE",
    organization: "BERNER FACHHOCHSCHULE",
    title: "BSc Digital Business & Artificial Intelligence",
    description: "Laufendes Bachelorstudium in Wirtschaftsinformatik mit Fokus auf Software Engineering, Geschäftsprozesse und künstliche Intelligenz.",
  },
  {
    period: "01/2026",
    organization: "IREB · ZERTIFIKAT",
    title: "CPRE Foundation Level",
    credential: "cpre",
    description: "Certified Professional for Requirements Engineering.",
  },
  {
    period: "08/2023 — 07/2024",
    organization: "GIBB · BERN",
    title: "Technische Berufsmaturität",
    credential: "bm",
  },
  {
    period: "08/2020 — 07/2024",
    organization: "TECHNISCHE FACHSCHULE BERN",
    title: "Informatiker EFZ",
    credential: "efz",
    description: "Praktische Ausbildung in IT-Betrieb, Netzwerk, Entwicklung und ICT-Security sowie Leitung von Lernendengruppen.",
  },
];
</script>

<template>
  <section class="section journey" id="journey">
    <header class="section-heading">
      <p class="eyebrow">{{ t("WERDEGANG") }}</p>
      <h2>{{ t("Ausbildung & Erfahrung.") }}</h2>
    </header>
    <div class="timeline">
      <article v-for="entry in journey" :key="entry.title">
        <time>{{ t(entry.period) }}</time>
        <div>
          <p class="meta">{{ t(entry.organization) }}</p>
          <h3>{{ t(entry.title) }}</h3>
          <p v-if="entry.description">{{ t(entry.description) }}</p>
          <CredentialLink
            v-if="entry.credential"
            :credential="entry.credential"
            :label="entry.title"
            text="Zertifikat ansehen"
            variant="button"
          />
        </div>
      </article>
    </div>
    <div class="journey-languages">
      <p class="eyebrow">{{ t("SPRACHKENNTNISSE") }}</p>
      <div class="about-chips">
        <span>{{ t("Deutsch · Muttersprache") }}</span>
        <span>{{ t("Englisch · Fliessend") }}</span>
        <span>{{ t("Französisch · Gute Kenntnisse") }}</span>
        <span>{{ t("Italienisch · Grundkenntnisse") }}</span>
        <span>{{ t("Türkisch · Sehr gute Kenntnisse") }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.journey-languages { margin-top: 36px; }
</style>
