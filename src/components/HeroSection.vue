<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { t } from "../composables/useLocale.js";

const name = "Efe Avci";
const displayedName = ref(name);
const decoding = ref(false);
const duration = 1400;
const frameInterval = 55;
let animationFrame = 0;

function scrambleCharacter(character) {
  const pool = /[il]/.test(character)
    ? "il1"
    : /[A-Z]/.test(character)
      ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
      : "abcdefghijklmnopqrstuvwxyz0123456789";
  return pool[Math.floor(Math.random() * pool.length)];
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let start;
  let lastFrame = -Infinity;
  const letters = [...name].filter((character) => character !== " ").length;
  decoding.value = true;

  function animate(now) {
    start ??= now;
    const progress = Math.min((now - start) / duration, 1);

    if (progress === 1) {
      displayedName.value = name;
      decoding.value = false;
      animationFrame = 0;
      return;
    }

    if (now - lastFrame >= frameInterval) {
      const revealed = Math.floor(progress * letters);
      let index = 0;
      displayedName.value = [...name]
        .map((character) => {
          if (character === " ") return character;
          return index++ < revealed ? character : scrambleCharacter(character);
        })
        .join("");
      lastFrame = now;
    }

    animationFrame = window.requestAnimationFrame(animate);
  }

  animationFrame = window.requestAnimationFrame(animate);
});

onBeforeUnmount(() => {
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
});
</script>

<template>
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">{{ t("PORTFOLIO · BERN, SCHWEIZ") }}</p>
        <h1 id="hero-title" aria-label="Efe Avci.">
          <span class="hero-name" :class="{ 'is-decoding': decoding }">
            <span class="hero-name-final">{{ name }}</span>
            <span v-if="decoding" class="hero-name-scrambled" aria-hidden="true">{{ displayedName }}</span>
          </span><span class="hero-dot">.</span>
        </h1>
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
.hero-dot { color: var(--blue); }
.hero-name {
  position: relative;
  display: inline-block;
  max-width: 100%;
}
.hero-name.is-decoding .hero-name-final { visibility: hidden; }
.hero-name-scrambled {
  position: absolute;
  inset: 0;
  white-space: nowrap;
  overflow-x: clip;
  overflow-y: visible;
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  .hero-name.is-decoding .hero-name-final { visibility: visible; }
  .hero-name-scrambled { display: none; }
}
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
