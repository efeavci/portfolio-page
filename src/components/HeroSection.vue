<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { t } from "../composables/useLocale.js";

const words = [
  { text: "Efe", offset: 0 },
  { text: "Avci", offset: 3 },
];
const letters = words.map(({ text }) => text).join("");
const revealed = ref(letters.length);
const scrambled = ref([]);
const symbols = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let animationFrame = 0;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const duration = 950;
  let start;
  let lastFrame = -Infinity;

  function animate(now) {
    start ??= now;
    const progress = Math.min((now - start) / duration, 1);

    if (progress === 1) {
      revealed.value = letters.length;
      animationFrame = 0;
      return;
    }

    if (now - lastFrame >= 75) {
      scrambled.value = [...letters].map(
        () => symbols[Math.floor(Math.random() * symbols.length)],
      );
      revealed.value = Math.floor(progress * letters.length);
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
      <div class="hero-heading">
        <p class="hero-eyebrow">
          <span aria-hidden="true"></span>
          {{ t("PORTFOLIO · BERN, SCHWEIZ") }}
        </p>
        <h1 id="hero-title" aria-label="Efe Avci.">
          <span v-for="(word, wordIndex) in words" :key="word.text" class="hero-word" aria-hidden="true">
            <span
              v-for="(letter, index) in word.text"
              :key="index"
              class="name-letter"
              :class="{ 'is-pending': word.offset + index >= revealed }"
            >
              <span class="name-actual">{{ letter }}</span>
              <span v-if="word.offset + index >= revealed" class="name-code">{{ scrambled[word.offset + index] }}</span>
            </span><span v-if="wordIndex === words.length - 1" class="hero-dot">.</span>
          </span>
        </h1>
        <p class="hero-role">{{ t("IT-Administration & Webentwicklung") }}</p>
      </div>
      <div class="hero-intro">
        <p class="hero-text">
          {{ t("Bei Keystone-SDA betreue ich IT-Systeme und entwickle interne Webanwendungen. Neben dem Beruf studiere ich Digital Business & Artificial Intelligence an der BFH.") }}
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#work">
            {{ t("Projekte ansehen") }}
            <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l10 10M7 17h10V7" /></svg>
          </a>
          <a class="hero-about" href="#about">{{ t("Über mich") }} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--bg);
  padding: calc(64px + clamp(64px, 8vw, 112px)) var(--gutter) clamp(52px, 7vw, 94px);
}
.hero-inner {
  width: min(100%, var(--max));
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: end;
  gap: clamp(40px, 6vw, 90px);
}
.hero-heading, .hero-intro { min-width: 0; }
.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
  font: 500 11px/1.5 var(--mono);
  letter-spacing: .1em;
}
.hero-eyebrow > span {
  width: 7px;
  height: 7px;
  flex: 0 0 7px;
  border-radius: 50%;
  background: var(--blue);
}
.hero h1 {
  display: flex;
  flex-wrap: wrap;
  column-gap: .20em;
  margin-top: 20px;
  font-size: clamp(56px, 7.4vw, 108px);
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -.065em;
  color: var(--text);
}
.hero-word { white-space: nowrap; }
.hero-dot { color: var(--blue); }
.name-letter {
  position: relative;
  display: inline-block;
}
.name-letter.is-pending .name-actual { visibility: hidden; }
.name-code {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 500 .58em/1 var(--mono);
  letter-spacing: 0;
  color: var(--blue);
  opacity: .7;
  pointer-events: none;
}
.hero-role {
  margin-top: 14px;
  font-size: clamp(20px, 2.3vw, 30px);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -.035em;
  color: var(--soft);
  overflow-wrap: anywhere;
}
.hero-text {
  color: var(--soft);
  font-size: clamp(16px, 1.45vw, 18px);
  line-height: 1.75;
  overflow-wrap: anywhere;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 24px;
  margin-top: 24px;
}
.hero-actions .button {
  min-height: 48px;
  padding-inline: 20px;
  border-radius: 8px;
  gap: 10px;
  max-width: 100%;
  text-align: center;
}
.hero-actions svg { flex-shrink: 0; }
.hero-about {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
}
.hero-about:hover { color: var(--blue); }
@media (max-width: 1120px) {
  .hero { padding-top: calc(58px + clamp(56px, 8vw, 100px)); }
}
@media (max-width: 800px) {
  .hero { padding-bottom: 48px; }
  .hero-inner { grid-template-columns: 1fr; gap: 24px; }
  .hero h1 { font-size: clamp(52px, 10vw, 80px); }
  .hero-intro { max-width: 580px; }
}
@media (max-width: 400px) {
  .hero h1 { font-size: clamp(42px, 13vw, 52px); }
}
@media (prefers-reduced-motion: reduce) {
  .name-letter.is-pending .name-actual { visibility: visible; }
  .name-code { display: none; }
}
</style>
