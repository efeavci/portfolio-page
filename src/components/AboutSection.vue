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
        <h2>{{ t("Mein Hintergrund") }}</h2>
        <p>
          {{ t("Nach meiner Ausbildung zum Informatiker EFZ und der technischen Berufsmaturität habe ich im September 2024 mein Studium an der Berner Fachhochschule begonnen.") }}
        </p>
        <p>
          {{ t("Seit Oktober 2024 arbeite ich bei Keystone-SDA in Bern. Mein Alltag reicht vom IT-Support für über 200 Mitarbeitende bis zur Entwicklung von Dashboards und Automatisierungen.") }}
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
.about-photo {
  aspect-ratio: 3 / 4;
  min-height: 0;
  height: auto;
  border-radius: 20px;
  overflow: hidden;
  background: var(--surface);
}

.about-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  /* Hide the thin white edge baked into the original photo. */
  transform: scale(1.065);
}

@media (min-width: 901px) {
  .about-card {
    grid-template-columns: 320px 1fr;
    min-height: 440px;
  }

  .about-photo {
    width: 280px;
    margin: 30px 0 30px 30px;
    align-self: center;
  }
}

@media (max-width: 900px) {
  .about-card {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
    padding: clamp(20px, 4vw, 36px);
    gap: 28px;
  }

  .about-photo {
    width: min(100%, 280px);
    margin: 0 auto;
  }

  .about-copy {
    padding: 0;
  }
}

@media (max-width: 480px) {
  .about-card {
    gap: 24px;
  }

  .about-photo {
    width: min(100%, 240px);
  }
}
</style>
