<script setup>
import { t } from "../composables/useLocale.js";
import { onMounted, ref } from "vue";
import EcoChargeDialog from "./EcoChargeDialog.vue";
import MonitoringDialog from "./MonitoringDialog.vue";
import CaseStudyDialog from "./CaseStudyDialog.vue";
import { hotChapters, hotTools } from "../data/hotchilli.js";
import hotchilliLogo from "../../assets/images/hotchilli/logo.webp";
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
        <div class="project-image ki-cover" role="img" :aria-label='t("Logos von Ollama und ElevenLabs")'>
          <div class="ki-logos" aria-hidden="true">
            <figure><svg viewBox="0 0 24 24"><path d="M16.361 10.26a.894.894 0 0 0-.558.47l-.072.148.001.207c0 .193.004.217.059.353.076.193.152.312.291.448.24.238.51.3.872.205a.86.86 0 0 0 .517-.436.752.752 0 0 0 .08-.498c-.064-.453-.33-.782-.724-.897a1.06 1.06 0 0 0-.466 0zm-9.203.005c-.305.096-.533.32-.65.639a1.187 1.187 0 0 0-.06.52c.057.309.31.59.598.667.362.095.632.033.872-.205.14-.136.215-.255.291-.448.055-.136.059-.16.059-.353l.001-.207-.072-.148a.894.894 0 0 0-.565-.472 1.02 1.02 0 0 0-.474.007Zm4.184 2c-.131.071-.223.25-.195.383.031.143.157.288.353.407.105.063.112.072.117.136.004.038-.01.146-.029.243-.02.094-.036.194-.036.222.002.074.07.195.143.253.064.052.076.054.255.059.164.005.198.001.264-.03.169-.082.212-.234.15-.525-.052-.243-.042-.28.087-.355.137-.08.281-.219.324-.314a.365.365 0 0 0-.175-.48.394.394 0 0 0-.181-.033c-.126 0-.207.03-.355.124l-.085.053-.053-.032c-.219-.13-.259-.145-.391-.143a.396.396 0 0 0-.193.032zm.39-2.195c-.373.036-.475.05-.654.086-.291.06-.68.195-.951.328-.94.46-1.589 1.226-1.787 2.114-.04.176-.045.234-.045.53 0 .294.005.357.043.524.264 1.16 1.332 2.017 2.714 2.173.3.033 1.596.033 1.896 0 1.11-.125 2.064-.727 2.493-1.571.114-.226.169-.372.22-.602.039-.167.044-.23.044-.523 0-.297-.005-.355-.045-.531-.288-1.29-1.539-2.304-3.072-2.497a6.873 6.873 0 0 0-.855-.031zm.645.937a3.283 3.283 0 0 1 1.44.514c.223.148.537.458.671.662.166.251.26.508.303.82.02.143.01.251-.043.482-.08.345-.332.705-.672.957a3.115 3.115 0 0 1-.689.348c-.382.122-.632.144-1.525.138-.582-.006-.686-.01-.853-.042-.57-.107-1.022-.334-1.35-.68-.264-.28-.385-.535-.45-.946-.03-.192.025-.509.137-.776.136-.326.488-.73.836-.963.403-.269.934-.46 1.422-.512.187-.02.586-.02.773-.002zm-5.503-11a1.653 1.653 0 0 0-.683.298C5.617.74 5.173 1.666 4.985 2.819c-.07.436-.119 1.04-.119 1.503 0 .544.064 1.24.155 1.721.02.107.031.202.023.208a8.12 8.12 0 0 1-.187.152 5.324 5.324 0 0 0-.949 1.02 5.49 5.49 0 0 0-.94 2.339 6.625 6.625 0 0 0-.023 1.357c.091.78.325 1.438.727 2.04l.13.195-.037.064c-.269.452-.498 1.105-.605 1.732-.084.496-.095.629-.095 1.294 0 .67.009.803.088 1.266.095.555.288 1.143.503 1.534.071.128.243.393.264.407.007.003-.014.067-.046.141a7.405 7.405 0 0 0-.548 1.873c-.062.417-.071.552-.071.991 0 .56.031.832.148 1.279L3.42 24h1.478l-.05-.091c-.297-.552-.325-1.575-.068-2.597.117-.472.25-.819.498-1.296l.148-.29v-.177c0-.165-.003-.184-.057-.293a.915.915 0 0 0-.194-.25 1.74 1.74 0 0 1-.385-.543c-.424-.92-.506-2.286-.208-3.451.124-.486.329-.918.544-1.154a.787.787 0 0 0 .223-.531c0-.195-.07-.355-.224-.522a3.136 3.136 0 0 1-.817-1.729c-.14-.96.114-2.005.69-2.834.563-.814 1.353-1.336 2.237-1.475.199-.033.57-.028.776.01.226.04.367.028.512-.041.179-.085.268-.19.374-.431.093-.215.165-.333.36-.576.234-.29.46-.489.822-.729.413-.27.884-.467 1.352-.561.17-.035.25-.04.569-.04.319 0 .398.005.569.04a4.07 4.07 0 0 1 1.914.997c.117.109.398.457.488.602.034.057.095.177.132.267.105.241.195.346.374.43.14.068.286.082.503.045.343-.058.607-.053.943.016 1.144.23 2.14 1.173 2.581 2.437.385 1.108.276 2.267-.296 3.153-.097.15-.193.27-.333.419-.301.322-.301.722-.001 1.053.493.539.801 1.866.708 3.036-.062.772-.26 1.463-.533 1.854a2.096 2.096 0 0 1-.224.258.916.916 0 0 0-.194.25c-.054.109-.057.128-.057.293v.178l.148.29c.248.476.38.823.498 1.295.253 1.008.231 2.01-.059 2.581a.845.845 0 0 0-.044.098c0 .006.329.009.732.009h.73l.02-.074.036-.134c.019-.076.057-.3.088-.516.029-.217.029-1.016 0-1.258-.11-.875-.295-1.57-.597-2.226-.032-.074-.053-.138-.046-.141.008-.005.057-.074.108-.152.376-.569.607-1.284.724-2.228.031-.26.031-1.378 0-1.628-.083-.645-.182-1.082-.348-1.525a6.083 6.083 0 0 0-.329-.7l-.038-.064.131-.194c.402-.604.636-1.262.727-2.04a6.625 6.625 0 0 0-.024-1.358 5.512 5.512 0 0 0-.939-2.339 5.325 5.325 0 0 0-.95-1.02 8.097 8.097 0 0 1-.186-.152.692.692 0 0 1 .023-.208c.208-1.087.201-2.443-.017-3.503-.19-.924-.535-1.658-.98-2.082-.354-.338-.716-.482-1.15-.455-.996.059-1.8 1.205-2.116 3.01a6.805 6.805 0 0 0-.097.726c0 .036-.007.066-.015.066a.96.96 0 0 1-.149-.078A4.857 4.857 0 0 0 12 3.03c-.832 0-1.687.243-2.456.698a.958.958 0 0 1-.148.078c-.008 0-.015-.03-.015-.066a6.71 6.71 0 0 0-.097-.725C8.997 1.392 8.337.319 7.46.048a2.096 2.096 0 0 0-.585-.041Zm.293 1.402c.248.197.523.759.682 1.388.03.113.06.244.069.292.007.047.026.152.041.233.067.365.098.76.102 1.24l.002.475-.12.175-.118.178h-.278c-.324 0-.646.041-.954.124l-.238.06c-.033.007-.038-.003-.057-.144a8.438 8.438 0 0 1 .016-2.323c.124-.788.413-1.501.696-1.711.067-.05.079-.049.157.013zm9.825-.012c.17.126.358.46.498.888.28.854.36 2.028.212 3.145-.019.14-.024.151-.057.144l-.238-.06a3.693 3.693 0 0 0-.954-.124h-.278l-.119-.178-.119-.175.002-.474c.004-.669.066-1.19.214-1.772.157-.623.434-1.185.68-1.382.078-.062.09-.063.159-.012z" /></svg><figcaption>Ollama</figcaption></figure>
            <span class="ki-plus">+</span>
            <figure><svg viewBox="0 0 24 24"><path d="M4.6035 0v24h4.9317V0zm9.8613 0v24h4.9317V0z" /></svg><figcaption>ElevenLabs</figcaption></figure>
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
        <div class="project-image hotchilli-cover">
          <img :src="hotchilliLogo" alt="Hot Chilli Pepper Logo" loading="lazy" decoding="async" />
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
    />
    <CaseStudyDialog
      ref="sbcDialog"
      dialog-id="sbc-details"
      title="3CX SBC auf Raspberry Pi"
      label="VOIP · NETZWERK · SYSTEMTECHNIK"
      :notes='["Keystone-SDA · Infrastrukturprojekt – keine öffentliche Demo"]'
      :tools="sbcTools"
      :chapters="sbcChapters"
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
    />
  </section>
</template>

<style scoped>
.projects-grid { align-items: stretch; }
.project-card { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
.project-image { flex: none; height: auto; aspect-ratio: 16 / 9; }
.project-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.monitor-cover { background: #15252b; }
.hotchilli-cover { background: radial-gradient(circle at 70% 30%, #3a1810 0%, transparent 60%), linear-gradient(135deg, #15100d, #0b0a09); padding: clamp(20px, 5vw, 48px); }
.project-image.hotchilli-cover img { width: min(88%, 380px); height: auto; object-fit: contain; }
.ki-cover { background: radial-gradient(circle at 50% 30%, #1b2740 0%, transparent 60%), linear-gradient(135deg, #0d1117, #07090c); }
.ki-logos { display: flex; align-items: center; justify-content: center; gap: clamp(18px, 4vw, 40px); color: #f4f6fb; }
.ki-logos figure { display: grid; justify-items: center; gap: 12px; margin: 0; }
.ki-logos svg { width: clamp(52px, 7vw, 76px); height: auto; fill: currentColor; }
.ki-logos figcaption { font: 500 11px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: #aab3c5; }
.ki-plus { font: 300 28px/1 var(--sans); color: #5d6b85; margin-top: -24px; }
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
  }
@media (min-width: 901px) and (max-width: 1120px) {
  .project-card:nth-child(odd):last-child { grid-column: 1 / -1; justify-self: center; width: calc(50% - 9px); }
}
@media (max-width: 600px) {
  .sbc-cover { padding: 12px; }
        .project-actions { gap: 4px 16px; }
}
</style>
