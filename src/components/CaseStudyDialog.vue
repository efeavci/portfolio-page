<script setup>
import { t } from "../composables/useLocale.js";
import { ref } from "vue";
import { useProjectDialog } from "../composables/useProjectDialog.js";
import { useChapterNav } from "../composables/useChapterNav.js";

/**
 * Textbasierte Projektdokumentation mit Kapitelnavigation.
 * Wird für Projekte ohne Screenshot-Galerie verwendet (z. B. interne Projekte).
 */
const props = defineProps({
  dialogId: { type: String, required: true },
  title: { type: String, required: true },
  label: { type: String, required: true },
  notes: { type: Array, default: () => [] },
  link: { type: Object, default: null },
  tools: { type: Array, default: () => [] },
  chapters: { type: Array, required: true },
});

const flows = {
  "ki-details": ["Anruf", "3CX", "Whisper", "Ollama", "ElevenLabs"],
  "sbc-details": ["IP-Telefone", "Raspberry Pi · 3CX SBC", "3CX Cloud"],
  "gws-details": ["Microsoft 365", "Migration", "Google Workspace"],
};
const current = ref(0);
const { dialog, open, close, handleClosed } = useProjectDialog({
  hash: props.dialogId,
  onOpen() { current.value = 0; },
});
const { scroller, nav, jump, sync } = useChapterNav(current, (i) => { current.value = i; });
defineExpose({ open });
</script>

<template>
  <dialog
    ref="dialog"
    :id="dialogId"
    class="project-dialog case-study-dialog"
    :aria-labelledby="`${dialogId}-title`"
    @close="handleClosed"
    @cancel.prevent="close"
    @click.self="close"
  >
    <header class="dialog-bar">
      <span>{{ t("Projekte") }} <b>/</b> {{ t(title) }}</span>
      <button type="button" :aria-label='t("Projektansicht schliessen")' autofocus @click="close"><svg class="close-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button>
    </header>
    <nav ref="nav" class="chapter-nav" :aria-label='t("Kapitel")'>
      <button
        v-for="(chapter, i) in chapters"
        :key="chapter.title"
        type="button"
        :aria-current="current === i ? 'location' : undefined"
        @click="jump(i)"
      >{{ t(chapter.short) }}</button>
    </nav>
    <div ref="scroller" class="doc-scroll" tabindex="0" @scroll.passive="sync">
      <section
        v-for="(chapter, i) in chapters"
        :key="chapter.title"
        data-chapter
        class="story story-text-only"
        :class="{ 'story-intro': i === 0 }"
      >
        <div class="story-copy">
          <template v-if="i === 0">
            <p class="case-label">{{ t(label) }}</p>
            <h3 :id="`${dialogId}-title`">{{ t(title) }}</h3>
            <p v-for="note in notes" :key="note" class="story-note">{{ t(note) }}</p>
            <a v-if="link" class="case-live" :href="link.href" target="_blank" rel="noopener noreferrer">{{ t(link.label) }}</a>
          </template>
          <p class="chapter-number">{{ String(i + 1).padStart(2, "0") }} / {{ String(chapters.length).padStart(2, "0") }}</p>
          <h4>{{ t(chapter.title) }}</h4>
          <p class="story-lead">{{ t(chapter.lead) }}</p>
          <ol v-if="i === 1 && flows[dialogId]" class="project-flow">
            <li v-for="step in flows[dialogId]" :key="step"><span>{{ t(step) }}</span></li>
          </ol>
          <ul class="story-points">
            <li v-for="point in chapter.points" :key="point">{{ t(point) }}</li>
          </ul>
          <div v-if="i === 0 && tools.length" class="project-tools">
            <strong>{{ t("Technologien & Tools") }}</strong>
            <ul><li v-for="tool in tools" :key="tool">{{ tool }}</li></ul>
          </div>
        </div>
      </section>
    </div>
  </dialog>
</template>

<style scoped>
/* Gleiche, ruhige Farbgebung wie die übrigen Projektdokumentationen. */
.case-study-dialog .story-copy > .story-note + .story-note { margin-top: 4px; }
.case-live { display: inline-flex; margin-top: 18px; color: #a6d9b7; font-weight: 650; }
.case-live:hover { text-decoration: underline; }
:global([data-theme="light"] .case-study-dialog .case-live) { color: var(--doc-accent); }
.project-flow {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 22px 0;
  padding: 0;
  list-style: none;
  flex-wrap: wrap;
}
.project-flow li { display: flex; align-items: center; gap: 6px; font: 500 12px var(--mono); }
.project-flow li::before { content: "→"; color: var(--doc-accent, #8dd9ab); }
.project-flow li:first-child::before { display: none; }
.project-flow span { border: 1px solid color-mix(in srgb, currentColor 25%, transparent); border-radius: 8px; padding: 9px; }
@media (max-width: 700px) {
  .project-flow, .project-flow li { flex-direction: column; gap: 4px; }
  .project-flow li { width: 100%; }
  .project-flow span { width: 100%; text-align: center; }
  .project-flow li::before { content: "↓"; }
}
</style>
