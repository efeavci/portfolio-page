<script setup>
import { computed } from "vue";
import { t } from "../composables/useLocale.js";
import { openCredential } from "../composables/useCredentialViewer.js";

/**
 * Öffnet einen geschwärzten Nachweis in der Zertifikatsansicht (Dialog).
 * variant: "chip" (Über mich), "button" (Werdegang), "inline" (Kennzahlen)
 */
const props = defineProps({
  credential: { type: String, required: true },
  label: { type: String, required: true },
  variant: { type: String, default: "chip" },
  text: { type: String, default: "" },
});

const shown = computed(() => t(props.text || props.label));
const accessibleLabel = computed(() => [shown.value, props.variant === "inline" ? "" : t("ANSEHEN"), shown.value === t(props.label) ? "" : t(props.label)].filter(Boolean).join(" "));
</script>

<template>
  <button
    type="button"
    class="credential-link"
    :class="`credential-${variant}`"
    aria-haspopup="dialog"
    :aria-label="accessibleLabel"
    :title="accessibleLabel"
    @click="openCredential(credential, $event.currentTarget)"
  >
    <svg v-if="variant !== 'inline'" class="credential-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="m9 14 2 2 4-4" />
    </svg>
    <span class="credential-text">{{ shown }}</span>
    <span v-if="variant !== 'inline'" class="credential-badge" aria-hidden="true">{{ t("ANSEHEN") }}</span>
    <svg v-else class="credential-verified" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.4" />
    </svg>
  </button>
</template>

<style scoped>
.credential-link {
  font: inherit;
  cursor: pointer;
  border: 0;
  background: none;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: inherit;
  text-decoration: none;
  transition: color .2s ease, border-color .2s ease, background-color .2s ease, transform .2s ease;
}
.credential-icon { width: 15px; height: 15px; flex: none; color: var(--blue); }
.credential-badge {
  padding: 2px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--blue) 16%, transparent);
  color: var(--blue);
  font: 600 9px/1.2 var(--mono);
  letter-spacing: .06em;
}

/* Chip in «Über mich» */
.credential-chip {
  min-height: 32px;
  padding: 5px 7px 5px 10px;
  border: 1px solid color-mix(in srgb, var(--blue) 38%, var(--border));
  border-radius: 999px;
  background: color-mix(in srgb, var(--blue) 7%, transparent);
  color: var(--text);
  font-size: 11px;
  font-weight: 550;
}
.credential-chip:hover { border-color: var(--blue); background: color-mix(in srgb, var(--blue) 14%, transparent); }

/* Button im Werdegang */
.credential-button {
  min-height: 40px;
  margin-top: 12px;
  padding: 7px 9px 7px 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  color: var(--soft);
  font-size: 13px;
  font-weight: 600;
}
.credential-button:hover { border-color: var(--blue); color: var(--text); transform: translateY(-1px); }

/* Kennzahl oben */
.credential-inline { gap: 5px; font-weight: inherit; letter-spacing: inherit; }
.credential-inline .credential-text { text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--blue) 55%, transparent); text-decoration-thickness: 2px; text-underline-offset: .18em; }
.credential-verified { width: .7em; height: .7em; color: var(--blue); flex: none; }
.credential-inline:hover { color: var(--blue); }

@media (prefers-reduced-motion: reduce) {
  .credential-link { transition: none; }
  .credential-button:hover { transform: none; }
}
</style>
