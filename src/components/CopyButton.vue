<script setup>
import { ref, onBeforeUnmount } from "vue";
import { t } from "../composables/useLocale.js";
const props = defineProps({ text: String, label: String });
const status = ref("");
let timer;
async function copy() {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(props.text);
    status.value = "Kopiert";
  } catch {
    status.value = "Bitte manuell kopieren";
  }
  timer = setTimeout(() => (status.value = ""), 3500);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <button class="copy-button" type="button" @click="copy">
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
    >
      <rect x="8" y="8" width="13" height="13" rx="3" />
      <path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2h1" />
    </svg>
    <span aria-live="polite">{{ t(status || label) }}</span>
  </button>
</template>

<style scoped>
.copy-button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font: inherit;
  cursor: pointer;
  color: var(--soft);
  border: 0;
  background: none;
  min-height: 36px;
}
.copy-button:hover {
  color: var(--blue);
}
</style>
