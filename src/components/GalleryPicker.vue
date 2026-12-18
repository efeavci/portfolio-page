<script setup>
import { t } from "../composables/useLocale.js";
defineProps({ count: { type: Number, required: true } });
const selected = defineModel({ type: Number, required: true });
</script>

<template>
  <div v-if="count > 1" class="gallery-dots">
    <button
      v-for="n in count"
      :key="n"
      type="button"
      :aria-label="t('Bild') + ' ' + n + ' / ' + count"
      :aria-current="selected === n - 1 ? 'true' : undefined"
      @click="selected = n - 1"
    ></button>
  </div>
</template>

<style scoped>
.gallery-dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
  background: color-mix(in srgb, currentColor 6%, transparent);
}
button {
  display: grid;
  place-items: center;
  width: 38px;
  height: 44px;
  border: 0;
  background: transparent;
  border-radius: 12px;
  cursor: pointer;
  color: inherit;
}
button::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 8px;
  background: currentColor;
  opacity: .65;
  transition: width .2s ease, opacity .2s ease;
}
button:hover::after { opacity: 1; }
button[aria-current]::after {
  width: 24px;
  background: var(--doc-accent, #a6d9b7);
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  button::after { transition: none; }
}
</style>
