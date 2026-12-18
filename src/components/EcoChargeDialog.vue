<script setup>
import { t } from "../composables/useLocale.js";
import { onBeforeUnmount, ref } from "vue";
import { ecochargeScreens as screens, ecochargeTools } from "../data/ecocharge.js";
import { prefersReducedMotion, useProjectDialog } from "../composables/useProjectDialog.js";
import { useChapterNav } from "../composables/useChapterNav.js";

const active = ref(0);
const slide = ref(0);
let timer;
let manual = false;

function stopTimer() {
  clearInterval(timer);
}

function selectScreen(index) {
  stopTimer();
  active.value = index;
  slide.value = 0;
  const count = screens[index].images.length;
  if (count > 1 && !manual && !prefersReducedMotion()) {
    timer = setInterval(() => {
      slide.value = (slide.value + 1) % count;
    }, 3000);
  }
}

function step(index, direction) {
  if (active.value !== index) selectScreen(index);
  manual = true;
  stopTimer();
  const count = screens[index].images.length;
  slide.value = (slide.value + direction + count) % count;
}

const shownSlide = (index) => (active.value === index ? slide.value : 0);

const { dialog, open, close, handleClosed } = useProjectDialog({
  hash: "ecocharge-details",
  onOpen() {
    manual = false;
    selectScreen(0);
  },
  onClosed: stopTimer,
});
const { scroller, nav, jump, sync } = useChapterNav(active, selectScreen);

onBeforeUnmount(stopTimer);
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
                :key="screen.images[shownSlide(i)]"
                :src="screen.images[shownSlide(i)]"
                :alt=' "EcoCharge – " + t(screen.title) + ", " + t("Bild") + " " + (shownSlide(i) + 1)'
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </Transition>
          </div>
          <figcaption v-if="screen.images.length > 1">
            <div class="gallery-controls">
              <button class="arrow" type="button" :aria-label='t("Vorheriges Bild")' @click="step(i, -1)">‹</button>
              <span>{{ shownSlide(i) + 1 }} / {{ screen.images.length }}</span>
              <button class="arrow" type="button" :aria-label='t("Nächstes Bild")' @click="step(i, 1)">›</button>
            </div>
          </figcaption>
        </figure>
      </section>
    </div>
  </dialog>
</template>
