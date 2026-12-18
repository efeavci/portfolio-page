<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { t } from "../composables/useLocale.js";
import NetworkBackground from "./NetworkBackground.vue";

const words = [
  { text: "Efe", offset: 0 },
  { text: "Avci", offset: 3 },
];
const letters = words.map(({ text }) => text).join("");
const resolved = ref(Array.from(letters, () => true));
const scrambled = ref([]);
const animating = ref(false);
const symbols = "0123456789abcdef#%\\/!@$&*+=?<>[]{}|~_-^:;";
const duration = 1800;
const revealDuration = 220;
let animationFrame = 0;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function randomSymbol(previous) {
  const previousIndex = symbols.indexOf(previous);
  const hasPrevious = previousIndex !== -1;
  const index = Math.floor(Math.random() * (symbols.length - Number(hasPrevious)));
  return symbols[hasPrevious && index >= previousIndex ? index + 1 : index];
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Each position has its own random reveal time and character-change interval.
  const lastReveal = duration - revealDuration;
  const revealTimes = Array.from(letters, () => randomBetween(180, lastReveal));
  const finalIndex = Math.floor(Math.random() * letters.length);
  revealTimes[finalIndex] = lastReveal;

  const nextChanges = Array.from(letters, () => randomBetween(0, 30));
  scrambled.value = Array.from(letters, () => randomSymbol());
  resolved.value = Array.from(letters, () => false);
  animating.value = true;

  let start;

  function animate(now) {
    start ??= now;
    const elapsed = now - start;

    if (elapsed >= duration) {
      resolved.value = Array.from(letters, () => true);
      animating.value = false;
      animationFrame = 0;
      return;
    }

    for (let index = 0; index < letters.length; index++) {
      if (resolved.value[index]) continue;

      if (elapsed >= revealTimes[index]) {
        resolved.value[index] = true;
      } else if (elapsed >= nextChanges[index]) {
        scrambled.value[index] = randomSymbol(scrambled.value[index]);
        nextChanges[index] = elapsed + randomBetween(14, 48);
      }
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
    <NetworkBackground />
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
              :class="{
                'is-pending': !resolved[word.offset + index],
                'is-narrow': letter === 'i',
              }"
            >
              <span class="name-actual">{{ letter }}</span>
              <span v-if="animating" class="name-code">{{ scrambled[word.offset + index] }}</span>
            </span><span v-if="wordIndex === words.length - 1" class="hero-dot">.</span>
          </span>
        </h1>
        <p class="hero-role">{{ t("IT-Spezialist") }}</p>
      </div>
      <div class="hero-intro">
        <p class="hero-text">
          {{ t("Ich betreue IT-Infrastrukturen, unterstütze Mitarbeitende und entwickle interne Anwendungen sowie KI-Automatisierungen. Parallel studiere ich Digital Business & Artificial Intelligence an der BFH.") }}
        </p>
        <div class="hero-actions">
          <a class="button primary" href="#work">
            {{ t("Projekte ansehen") }}
            <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l10 10M7 17h10V7" /></svg>
          </a>
          <span id="ai-entry"></span>
          <a class="hero-about" href="#about">{{ t("Über mich") }} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  background: var(--bg);
  padding: calc(64px + clamp(64px, 8vw, 112px)) var(--gutter) clamp(52px, 7vw, 94px);
}
.hero-inner {
  position: relative;
  z-index: 1;
  width: min(100%, var(--max));
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: end;
  gap: clamp(40px, 6vw, 90px);
}
.hero-heading, .hero-intro { min-width: 0; }
/* Ruhige Fläche hinter dem Einleitungstext, damit das Netzwerk die Schrift nicht kreuzt */
.hero-intro { position: relative; isolation: isolate; }
.hero-intro::before {
  content: "";
  position: absolute;
  inset: -56px -72px;
  z-index: -1;
  background: radial-gradient(closest-side, var(--bg) 62%, color-mix(in srgb, var(--bg) 80%, transparent) 78%, transparent 100%);
  pointer-events: none;
}
:global(:root[data-theme="light"] .hero-intro::before) { display: none; }
.hero { overflow-x: clip; }
@media (max-width: 800px) { .hero-intro::before { inset: -24px 0; } }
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
.name-actual {
  display: block;
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}
.name-letter.is-pending .name-actual {
  opacity: 0;
  transform: translateY(.08em);
  filter: blur(3px);
}
.name-letter:not(.is-pending) .name-actual {
  transition: opacity 220ms ease-out, transform 220ms cubic-bezier(.16, 1, .3, 1), filter 220ms ease-out;
}
.name-code {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 500 .54em/1 var(--mono);
  letter-spacing: 0;
  color: var(--blue);
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms ease-out;
}
.name-letter.is-narrow .name-code { font-size: .34em; }
.name-letter.is-pending .name-code { opacity: .55; }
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
#ai-entry { display: inline-flex; min-width: 130px; min-height: 48px; }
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
  .name-letter.is-pending .name-actual {
    opacity: 1;
    transform: none;
    filter: none;
  }
  .name-letter .name-actual { transition: none; }
  .name-code { display: none; }
}
</style>
