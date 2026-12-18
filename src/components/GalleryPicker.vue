<script setup>
import { t } from "../composables/useLocale.js";
const props = defineProps({ count: { type: Number, required: true } });
const selected = defineModel({ type: Number, required: true });

function step(direction) {
  selected.value = (selected.value + direction + props.count) % props.count;
}
</script>

<template>
  <div v-if="count > 1" class="gallery-picker">
    <button class="previous" type="button" :aria-label="t('Vorheriges Bild')" @click="step(-1)">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
    </button>
    <div class="gallery-dots">
      <button
        v-for="n in count"
        :key="n"
        type="button"
        :aria-label="t('Bild') + ' ' + n + ' / ' + count"
        :aria-current="selected === n - 1 ? 'true' : undefined"
        @click="selected = n - 1"
      ></button>
    </div>
    <button class="next" type="button" :aria-label="t('Nächstes Bild')" @click="step(1)">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12h16m-7-7 7 7-7 7" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.gallery-picker, .gallery-dots {
  display: flex;
  justify-content: center;
  align-items: center;
}
.gallery-picker {
  --accent: var(--doc-accent, #a6d9b7);
  max-width: 100%;
  gap: 2px;
  padding: 2px;
  border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
  border-radius: 24px;
  background: color-mix(in srgb, currentColor 5%, transparent);
}
.gallery-dots { flex-wrap: wrap; }
button {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: 22px;
  cursor: pointer;
  color: inherit;
}
svg {
  width: 21px;
  height: 21px;
  stroke: currentColor;
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.gallery-picker > button:is(:hover, :focus-visible) {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}
.gallery-dots button { width: 26px; }
.gallery-dots button::after {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 8px;
  background: currentColor;
  opacity: .65;
}
.gallery-dots button:hover::after { opacity: 1; }
.gallery-dots button[aria-current]::after {
  width: 20px;
  background: var(--accent);
  opacity: 1;
}
@media (prefers-reduced-motion: no-preference) {
  button, svg, button::after { transition: background-color .18s, color .18s, transform .18s, width .18s, opacity .18s; }
  .previous:hover svg { transform: translateX(-2px); }
  .next:hover svg { transform: translateX(2px); }
}
</style>
