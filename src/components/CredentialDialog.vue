<script setup>
import { computed, onMounted, ref } from "vue";
import { t } from "../composables/useLocale.js";
import { useProjectDialog } from "../composables/useProjectDialog.js";
import { registerCredentialViewer } from "../composables/useCredentialViewer.js";
import { certificates } from "../data/certificates.js";

const key = ref("efz");
const cert = computed(() => certificates[key.value]);
const pdfHref = computed(() => `${import.meta.env.BASE_URL}certificates/${cert.value.pdf}`);
const { dialog, open, close, handleClosed } = useProjectDialog();

function show(next, trigger) {
  if (!certificates[next]) return;
  key.value = next;
  open(trigger);
}

onMounted(() => registerCredentialViewer({ show }));
</script>

<template>
  <dialog
    ref="dialog"
    class="project-dialog credential-dialog"
    aria-labelledby="credential-title"
    @close="handleClosed"
    @cancel.prevent="close"
    @click.self="close"
  >
    <header class="dialog-bar">
      <span>{{ t("Nachweise") }} <b>/</b> {{ t(cert.title) }}</span>
      <button type="button" :aria-label='t("Nachweis schliessen")' autofocus @click="close">×</button>
    </header>
    <div class="doc-scroll">
      <div class="credential-view">
        <header class="credential-head">
          <div>
            <p class="case-label">{{ t(cert.label) }}</p>
            <h3 id="credential-title">{{ t(cert.title) }}</h3>
            <p class="story-note">{{ t(cert.meta) }}</p>
          </div>
          <a class="credential-download" :href="pdfHref" :download="cert.pdf">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></svg>
            {{ t("PDF herunterladen") }}
          </a>
        </header>
        <figure class="credential-paper">
          <img :key="key" :src="cert.image" :alt="t(cert.alt)" decoding="async" />
        </figure>
        <p class="credential-note">
          {{ t("Öffentliche Kopie – personenbezogene Angaben geschwärzt. Original auf Anfrage.") }}
          <template v-if="cert.extraNote"><br />{{ t(cert.extraNote) }}</template>
        </p>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.credential-dialog[open] { grid-template-rows: auto minmax(0, 1fr); }
.credential-view { padding: clamp(18px, 3vw, 34px); }
.credential-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 14px 24px; }
.credential-head h3 { margin: 6px 0 8px; font-size: clamp(26px, 3.4vw, 40px); line-height: 1.1; letter-spacing: -.04em; }
.credential-download {
  display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px;
  border: 1px solid #435149; border-radius: 10px; color: #dcf5e4; font-size: 14px; font-weight: 600;
}
.credential-download:hover { border-color: #a6d9b7; background: #1c3028; }
.credential-download svg { width: 18px; height: 18px; }
.credential-paper {
  margin: 22px 0 0; padding: clamp(8px, 1.6vw, 16px); border-radius: 12px;
  background: #f6f6f3; box-shadow: 0 18px 50px rgb(0 0 0 / 35%);
}
.credential-paper img { display: block; width: 100%; height: auto; border-radius: 4px; }
.credential-note { margin: 14px 0 0; font: 12px/1.6 var(--mono); color: #9fb8a9; }
:global([data-theme="light"] .credential-download) { color: var(--doc-accent); border-color: var(--border); }
:global([data-theme="light"] .credential-download:hover) { background: color-mix(in srgb, var(--doc-accent) 8%, transparent); border-color: var(--doc-accent); }
:global([data-theme="light"] .credential-note) { color: var(--muted); }
:global([data-theme="light"] .credential-paper) { box-shadow: 0 10px 30px rgb(20 30 40 / 12%); border: 1px solid var(--border); }
</style>
