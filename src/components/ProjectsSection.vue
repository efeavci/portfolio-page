<script setup>
import { t } from "../composables/useLocale.js";
import { onMounted, ref } from "vue";
import EcoChargeDialog from "./EcoChargeDialog.vue";
import MonitoringDialog from "./MonitoringDialog.vue";
import HotChilliDialog from "./HotChilliDialog.vue";
import { hotTools } from "../data/hotchilli.js";
import { ecochargeCover, ecochargeTools } from "../data/ecocharge.js";
import { monitoringCover, monitorTools } from "../data/monitoring.js";

const ecoDialog = ref(null);
const ecoTrigger = ref(null);
const monitorDialog = ref(null);
const monitorTrigger = ref(null);
const hotDialog = ref(null);
const hotTrigger = ref(null);

const openEcoCharge = () => ecoDialog.value.open(ecoTrigger.value);
const openMonitoring = () => monitorDialog.value.open(monitorTrigger.value);
const openHotChilli = () => hotDialog.value.open(hotTrigger.value);

// Ein Klick auf die Karte öffnet das Projekt, ausser er trifft einen Link oder Button.
const fromCard = (event, openFn) => {
  if (!event.target.closest("a, button")) openFn();
};

onMounted(() => {
  if (location.hash === "#ecocharge-details") openEcoCharge();
  if (location.hash === "#monitoring-details") openMonitoring();
  if (location.hash === "#hotchilli-details") openHotChilli();
});
</script>

<template>
  <section class="section projects" id="work">
    <header class="section-heading">
      <p class="eyebrow">{{ t("PROJEKTE") }}</p>
      <h2>{{ t("Meine Projekte") }}</h2>
    </header>

    <div class="projects-grid">
      <article class="project-card" @click="fromCard($event, openEcoCharge)">
        <div class="project-image">
          <img :src="ecochargeCover" :alt='t("EcoCharge – Smart-Charging-Webapplikation")' loading="lazy" decoding="async" />
        </div>
        <div class="project-content">
          <p class="meta">{{ t("PWA · SMART CHARGING") }}</p>
          <h3>EcoCharge</h3>
          <p>{{ t("Eine Web-App, die Ladezeiten für Elektroautos anhand von Strompreisen, Solarertrag und individuellen Einstellungen plant.") }}</p>
          <div class="tags">
            <span v-for="tool in ecochargeTools" :key="tool">{{ tool }}</span>
          </div>
          <div class="project-actions">
            <button ref="ecoTrigger" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openEcoCharge">
              {{ t("Projekt ansehen →") }}
            </button>
            <a class="project-link" href="https://ecocharge.free.nf/login.php" target="_blank" rel="noopener noreferrer"
              >{{ t("Live Demo ↗") }}</a
            >
          </div>
        </div>
      </article>

      <article class="project-card" @click="fromCard($event, openMonitoring)">
        <div class="project-image monitor-cover">
          <img
            :src="monitoringCover"
            :alt='t("Titelbild des Keystone SDA Monitoring Dashboards")'
            loading="lazy"
            decoding="async"
            draggable="false"
            @contextmenu.prevent
          />
        </div>
        <div class="project-content">
          <p class="meta">{{ t("BUSINESS INTELLIGENCE · MONITORING") }}</p>
          <h3>Monitoring</h3>
          <p>{{ t("Eine interne Business-Intelligence-Plattform für Keystone-SDA, die zeigt, welche Nachrichten und Bilder von Medienkunden genutzt werden, und Veränderungen der Nachfrage sichtbar macht.") }}</p>
          <div class="tags">
            <span v-for="tool in monitorTools" :key="tool">{{ tool }}</span>
          </div>
          <div class="project-actions">
            <button ref="monitorTrigger" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openMonitoring">
              {{ t("Projekt ansehen →") }}
            </button>
          </div>
        </div>
      </article>
      <article class="project-card" @click="fromCard($event, openHotChilli)">
        <div class="project-image hotchilli-cover" role="img" :aria-label='t("Hot Chilli Pepper – Restaurant-Website")'>
          <div class="hotchilli-brand"><span>{{ t("RESTAURANT · OSTERMUNDIGEN") }}</span><strong>HOT CHILLI<br/>PEPPER<span>.</span></strong><small>FOOD · FLAVOUR · FIRE</small></div>
        </div>
        <div class="project-content">
          <p class="meta">{{ t("WEBSITE · GASTRONOMIE") }}</p>
          <h3>Hot Chilli Pepper</h3>
          <p>{{ t("Eine responsive Restaurant-Website mit Speisekarte, Öffnungszeiten und direkter Kontaktmöglichkeit. Ohne CMS oder Framework umgesetzt.") }}</p>
          <div class="tags"><span v-for="tool in hotTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="hotTrigger" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openHotChilli">{{ t("Projekt ansehen →") }}</button>
            <a class="project-link" href="https://hotchillipepper.ch/" target="_blank" rel="noopener noreferrer">{{ t("Live Demo ↗") }}</a>
          </div>
        </div>
      </article>
    </div>

    <EcoChargeDialog ref="ecoDialog" />
    <MonitoringDialog ref="monitorDialog" />
    <HotChilliDialog ref="hotDialog" />
  </section>
</template>

<style scoped>
.projects-grid { align-items: stretch; }
.project-card { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
.project-image { flex: none; height: auto; aspect-ratio: 16 / 9; }
.project-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.monitor-cover { background: #15252b; }
.hotchilli-cover { background: radial-gradient(circle at 75% 25%, #58291a 0%, transparent 50%), linear-gradient(135deg, #17100c, #0b0a09); color: #f5efe4; padding: 28px; }
.hotchilli-brand { display: flex; flex-direction: column; justify-content: center; width: 100%; height: 100%; border: 1px solid rgba(216,181,108,.25); padding: clamp(18px, 4vw, 34px); }
.hotchilli-brand > span { color: #d8b56c; font-size: 10px; letter-spacing: .2em; }
.hotchilli-brand strong { margin-top: 20px; font-size: clamp(29px, 3.5vw, 49px); line-height: .98; letter-spacing: -.055em; }
.hotchilli-brand strong span { color: #c9472f; }
.hotchilli-brand small { margin-top: 20px; color: #d8b56c; letter-spacing: .22em; font-size: 10px; }
.project-content { display: flex; flex: 1; flex-direction: column; align-items: flex-start; }
.project-content .tags { margin-bottom: 18px; }
.project-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 24px; margin-top: auto; }
.project-link { margin-top: 0; padding-block: 5px; }
.project-link:hover { text-decoration: underline; }
.open-project { background: none; border: 0; cursor: pointer; font-family: inherit; }

@supports (grid-template-rows: subgrid) {
@media (min-width: 901px) {
  .projects-grid .project-card { display: grid; grid-row: span 6; grid-template-rows: subgrid; row-gap: 0; }
  .projects-grid .project-content { display: grid; grid-row: span 5; grid-template-rows: subgrid; row-gap: 0; }
  .projects-grid .project-content > * { align-self: start; }
  .projects-grid .project-actions { margin-top: 0; }
}
}
.project-link { min-height: 44px; display: inline-flex; align-items: center; }
@media (max-width: 600px) {
  .hotchilli-cover { padding: 12px; aspect-ratio: auto; min-height: 180px; }
  .hotchilli-brand { padding: 14px; }
  .hotchilli-brand strong { font-size: clamp(24px, 7vw, 38px); margin-top: 10px; }
  .hotchilli-brand small { margin-top: 10px; }
  .project-actions { gap: 4px 16px; }
}
</style>
