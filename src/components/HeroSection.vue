<script setup>
import { t } from "../composables/useLocale.js";
</script>

<template>
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">{{ t("PORTFOLIO · BERN, SCHWEIZ") }}</p>
        <h1 id="hero-title">Efe Avci<span>.</span></h1>
        <p class="hero-role">{{ t("IT-Administration & Webentwicklung") }}</p>
        <p class="hero-text">
          {{ t("Bei Keystone-SDA betreue ich IT-Systeme und entwickle interne Webanwendungen. Neben dem Beruf studiere ich Digital Business & Artificial Intelligence an der BFH.") }}
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#work">{{ t("Projekte ansehen") }} <span aria-hidden="true">↘</span></a>
          <a class="button secondary" href="#about">{{ t("Über mich") }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 64px var(--gutter) 0;
  background: radial-gradient(ellipse at 50% 0%, var(--glow), transparent 72%), var(--bg);
}
.hero-inner {
  width: min(100%, var(--max));
  margin-inline: auto;
  padding-block: clamp(96px, 11vw, 146px);
  text-align: center;
}
.hero-copy {
  max-width: 850px;
  min-width: 0;
  margin-inline: auto;
}
.hero-copy h1 {
  margin-top: 20px;
  font-size: clamp(64px, 10vw, 136px);
  font-weight: 800;
  line-height: .98;
  letter-spacing: -.075em;
  color: var(--text);
  overflow-wrap: anywhere;
}
.hero-copy h1 span { color: var(--blue); }
.hero-role {
  margin-top: 24px;
  font-size: clamp(22px, 3.1vw, 38px);
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -.035em;
  color: var(--text);
  overflow-wrap: anywhere;
  hyphens: auto;
  text-wrap: balance;
}
.hero-text {
  max-width: 640px;
  margin: 20px auto 0;
  font-size: clamp(16px, 1.65vw, 18px);
  color: var(--soft);
  overflow-wrap: anywhere;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 30px;
}
.hero-actions a { gap: 8px; max-width: 100%; text-align: center; }
@media (max-width: 1120px) {
  .hero { padding-top: 58px; }
}
@media (max-width: 600px) {
  .hero-inner { padding-block: 80px 64px; }
  .hero-copy h1 { font-size: clamp(55px, 13vw, 80px); }
  .hero-role { margin-top: 18px; }
  .hero-text { margin-top: 16px; }
  .hero-actions { margin-top: 24px; }
}
</style>
