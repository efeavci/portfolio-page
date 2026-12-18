<script setup>
import { t } from "../composables/useLocale.js";
import { onMounted, ref } from "vue";
import EcoChargeDialog from "./EcoChargeDialog.vue";
import MonitoringDialog from "./MonitoringDialog.vue";
import CaseStudyDialog from "./CaseStudyDialog.vue";
import { hotChapters, hotTools } from "../data/hotchilli.js";
import { kiChapters, kiTools } from "../data/ki.js";
import { sbcChapters, sbcTools } from "../data/sbc.js";
import { ecochargeCover, ecochargeTools } from "../data/ecocharge.js";
import { monitoringCover, monitorTools } from "../data/monitoring.js";

const ecoDialog = ref(null);
const ecoTrigger = ref(null);
const monitorDialog = ref(null);
const monitorTrigger = ref(null);
const hotDialog = ref(null);
const hotTrigger = ref(null);
const kiDialog = ref(null);
const kiTrigger = ref(null);
const sbcDialog = ref(null);
const sbcTrigger = ref(null);

const openEcoCharge = () => ecoDialog.value.open(ecoTrigger.value);
const openMonitoring = () => monitorDialog.value.open(monitorTrigger.value);
const openHotChilli = () => hotDialog.value.open(hotTrigger.value);
const openKi = () => kiDialog.value.open(kiTrigger.value);
const openSbc = () => sbcDialog.value.open(sbcTrigger.value);

// Ein Klick auf die Karte öffnet das Projekt, ausser er trifft einen Link oder Button.
const waveBars = [8, 14, 22, 12, 30, 18, 38, 26, 16, 34, 44, 28, 20, 36, 24, 14, 30, 40, 22, 12, 26, 18, 10, 6];

const fromCard = (event, openFn) => {
  if (!event.target.closest("a, button")) openFn();
};

onMounted(() => {
  if (location.hash === "#ecocharge-details") openEcoCharge();
  if (location.hash === "#monitoring-details") openMonitoring();
  if (location.hash === "#hotchilli-details") openHotChilli();
  if (location.hash === "#ki-details") openKi();
  if (location.hash === "#sbc-details") openSbc();
});
</script>

<template>
  <section class="section projects" id="work">
    <header class="section-heading">
      <p class="eyebrow">{{ t("PROJEKTE") }}</p>
      <h2>{{ t("Meine Projekte") }}</h2>
    </header>

    <div class="projects-grid">
      <article class="project-card" @click="fromCard($event, openKi)">
        <div class="project-image ki-cover" role="img" :aria-label='t("KI-Sprachassistent: Spracherkennung, Sprachmodell und Sprachausgabe")'>
          <div class="ki-brand">
            <span>{{ t("KI · AUTOMATISIERUNG") }}</span>
            <svg class="ki-wave" viewBox="0 0 240 48" aria-hidden="true">
              <rect v-for="(h, i) in waveBars" :key="i" :x="i * 10 + 2" :y="24 - h / 2" width="5" :height="h" rx="2.5" />
            </svg>
            <ol class="ki-flow" aria-hidden="true"><li>Whisper</li><li>Ollama</li><li>ElevenLabs</li></ol>
          </div>
        </div>
        <div class="project-content">
          <p class="meta">{{ t("KI · AUTOMATISIERUNG · 3CX") }}</p>
          <h3>{{ t("KI & Automatisierung") }}</h3>
          <p>{{ t("Eigenständig umgesetzte KI-Lösungen bei Keystone-SDA: ein Sprachassistent in der 3CX-Telefonanlage, ein Assistent im Intranet und automatisierte Support- und HR-Abläufe.") }}</p>
          <div class="tags"><span v-for="tool in kiTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="kiTrigger" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openKi">{{ t("Projekt ansehen →") }}</button>
          </div>
        </div>
      </article>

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
      <article class="project-card" @click="fromCard($event, openSbc)">
        <div class="project-image sbc-cover" role="img" :aria-label='t("Schema: IP-Telefone am Standort, Raspberry Pi mit 3CX SBC und zentrale 3CX-Telefonanlage")'>
          <svg class="sbc-diagram" viewBox="0 0 320 150" aria-hidden="true">
            <g class="sbc-link"><path d="M88 75h52M200 75h44" /><path class="sbc-tunnel" d="M200 75h44" /></g>
            <g class="sbc-node"><rect x="16" y="45" width="72" height="60" rx="10" /><text x="52" y="72">{{ t("Telefone") }}</text><text class="sbc-sub" x="52" y="89">SIP</text></g>
            <g class="sbc-node sbc-pi"><rect x="140" y="38" width="60" height="74" rx="8" /><circle cx="152" cy="50" r="2.5" /><circle cx="188" cy="50" r="2.5" /><circle cx="152" cy="100" r="2.5" /><circle cx="188" cy="100" r="2.5" /><text x="170" y="74">Pi</text><text class="sbc-sub" x="170" y="89">SBC</text></g>
            <g class="sbc-node"><rect x="244" y="45" width="60" height="60" rx="10" /><text x="274" y="72">3CX</text><text class="sbc-sub" x="274" y="89">PBX</text></g>
            <text class="sbc-caption" x="222" y="64">{{ t("Tunnel") }}</text>
          </svg>
        </div>
        <div class="project-content">
          <p class="meta">{{ t("VOIP · NETZWERK") }}</p>
          <h3>{{ t("3CX SBC auf Raspberry Pi") }}</h3>
          <p>{{ t("Session Border Controller auf Raspberry Pis, die die IP-Telefone an den Standorten von Keystone-SDA mit der zentralen 3CX-Telefonanlage verbinden – selbst aufgesetzt und konfiguriert.") }}</p>
          <div class="tags"><span v-for="tool in sbcTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="sbcTrigger" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openSbc">{{ t("Projekt ansehen →") }}</button>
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
    <CaseStudyDialog
      ref="kiDialog"
      dialog-id="ki-details"
      title="KI & Automatisierung"
      label="KI · AUTOMATISIERUNG · EIGENSTÄNDIG UMGESETZT"
      :notes='["Keystone-SDA · Internes Projekt – keine öffentliche Demo"]'
      :tools="kiTools"
      :chapters="kiChapters"
      accent="#8fb8ff"
      light-accent="#2456a6"
    />
    <CaseStudyDialog
      ref="sbcDialog"
      dialog-id="sbc-details"
      title="3CX SBC auf Raspberry Pi"
      label="VOIP · NETZWERK · SYSTEMTECHNIK"
      :notes='["Keystone-SDA · Infrastrukturprojekt – keine öffentliche Demo"]'
      :tools="sbcTools"
      :chapters="sbcChapters"
      accent="#7fd3c4"
      light-accent="#1d6b5e"
    />
    <CaseStudyDialog
      ref="hotDialog"
      dialog-id="hotchilli-details"
      title="Hot Chilli Pepper"
      label="WEBSITE · GASTRONOMIE"
      :notes='["Restaurant-Website Ostermundigen · 18. November 2026 · Live, in Weiterentwicklung"]'
      :link='{ href: "https://hotchillipepper.ch/", label: "Website besuchen ↗" }'
      :tools="hotTools"
      :chapters="hotChapters"
      accent="#d8b56c"
      light-accent="#85591e"
    />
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
.ki-cover { background: radial-gradient(circle at 80% 20%, #1d3f7a 0%, transparent 55%), linear-gradient(135deg, #0b1220, #070a10); color: #e7efff; padding: 28px; }
.ki-brand { display: flex; flex-direction: column; justify-content: center; gap: 18px; width: 100%; height: 100%; border: 1px solid rgba(143,184,255,.22); padding: clamp(18px, 4vw, 34px); }
.ki-brand > span { color: #8fb8ff; font: 500 10px/1.4 var(--mono); letter-spacing: .2em; }
.ki-wave { width: 100%; max-width: 280px; height: auto; fill: #4f8cff; }
.ki-wave rect:nth-child(3n) { fill: #8fb8ff; }
.ki-flow { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 0; padding: 0; font: 500 11px/1 var(--mono); }
.ki-flow li { padding: 6px 9px; border: 1px solid rgba(143,184,255,.3); border-radius: 6px; color: #cfe0ff; background: rgba(79,140,255,.08); }
.ki-flow li + li::before { content: "→ "; color: #4f8cff; }
.sbc-cover { background: radial-gradient(circle at 20% 80%, #123c36 0%, transparent 55%), linear-gradient(135deg, #0a1514, #070b0b); padding: 18px; }
.sbc-diagram { width: 100%; max-width: 420px; height: auto; font-family: var(--mono); }
.sbc-node rect { fill: #0f2421; stroke: #3f8f80; stroke-width: 1.2; }
.sbc-pi rect { fill: #13312c; stroke: #7fd3c4; }
.sbc-pi circle { fill: #3f8f80; }
.sbc-node text { fill: #dff7f1; font-size: 12px; font-weight: 600; text-anchor: middle; }
.sbc-node .sbc-sub, .sbc-caption { fill: #7fd3c4; font-size: 9px; font-weight: 500; letter-spacing: .08em; text-anchor: middle; }
.sbc-link path { stroke: #3f8f80; stroke-width: 1.5; fill: none; }
.sbc-link .sbc-tunnel { stroke: #7fd3c4; stroke-width: 3; stroke-dasharray: 6 6; animation: sbc-flow 1.6s linear infinite; }
@keyframes sbc-flow { to { stroke-dashoffset: -24; } }
@media (prefers-reduced-motion: reduce) { .sbc-link .sbc-tunnel { animation: none; } }
:global([data-theme="light"] .ki-cover), :global([data-theme="light"] .sbc-cover) { filter: none; }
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
/* Fünf Projekte: auf breiten Bildschirmen 3 + 2 (zentriert), auf mittleren 2 + 2 + 1 (zentriert). */
@media (min-width: 1121px) {
  .projects-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .project-card { grid-column: span 2; }
  .project-card:nth-child(3n + 1):nth-last-child(2) { grid-column: 2 / span 2; }
  .project-card:nth-child(3n + 1):last-child { grid-column: 3 / span 2; }
  .project-content { padding: 26px; }
  .project-content h3 { font-size: 26px; }
  .hotchilli-brand strong { font-size: clamp(28px, 2.6vw, 42px); }
}
@media (min-width: 901px) and (max-width: 1120px) {
  .project-card:nth-child(odd):last-child { grid-column: 1 / -1; justify-self: center; width: calc(50% - 9px); }
}
@media (max-width: 600px) {
  .ki-cover, .sbc-cover { padding: 12px; }
  .ki-brand { gap: 12px; padding: 14px; }
  .hotchilli-cover { padding: 12px; aspect-ratio: auto; min-height: 180px; }
  .hotchilli-brand { padding: 14px; }
  .hotchilli-brand strong { font-size: clamp(24px, 7vw, 38px); margin-top: 10px; }
  .hotchilli-brand small { margin-top: 10px; }
  .project-actions { gap: 4px 16px; }
}
</style>
