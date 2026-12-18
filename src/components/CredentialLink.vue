<script setup>
import { computed } from "vue";
import { t } from "../composables/useLocale.js";

const props = defineProps({
  credential: { type: String, required: true },
  label: { type: String, required: true },
});

const files = {
  efz: "informatiker-efz.pdf",
  bm: "berufsmaturitaet.pdf",
  cpre: "ireb-cpre-foundation-level.pdf",
};
const href = computed(() => `${import.meta.env.BASE_URL}certificates/${files[props.credential]}`);
const accessibleLabel = computed(() => `${t(props.label)} – ${t("Nachweis ansehen (PDF, neuer Tab)")}`);
</script>

<template>
  <a
    class="credential-link"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="accessibleLabel"
    :title="accessibleLabel"
  >
    {{ t(label) }}
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 5h6v6M19 5l-9 9M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  </a>
</template>

<style scoped>
.credential-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: .2em;
  text-decoration-color: var(--muted);
}
.credential-link:hover {
  color: var(--blue);
  text-decoration-color: currentColor;
}
.credential-link svg {
  display: inline-block;
  width: .72em;
  height: .72em;
  vertical-align: .04em;
  color: var(--blue);
}
</style>
