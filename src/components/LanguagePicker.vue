<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { languages, locale, localeLoading, setLocale, t } from "../composables/useLocale.js";
import LanguageFlag from "./LanguageFlag.vue";

const props = defineProps({ mobileMenuOpen: Boolean });
const emit = defineEmits(["open"]);
const root = ref(null);
const trigger = ref(null);
const expanded = ref(false);
const active = computed(() => languages.find(language => language.code === locale.value));

async function toggle() {
  if (expanded.value) {
    close();
    return;
  }
  emit("open");
  expanded.value = true;
  await nextTick();
  root.value?.querySelector('[aria-pressed="true"]')?.focus();
}

function close(restoreFocus = false) {
  expanded.value = false;
  if (restoreFocus) nextTick(() => trigger.value?.focus());
}

async function select(code) {
  close();
  if (code !== locale.value) await setLocale(code);
  await nextTick();
  trigger.value?.focus();
}

function outside(event) {
  if (expanded.value && !root.value?.contains(event.target)) close();
}

function focusLeft(event) {
  if (expanded.value && event.relatedTarget && !root.value?.contains(event.relatedTarget)) close();
}

function keydown(event) {
  if (!expanded.value) return;
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    close(true);
  } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
    const options = [...root.value.querySelectorAll(".language-option")];
    if (!options.length) return;
    event.preventDefault();
    const index = options.indexOf(document.activeElement);
    const target = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 :
      (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
    options[target]?.focus();
  }
}

watch(() => props.mobileMenuOpen, (open) => { if (open) close(); });
onMounted(() => document.addEventListener("pointerdown", outside));
onBeforeUnmount(() => document.removeEventListener("pointerdown", outside));
</script>

<template>
  <div ref="root" class="language-picker" @keydown="keydown" @focusout="focusLeft">
    <button
      ref="trigger"
      class="language-trigger"
      type="button"
      :aria-label="`${t('Sprache wählen')}: ${active.label}`"
      :aria-expanded="expanded"
      aria-controls="portfolio-languages"
      :aria-busy="localeLoading"
      :disabled="localeLoading"
      @click="toggle"
    >
      <LanguageFlag :code="active.code" />
      <span class="language-code">{{ active.code.toUpperCase() }}</span>
      <svg class="language-chevron" :class="{ expanded }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <div v-show="expanded" id="portfolio-languages" class="language-popover" role="group" :aria-label="t('Sprache wählen')">
      <p class="language-caption">{{ t("Sprache") }}</p>
      <button
        v-for="language in languages"
        :key="language.code"
        type="button"
        class="language-option"
        :class="{ selected: locale === language.code }"
        :aria-pressed="locale === language.code"
        :lang="language.htmlLang"
        @click="select(language.code)"
      >
        <LanguageFlag :code="language.code" />
        <span class="language-label">{{ language.label }}</span>
        <span class="language-option-code">{{ language.code.toUpperCase() }}</span>
        <svg v-if="locale === language.code" class="language-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
        <span v-else class="language-check" aria-hidden="true"></span>
      </button>
    </div>
    <span v-if="localeLoading" class="language-sr" role="status">{{ t("Wird geladen …") }}</span>
  </div>
</template>

<style scoped>
.language-picker { position: relative; flex: none; }
.language-trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 44px;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  font: 600 12px var(--sans);
}
.language-trigger:hover, .language-trigger[aria-expanded="true"] { border-color: var(--blue); }
.language-trigger:disabled { opacity: .72; cursor: wait; }
.language-code { font-variant-numeric: tabular-nums; }
.language-chevron { color: var(--muted); transition: transform .18s ease; flex-shrink: 0; }
.language-chevron.expanded { transform: rotate(180deg); }
.language-popover {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 3;
  width: 244px;
  max-width: calc(100vw - 2 * var(--gutter));
  max-height: calc(100dvh - 90px);
  overflow-y: auto;
  padding: 7px;
  border: 1px solid var(--border);
  border-radius: 15px;
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 14px 40px rgb(0 0 0 / 24%);
}
.language-caption {
  padding: 6px 10px 8px;
  font: 500 10px var(--mono);
  color: var(--muted);
  letter-spacing: .09em;
  text-transform: uppercase;
}
.language-option {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) 22px 16px;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 44px;
  padding: 9px 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  color: var(--text);
  background: transparent;
  font: 500 13px var(--sans);
  text-align: left;
  cursor: pointer;
}
.language-option:hover, .language-option.selected { background: var(--surface2); }
.language-option.selected { border-color: var(--border); }
.language-option-code { color: var(--muted); font: 11px var(--mono); }
.language-label { min-width: 0; overflow-wrap: anywhere; }
.language-check { width: 16px; color: var(--blue); }
.language-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 1120px) {
  .language-popover { right: auto; left: 50%; transform: translateX(-50%); }
}
@media (max-width: 600px) {
  .language-popover { position: fixed; inset: 65px var(--gutter) auto auto; transform: none; }
  .language-trigger { gap: 4px; padding-inline: 7px; }
}
@media (max-width: 360px) {
  .language-code { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .language-chevron { transition: none; }
}
</style>
