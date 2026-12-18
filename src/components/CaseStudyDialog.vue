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
  accent: { type: String, default: "#99d6ac" },
  lightAccent: { type: String, default: "#245c43" },
});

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
    :style="{ '--case-accent': accent, '--case-accent-light': lightAccent }"
    :aria-labelledby="`${dialogId}-title`"
    @close="handleClosed"
    @cancel.prevent="close"
    @click.self="close"
  >
    <header class="dialog-bar">
      <span>{{ t("Projekte") }} <b>/</b> {{ t(title) }}</span>
      <button type="button" :aria-label='t("Projektansicht schliessen")' autofocus @click="close">×</button>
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
    <div ref="scroller" class="doc-scroll" @scroll.passive="sync">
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
.case-study-dialog :is(.case-label, .chapter-number) { color: var(--case-accent); }
.case-study-dialog .story-points li::before { background: var(--case-accent); }
.case-study-dialog .story-copy > .story-note + .story-note { margin-top: 4px; }
.case-live { display: inline-flex; margin-top: 18px; color: var(--case-accent); font-weight: 650; }
.case-live:hover { text-decoration: underline; }
:global([data-theme="light"] .case-study-dialog) { --doc-accent: var(--case-accent-light); }
:global([data-theme="light"] .case-study-dialog :is(.case-label, .chapter-number, .case-live)) { color: var(--case-accent-light); }
:global([data-theme="light"] .case-study-dialog .story-points li::before) { background: var(--case-accent-light); }
</style>
