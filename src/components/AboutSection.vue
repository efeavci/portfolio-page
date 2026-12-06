<script setup>
import { t } from "../composables/useLocale.js";
import profileImage from "../../assets/images/profile.webp";
</script>

<template>
  <section class="section about" id="about">
    <div class="about-card">
      <div class="about-photo">
        <img
          :src="profileImage"
          alt="Efe Avci"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="about-copy">
        <p class="eyebrow">{{ t("ÜBER MICH") }}</p>
        <h2>{{ t("IT-Betrieb trifft Softwareentwicklung.") }}</h2>
        <p>
          {{ t("Ich bin Informatiker EFZ und studiere seit September 2024 Digital Business & Artificial Intelligence an der Berner Fachhochschule. Mich interessiert, wie sich technische Lösungen mit den Anforderungen von Unternehmen verbinden lassen.") }}
        </p>
        <p>
          {{ t("Seit Oktober 2024 arbeite ich bei Keystone-SDA ATS AG in Bern als IT-Administrator, Supporter und Web-Entwickler. Ich betreue IT-Systeme, bin für den First-Level-Support von über 200 Mitarbeitenden zuständig und entwickle interne Anwendungen zur Datenanalyse.") }}
        </p>
        <div class="about-chips">
          <span>{{ t("Informatiker EFZ") }}</span><span>{{ t("BSc Digital Business & AI (laufend)") }}</span
          ><span>IREB CPRE Foundation Level</span>
          <span>DE · EN · FR · IT</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (min-width: 901px) {
  .about-card {
    grid-template-columns: 320px 1fr;
    min-height: 440px;
  }

  .about-photo {
    width: 280px;
    height: 380px;
    min-height: 0;
    margin: 30px 0 30px 30px;
    align-self: center;
    border-radius: 20px;
  }
}

@media (max-width: 900px) {
  .about-photo {
    width: min(calc(100% - 64px), 340px);
    height: 400px;
    min-height: 0;
    margin: 32px auto 0;
    border-radius: 20px;
  }
}

@media (max-width: 480px) {
  .about-photo {
    width: min(calc(100% - 40px), 300px);
    height: 350px;
    margin-top: 20px;
  }
}
</style>
