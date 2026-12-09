<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { t } from "../composables/useLocale.js";

const words = [
  { text: "Efe", offset: 0 },
  { text: "Avci", offset: 3 },
];
const letters = words.map(({ text }) => text).join("");
const revealed = ref(letters.length);
const revealRanks = ref(Array.from(letters, (_, index) => index));
const scrambled = ref([]);
const animating = ref(false);
const symbols = "0123456789abcdef#%\\/!@$&*+=?<>[]{}|~_-^:;";
const duration = 3000;
const revealDuration = 220;
const stepDuration = (duration - revealDuration) / letters.length;
let animationFrame = 0;

function randomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function shuffledOrder() {
  const order = Array.from(letters, (_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // Even in the rare case of an ordered shuffle, avoid a left-to-right reveal.
  if (order.every((index, rank) => index === rank)) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return order;
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const order = shuffledOrder();
  revealRanks.value = Array(letters.length);
  order.forEach((index, rank) => {
    revealRanks.value[index] = rank;
  });
  scrambled.value = [...letters].map(randomSymbol);
  revealed.value = 0;
  animating.value = true;

  let start;
  let lastChange = -Infinity;

  function animate(now) {
    start ??= now;
    const elapsed = now - start;
    revealed.value = Math.min(Math.floor(elapsed / stepDuration), letters.length);

    if (elapsed >= duration) {
      revealed.value = letters.length;
      animating.value = false;
      animationFrame = 0;
      return;
    }

    // Keep all unrevealed positions cycling in place until their random turn.
    if (now - lastChange >= 28) {
      for (let rank = revealed.value; rank < order.length; rank++) {
        scrambled.value[order[rank]] = randomSymbol();
      }
      lastChange = now;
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
              :class="{
                'is-pending': revealRanks[word.offset + index] >= revealed,
                'is-narrow': letter === 'i',
                'is-active': animating && revealRanks[word.offset + index] === revealed,
              }"
            >
              <span class="name-actual">{{ letter }}</span>
              <span v-if="animating" class="name-code">{{ scrambled[word.offset + index] }}</span>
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
.name-letter.is-active .name-code { opacity: 1; }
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
  .name-letter.is-pending .name-actual {
    opacity: 1;
    transform: none;
    filter: none;
  }
  .name-letter .name-actual { transition: none; }
  .name-code { display: none; }
}
</style>
