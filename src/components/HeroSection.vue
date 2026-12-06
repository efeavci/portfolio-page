<script setup>
import { t } from "../composables/useLocale.js";
</script>

<template>
  <section class="hero" id="top">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">{{ t("INFORMATIKER EFZ · DIGITAL BUSINESS & AI") }}</p>
        <p class="hero-name">{{ t("Hallo, ich bin Efe Avci.") }}</p>
        <h1>{{ t("Softwareentwicklung") }}<br /><span>{{ t("& Systemtechnik.") }}</span></h1>
        <p class="hero-text">
          {{ t("Ich arbeite als IT-Administrator, Supporter und Web-Entwickler. Ich verbinde IT-Betrieb, Automatisierung und datenbasierte Webanwendungen mit meinem Studium in Digital Business & Artificial Intelligence.") }}
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#work">{{ t("Projekte ansehen") }}</a
          ><a class="button secondary" href="#about">{{ t("Über mich") }}</a>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="visual-glow"></div>
        <div class="code-window window-a">
          <span class="window-label">analytics.py</span>
          <div class="code-lines"><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="code-window window-b">
          <span class="window-label">portfolio</span><strong>EA.</strong>
        </div>
        <div class="code-window window-c">
          <span class="window-label">{{ t("system") }}</span><b>{{ t("online") }}</b>
        </div>
      </div>
    </div>
  </section>
</template>
