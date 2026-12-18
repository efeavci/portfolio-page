<script setup>
import { computed } from "vue";
import { t } from "../composables/useLocale.js";
import { relatedProjects } from "../data/projectLinks.js";
import CopyButton from "./CopyButton.vue";

const props = defineProps({ text: { type: String, required: true } });
defineEmits(["navigate"]);
// Parse only emphasis and inline code. Model output is never inserted as HTML.
const parts = computed(() =>
  props.text.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g).map((part) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
      return { tag: "strong", value: part.slice(2, -2) };
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
      return { tag: "code", value: part.slice(1, -1) };
    return { tag: "span", value: part };
  }),
);
const links = computed(() => relatedProjects(props.text));
</script>

<template>
  <div class="efe-ai-msg assistant">
    <component v-for="(part, index) in parts" :key="index" :is="part.tag">{{
      part.value
    }}</component>
  </div>
  <div class="reply-actions">
    <a
      v-for="p in links"
      :key="p.id"
      :href="'#' + p.id + '-details'"
      aria-haspopup="dialog"
      @click="$emit('navigate')"
      >{{ t(p.title) }} ↗</a
    >
    <CopyButton :text="parts.map((p) => p.value).join('')" label="Kopieren" />
  </div>
</template>

<style scoped>
.reply-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 14px;
  font-size: 12px;
}
.reply-actions a {
  color: var(--blue);
  padding: 8px 0;
}
code {
  font: 0.95em var(--mono);
  background: var(--surface);
  padding: 1px 4px;
}
</style>
