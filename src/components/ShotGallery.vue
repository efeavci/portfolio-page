<script setup>
import GalleryPicker from "./GalleryPicker.vue";
import { t } from "../composables/useLocale.js";
import { ref } from "vue";

defineProps({
  images: { type: Array, required: true },
  eager: { type: Boolean, default: false },
});
const emit = defineEmits(["zoom"]);

const index = ref(0);

</script>

<template>
  <figure class="shot">
    <button
      class="shot-stage"
      type="button"
      :aria-label='t("Bild vergrössern:") + " " + t(images[index].caption)'
      @click="emit('zoom', index)"
      @contextmenu.prevent
    >
      <Transition name="picture">
        <img
          :key="images[index].src"
          :src="images[index].src"
          :alt="t(images[index].alt)"
          :loading="eager ? undefined : 'lazy'"
          decoding="async"
          draggable="false"
        />
      </Transition>
      <span class="shot-zoom" aria-hidden="true">⤢</span>
    </button>
    <figcaption>
      <span>{{ t(images[index].caption) }}</span>
      <GalleryPicker v-model="index" :count="images.length" />
    </figcaption>
  </figure>
</template>
