<script setup>
defineProps({ code: { type: String, required: true } });
</script>

<template>
  <svg class="language-flag" viewBox="0 0 24 16" aria-hidden="true" focusable="false">
    <template v-if="code === 'de'">
      <rect width="24" height="16" fill="#d52b1e" />
      <path fill="#fff" d="M10.5 3h3v3.5H17v3h-3.5V13h-3V9.5H7v-3h3.5z" />
    </template>
    <template v-else-if="code === 'en'">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="4" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" stroke-width="1.6" />
      <path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5.5" />
      <path d="M12 0v16M0 8h24" stroke="#c8102e" stroke-width="3.2" />
    </template>
    <template v-else-if="code === 'fr'">
      <rect width="8" height="16" fill="#002395" />
      <rect x="8" width="8" height="16" fill="#fff" />
      <rect x="16" width="8" height="16" fill="#ed2939" />
    </template>
    <template v-else>
      <rect width="8" height="16" fill="#009246" />
      <rect x="8" width="8" height="16" fill="#fff" />
      <rect x="16" width="8" height="16" fill="#ce2b37" />
    </template>
  </svg>
</template>

<style scoped>
.language-flag {
  flex: 0 0 24px;
  width: 24px;
  height: 16px;
  border-radius: 3px;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgb(128 128 128 / 25%);
}
</style>
