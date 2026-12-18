<script setup>
import GalleryPicker from "./GalleryPicker.vue";
import { t } from "../composables/useLocale.js";
import { ref } from "vue";
import { ecochargeScreens as screens, ecochargeTools } from "../data/ecocharge.js";
import { useProjectDialog } from "../composables/useProjectDialog.js";
import { useChapterNav } from "../composables/useChapterNav.js";

const active = ref(0);
const slides = ref(screens.map(() => 0));
const selectScreen = (index) => { active.value = index; };

const { dialog, open, close, handleClosed } = useProjectDialog({
  hash: "ecocharge-details",
  onOpen() {
    selectScreen(0);
    slides.value.fill(0);
  },
});
const { scroller, nav, jump, sync } = useChapterNav(active, selectScreen);

defineExpose({ open });
</script>

<template>
  <dialog
    ref="dialog"
    id="ecocharge-details"
    class="project-dialog eco-dialog"
    aria-labelledby="ecocharge-title"
    @close="handleClosed"
    @cancel.prevent="close"
    @click.self="close"
  >
    <header class="dialog-bar">
      <span>{{ t("Projekte") }} <b>/</b> EcoCharge</span>
      <button type="button" :aria-label='t("Projektansicht schliessen")' autofocus @click="close"><svg class="close-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button>
    </header>

    <nav ref="nav" class="chapter-nav" :aria-label='t("EcoCharge-Kapitel")'>
      <button
        v-for="(screen, i) in screens"
        :key="screen.title"
        type="button"
        :aria-current="active === i ? 'location' : undefined"
        @click="jump(i)"
      >
        {{ t(screen.title) }}
      </button>
    </nav>

    <div ref="scroller" class="doc-scroll" tabindex="0" @scroll.passive="sync">
      <section
        v-for="(screen, i) in screens"
        :key="screen.title"
        data-chapter
        class="case-layout"
        :class="{ cover: i === 0 }"
      >
        <div class="case-copy">
          <template v-if="i === 0">
            <p class="case-label">{{ t("SMART CHARGING · PWA") }}</p>
            <h3 id="ecocharge-title">EcoCharge</h3>
          </template>
          <div>
            <h4 class="case-lead">{{ t(screen.heading || screen.title) }}</h4>
            <p class="case-description">{{ t(screen.text) }}</p>
            <div v-if="i === 0" class="project-tools">
              <strong>{{ t("Technologien & Tools") }}</strong>
              <ul>
                <li v-for="tool in ecochargeTools" :key="tool">{{ tool }}</li>
              </ul>
            </div>
          </div>
          <div v-if="i === 0" class="resource-links">
            <a href="https://ecocharge.free.nf/login.php" target="_blank" rel="noopener noreferrer">{{ t("Live-Demo ↗") }}</a>
            <a
              href="https://showroom-bcs.digisus-lab.ch/ecocharge-smartes-laden-fur-dein-elektroauto/"
              target="_blank"
              rel="noopener noreferrer"
              >{{ t("Dokumentation ↗") }}</a
            >
          </div>
        </div>

        <figure class="screen-preview">
          <div class="screen-stage" @contextmenu.prevent>
            <Transition name="picture">
              <img
                :key="screen.images[slides[i]]"
                :src="screen.images[slides[i]]"
                :alt=' "EcoCharge – " + t(screen.title) + ", " + t("Bild") + " " + (slides[i] + 1)'
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </Transition>
          </div>
          <figcaption v-if="screen.images.length > 1">
            <GalleryPicker v-model="slides[i]" :count="screen.images.length" />
          </figcaption>
        </figure>
      </section>
    </div>
  </dialog>
</template>
