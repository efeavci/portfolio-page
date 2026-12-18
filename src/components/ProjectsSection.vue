<script setup>
import { t } from "../composables/useLocale.js";
import { onMounted, onBeforeUnmount, ref } from "vue";
import EcoChargeDialog from "./EcoChargeDialog.vue";
import MonitoringDialog from "./MonitoringDialog.vue";
import CaseStudyDialog from "./CaseStudyDialog.vue";
import { hotChapters, hotTools } from "../data/hotchilli.js";
import hotchilliLogo from "../../assets/images/hotchilli/logo.webp";
import { kiChapters, kiTools } from "../data/ki.js";
import { sbcChapters, sbcTools } from "../data/sbc.js";
import { gwsChapters, gwsTools } from "../data/gws.js";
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
const gwsDialog = ref(null);
const gwsTrigger = ref(null);

const openEcoCharge = () => ecoDialog.value.open(ecoTrigger.value);
const openMonitoring = () => monitorDialog.value.open(monitorTrigger.value);
const openHotChilli = () => hotDialog.value.open(hotTrigger.value);
const openKi = () => kiDialog.value.open(kiTrigger.value);
const openSbc = () => sbcDialog.value.open(sbcTrigger.value);
const openGws = () => gwsDialog.value.open(gwsTrigger.value);

// Ein Klick auf die Karte öffnet das Projekt, ausser er trifft einen Link oder Button.
const fromCard = (event, openFn) => {
  if (!event.target.closest("a, button")) openFn();
};

const filters = ["Alle", "KI", "Web", "Infrastruktur"];
const filter = ref("Alle");
const destinations = {
  "#ki-details": openKi,
  "#sbc-details": openSbc,
  "#gws-details": openGws,
  "#monitoring-details": openMonitoring,
  "#ecocharge-details": openEcoCharge,
  "#hotchilli-details": openHotChilli,
};
function openFromURL() {
  const show = destinations[location.hash];
  if (show) {
    filter.value = "Alle";
    show();
  }
}
onMounted(() => {
  openFromURL();
  window.addEventListener("hashchange", openFromURL);
});
onBeforeUnmount(() => window.removeEventListener("hashchange", openFromURL));
</script>

<template>
  <section class="section projects" id="work">
    <header class="section-heading">
      <p class="eyebrow">{{ t("PROJEKTE") }}</p>
      <h2>{{ t("Meine Projekte") }}</h2>
    </header>

    <div class="project-filters" role="group" :aria-label="t('Projekte filtern')">
      <button v-for="name in filters" :key="name" type="button" :aria-pressed="filter === name" @click="filter = name">{{ t(name) }}</button>
    </div>
    <div class="projects-grid" :class="{ filtered: filter !== 'Alle' }">
      <article class="project-card" @click="fromCard($event, openKi)" v-show="filter === 'Alle' || filter === 'KI'">
        <div class="project-image ki-cover" role="img" :aria-label='t("Logo von Ollama")'>
          <div class="ki-logos" aria-hidden="true">
            <figure><svg viewBox="0 0 24 24"><path d="M16.361 10.26a.894.894 0 0 0-.558.47l-.072.148.001.207c0 .193.004.217.059.353.076.193.152.312.291.448.24.238.51.3.872.205a.86.86 0 0 0 .517-.436.752.752 0 0 0 .08-.498c-.064-.453-.33-.782-.724-.897a1.06 1.06 0 0 0-.466 0zm-9.203.005c-.305.096-.533.32-.65.639a1.187 1.187 0 0 0-.06.52c.057.309.31.59.598.667.362.095.632.033.872-.205.14-.136.215-.255.291-.448.055-.136.059-.16.059-.353l.001-.207-.072-.148a.894.894 0 0 0-.565-.472 1.02 1.02 0 0 0-.474.007Zm4.184 2c-.131.071-.223.25-.195.383.031.143.157.288.353.407.105.063.112.072.117.136.004.038-.01.146-.029.243-.02.094-.036.194-.036.222.002.074.07.195.143.253.064.052.076.054.255.059.164.005.198.001.264-.03.169-.082.212-.234.15-.525-.052-.243-.042-.28.087-.355.137-.08.281-.219.324-.314a.365.365 0 0 0-.175-.48.394.394 0 0 0-.181-.033c-.126 0-.207.03-.355.124l-.085.053-.053-.032c-.219-.13-.259-.145-.391-.143a.396.396 0 0 0-.193.032zm.39-2.195c-.373.036-.475.05-.654.086-.291.06-.68.195-.951.328-.94.46-1.589 1.226-1.787 2.114-.04.176-.045.234-.045.53 0 .294.005.357.043.524.264 1.16 1.332 2.017 2.714 2.173.3.033 1.596.033 1.896 0 1.11-.125 2.064-.727 2.493-1.571.114-.226.169-.372.22-.602.039-.167.044-.23.044-.523 0-.297-.005-.355-.045-.531-.288-1.29-1.539-2.304-3.072-2.497a6.873 6.873 0 0 0-.855-.031zm.645.937a3.283 3.283 0 0 1 1.44.514c.223.148.537.458.671.662.166.251.26.508.303.82.02.143.01.251-.043.482-.08.345-.332.705-.672.957a3.115 3.115 0 0 1-.689.348c-.382.122-.632.144-1.525.138-.582-.006-.686-.01-.853-.042-.57-.107-1.022-.334-1.35-.68-.264-.28-.385-.535-.45-.946-.03-.192.025-.509.137-.776.136-.326.488-.73.836-.963.403-.269.934-.46 1.422-.512.187-.02.586-.02.773-.002zm-5.503-11a1.653 1.653 0 0 0-.683.298C5.617.74 5.173 1.666 4.985 2.819c-.07.436-.119 1.04-.119 1.503 0 .544.064 1.24.155 1.721.02.107.031.202.023.208a8.12 8.12 0 0 1-.187.152 5.324 5.324 0 0 0-.949 1.02 5.49 5.49 0 0 0-.94 2.339 6.625 6.625 0 0 0-.023 1.357c.091.78.325 1.438.727 2.04l.13.195-.037.064c-.269.452-.498 1.105-.605 1.732-.084.496-.095.629-.095 1.294 0 .67.009.803.088 1.266.095.555.288 1.143.503 1.534.071.128.243.393.264.407.007.003-.014.067-.046.141a7.405 7.405 0 0 0-.548 1.873c-.062.417-.071.552-.071.991 0 .56.031.832.148 1.279L3.42 24h1.478l-.05-.091c-.297-.552-.325-1.575-.068-2.597.117-.472.25-.819.498-1.296l.148-.29v-.177c0-.165-.003-.184-.057-.293a.915.915 0 0 0-.194-.25 1.74 1.74 0 0 1-.385-.543c-.424-.92-.506-2.286-.208-3.451.124-.486.329-.918.544-1.154a.787.787 0 0 0 .223-.531c0-.195-.07-.355-.224-.522a3.136 3.136 0 0 1-.817-1.729c-.14-.96.114-2.005.69-2.834.563-.814 1.353-1.336 2.237-1.475.199-.033.57-.028.776.01.226.04.367.028.512-.041.179-.085.268-.19.374-.431.093-.215.165-.333.36-.576.234-.29.46-.489.822-.729.413-.27.884-.467 1.352-.561.17-.035.25-.04.569-.04.319 0 .398.005.569.04a4.07 4.07 0 0 1 1.914.997c.117.109.398.457.488.602.034.057.095.177.132.267.105.241.195.346.374.43.14.068.286.082.503.045.343-.058.607-.053.943.016 1.144.23 2.14 1.173 2.581 2.437.385 1.108.276 2.267-.296 3.153-.097.15-.193.27-.333.419-.301.322-.301.722-.001 1.053.493.539.801 1.866.708 3.036-.062.772-.26 1.463-.533 1.854a2.096 2.096 0 0 1-.224.258.916.916 0 0 0-.194.25c-.054.109-.057.128-.057.293v.178l.148.29c.248.476.38.823.498 1.295.253 1.008.231 2.01-.059 2.581a.845.845 0 0 0-.044.098c0 .006.329.009.732.009h.73l.02-.074.036-.134c.019-.076.057-.3.088-.516.029-.217.029-1.016 0-1.258-.11-.875-.295-1.57-.597-2.226-.032-.074-.053-.138-.046-.141.008-.005.057-.074.108-.152.376-.569.607-1.284.724-2.228.031-.26.031-1.378 0-1.628-.083-.645-.182-1.082-.348-1.525a6.083 6.083 0 0 0-.329-.7l-.038-.064.131-.194c.402-.604.636-1.262.727-2.04a6.625 6.625 0 0 0-.024-1.358 5.512 5.512 0 0 0-.939-2.339 5.325 5.325 0 0 0-.95-1.02 8.097 8.097 0 0 1-.186-.152.692.692 0 0 1 .023-.208c.208-1.087.201-2.443-.017-3.503-.19-.924-.535-1.658-.98-2.082-.354-.338-.716-.482-1.15-.455-.996.059-1.8 1.205-2.116 3.01a6.805 6.805 0 0 0-.097.726c0 .036-.007.066-.015.066a.96.96 0 0 1-.149-.078A4.857 4.857 0 0 0 12 3.03c-.832 0-1.687.243-2.456.698a.958.958 0 0 1-.148.078c-.008 0-.015-.03-.015-.066a6.71 6.71 0 0 0-.097-.725C8.997 1.392 8.337.319 7.46.048a2.096 2.096 0 0 0-.585-.041Zm.293 1.402c.248.197.523.759.682 1.388.03.113.06.244.069.292.007.047.026.152.041.233.067.365.098.76.102 1.24l.002.475-.12.175-.118.178h-.278c-.324 0-.646.041-.954.124l-.238.06c-.033.007-.038-.003-.057-.144a8.438 8.438 0 0 1 .016-2.323c.124-.788.413-1.501.696-1.711.067-.05.079-.049.157.013zm9.825-.012c.17.126.358.46.498.888.28.854.36 2.028.212 3.145-.019.14-.024.151-.057.144l-.238-.06a3.693 3.693 0 0 0-.954-.124h-.278l-.119-.178-.119-.175.002-.474c.004-.669.066-1.19.214-1.772.157-.623.434-1.185.68-1.382.078-.062.09-.063.159-.012z" /></svg><figcaption>Ollama</figcaption></figure>
          </div>
        </div>
        <div class="project-content">
          <p class="meta">{{ t("KI · AUTOMATISIERUNG · 3CX") }}</p>
          <h3>{{ t("KI & Automatisierung") }}</h3>
          <p>{{ t("Eigenständig umgesetzte KI-Lösungen bei Keystone-SDA: ein Sprachassistent in der 3CX-Telefonanlage, ein Assistent im Intranet und automatisierte Support- und HR-Abläufe.") }}</p>
          <div class="tags"><span v-for="tool in kiTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="kiTrigger" :aria-label="t('Projekt ansehen →') + ' ' + t('KI & Automatisierung')" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openKi">{{ t("Projekt ansehen →") }}</button>
          </div>
        </div>
      </article>

      <article class="project-card" @click="fromCard($event, openMonitoring)" v-show="filter === 'Alle' || filter === 'Web'">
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
            <button ref="monitorTrigger" :aria-label="t('Projekt ansehen →') + ' ' + t('Monitoring')" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openMonitoring">
              {{ t("Projekt ansehen →") }}
            </button>
          </div>
        </div>
      </article>

      <article class="project-card" @click="fromCard($event, openHotChilli)" v-show="filter === 'Alle' || filter === 'Web'">
        <div class="project-image hotchilli-cover">
          <img :src="hotchilliLogo" width="520" height="157" alt="Hot Chilli Pepper Logo" loading="lazy" decoding="async" />
        </div>
        <div class="project-content">
          <p class="meta">{{ t("WEBSITE · GASTRONOMIE") }}</p>
          <h3>Hot Chilli Pepper</h3>
          <p>{{ t("Eine responsive Restaurant-Website mit Speisekarte, Öffnungszeiten und direkter Kontaktmöglichkeit. Ohne CMS oder Framework umgesetzt.") }}</p>
          <div class="tags"><span v-for="tool in hotTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="hotTrigger" :aria-label="t('Projekt ansehen →') + ' ' + t('Hot Chilli Pepper')" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openHotChilli">{{ t("Projekt ansehen →") }}</button>
            <a class="project-link" href="https://hotchillipepper.ch/" target="_blank" rel="noopener noreferrer">{{ t("Live Demo ↗") }}</a>
          </div>
        </div>
      </article>

      <article class="project-card" @click="fromCard($event, openEcoCharge)" v-show="filter === 'Alle' || filter === 'Web'">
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
            <button ref="ecoTrigger" :aria-label="t('Projekt ansehen →') + ' ' + t('EcoCharge')" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openEcoCharge">
              {{ t("Projekt ansehen →") }}
            </button>
            <a class="project-link" href="https://ecocharge.free.nf/login.php" target="_blank" rel="noopener noreferrer"
              >{{ t("Live Demo ↗") }}</a
            >
          </div>
        </div>
      </article>

      <article class="project-card" @click="fromCard($event, openSbc)" v-show="filter === 'Alle' || filter === 'Infrastruktur'">
        <div class="project-image sbc-cover" role="img" :aria-label='t("Logos von Raspberry Pi und 3CX")'>
          <div class="sbc-logos" aria-hidden="true">
            <figure><svg viewBox="0 0 24 24"><path d="m19.8955 10.8961-.1726-.3028c.0068-2.1746-1.0022-3.061-2.1788-3.7348.356-.0938.7237-.1711.8245-.6182.6118-.1566.7397-.4398.8011-.7398.16-.1066.6955-.4061.6394-.9211.2998-.2069.4669-.4725.3819-.8487.3222-.3515.407-.6419.2702-.9096.3868-.4805.2152-.7295.05-.9817.2897-.5254.0341-1.0887-.7758-.9944-.3221-.4733-1.0244-.3659-1.133-.3637-.1215-.1519-.2819-.2821-.7755-.219-.3197-.2851-.6771-.2364-1.0458-.0964-.4378-.3403-.7275-.0675-1.0584.0356-.53-.1706-.6513.0631-.9117.1583-.5781-.1203-.7538.1416-1.0309.4182l-.3224-.0063c-.8719.5061-1.305 1.5366-1.4585 2.0664-.1536-.5299-.5858-1.5604-1.4575-2.0664l-.3223.0063C9.942.5014 9.7663.2394 9.1883.3597 8.9279.2646 8.807.0309 8.2766.2015c-.2172-.0677-.417-.2084-.6522-.2012l.0004.0002C7.5017.0041 7.369.049 7.2185.166c-.3688-.1401-.7262-.1887-1.0459.0964-.4936-.0631-.654.0671-.7756.219C5.2887.4791 4.5862.3717 4.264.845c-.8096-.0943-1.0655.4691-.7756.9944-.1653.2521-.3366.5013.05.9819-.1367.2677-.0519.5581.2703.9096-.085.3763.0822.6418.3819.8487-.0561.515.4795.8144.6394.9211.0614.3001.1894.5832.8011.7398.1008.4472.4685.5244.8245.6183-1.1766.6737-2.1856 1.56-2.1788 3.7348l-.1724.3028c-1.3491.8082-2.5629 3.4056-.6648 5.5167.124.6609.3319 1.1355.5171 1.6609.2769 2.117 2.0841 3.1082 2.5608 3.2255.6984.524 1.4423 1.0212 2.449 1.3696.949.964 1.977 1.3314 3.0107 1.3308.0152 0 .0306.0002.0457 0 1.0337.0006 2.0618-.3668 3.0107-1.3308 1.0067-.3483 1.7506-.8456 2.4491-1.3696.4766-.1173 2.2838-1.1085 2.5607-3.2255.1851-.5253.3931-1 .517-1.6609 1.8981-2.1113.6843-4.7089-.6649-5.517zm-1.0386-.3715c-.0704.8759-4.6354-3.0504-3.8472-3.1808 2.1391-.3558 3.9191.896 3.8472 3.1808zm-2.0155 4.3649c-1.1481.7409-2.8025.2626-3.6953-1.0681-.8928-1.3306-.6858-3.0101.4623-3.7509 1.1481-.7409 2.8025-.2627 3.6953 1.068.8927 1.3307.6858 3.0101-.4623 3.751zM13.6591 1.3721c.0396.1967.0843.321.1354.3577.2537-.272.4611-.5506.7878-.8123.0011.1537-.0776.3205.1169.4425.1752-.2356.4119-.4459.7263-.6244-.1514.2611-.026.3404.0554.4486.24-.2059.4681-.4144.9109-.5759-.121.1474-.2902.2914-.1108.4607.2473-.1544.496-.3086 1.0833-.4183-.1323.1475-.4059.295-.2401.4426.3104-.1186.6539-.2047 1.034-.2546-.182.1496-.3337.2963-.1846.4122.3323-.1022.7899-.2398 1.2372-.1212l-.2832.2849c-.0314.0382.6623.0297 1.1202.0364-.167.2321-.3375.4562-.437.8548.0454.0459.2723.0204.4862 0-.2194.4618-.6004.5783-.6893.776.134.1015.32.075.5232.006-.158.3254-.4892.5484-.7509.8123.0662.047.1818.075.4555.0425-.2418.257-.5339.492-.8802.7032.0614.0708.2722.0681.4678.0727-.3136.3069-.7173.466-1.0955.6668.1885.1288.3234.0988.4678.097-.2676.2198-.7225.3342-1.1448.4668.0803.1249.1607.1589.3324.194-.447.2473-1.0873.1343-1.2679.2607.0435.1243.1665.2053.3139.2728-.7197.0418-2.6879-.0262-3.0652-1.5156.7367-.8094 2.0813-1.7593 4.394-2.934-1.7994.6022-3.4229 1.405-4.7817 2.5096-1.5978-.7436-.4965-2.6197.283-3.3645zm-1.6126 5.3718c1.1329-.0123 2.5356.8325 2.53 1.6286-.005.7027-.9851 1.2715-2.5213 1.2607-1.5043-.0177-2.5172-.7148-2.5137-1.3957.003-.5603 1.2282-1.5263 2.505-1.4936zm-5.7646-.6006c.1717-.0351.252-.0692.3323-.194-.4223-.1327-.8772-.247-1.1448-.4668.1444.0018.2792.0318.4678-.097-.3783-.2008-.782-.3599-1.0956-.6668.1955-.0048.4064-.002.4677-.0728-.3462-.2113-.6383-.4463-.8801-.7033.2738.0325.3893.0045.4555-.0425-.2617-.264-.593-.487-.7509-.8123.2032.069.3892.0954.5232-.006-.089-.1977-.47-.3142-.6894-.776.214.0204.4409.0459.4863 0-.0994-.3985-.2698-.6226-.4369-.8547.4579-.0067 1.1516.0018 1.1202-.0364l-.2831-.2849c.4472-.1186.9049.019 1.2371.1213.1492-.1159-.0026-.2626-.1847-.4123.3801.05.7236.1361 1.034.2547.1659-.1476-.1076-.2951-.24-.4426.5872.1097.8361.2639 1.0833.4183.1794-.1694.0103-.3133-.1108-.4607.4428.1615.6709.37.911.5759.0814-.1082.2068-.1875.0554-.4486.3143.1785.5511.3888.7263.6244.1945-.122.1159-.2888.1169-.4426.3267.2618.534.5404.7879.8124.0511-.0366.0959-.161.1354-.3577.7794.7448 1.8807 2.6208.2831 3.3646-1.3589-1.1039-2.9817-1.9064-4.78-2.5086 2.3115 1.174 3.6556 2.1239 4.392 2.9328-.3773 1.4895-2.3455 1.5575-3.0651 1.5157.1473-.0676.2703-.1485.3139-.2728-.1806-.1264-.8209-.0134-1.2679-.2607zm2.8175 1.1334c.7881.1304-3.7769 4.0567-3.8472 3.1809-.0719-2.2846 1.7079-3.5367 3.8472-3.1809zm-4.847 8.7567c-1.1094-.8789-1.4668-3.4529.5901-4.6097 1.2394-.3273.4184 5.051-.5901 4.6097zm4.2656 4.5989c-.6257.3719-2.1452.2187-3.2252-1.3095-.7283-1.2823-.6345-2.5872-.123-2.9705.7648-.4589 1.9464.1609 2.8559 1.2003.7923.9405 1.1536 2.5927.4923 3.0797zm-1.2415-5.6086c-1.1481-.7409-1.3551-2.4203-.4623-3.7511.8928-1.3307 2.5472-1.8089 3.6952-1.068 1.1481.7409 1.3551 2.4203.4623 3.7509-.8926 1.3308-2.5471 1.809-3.6952 1.0682zm4.7948 8.2279c-1.3763.0584-2.7258-1.1105-2.7081-1.5157-.0206-.594 1.6758-1.0578 2.782-1.0306 1.1131-.0479 2.6068.3531 2.6097.8851.0184.5166-1.3547 1.6838-2.6836 1.6612zm2.7584-5.8578c.0081 1.3899-1.226 2.5225-2.7562 2.5299-1.5302.0073-2.7773-1.1135-2.7854-2.5033v-.0265c-.008-1.3899 1.2259-2.5226 2.7562-2.5299 1.5302-.0073 2.7773 1.1134 2.7853 2.5033a.7794.7794 0 0 1 .0001.0265zm3.855 2.0029c-1.186 1.6208-2.7916 1.684-3.3896 1.2325-.6255-.5811-.148-2.3854.7094-3.3747v-.0003c.9812-1.0912 2.0302-1.8037 2.7609-1.2469.4919.4828.7805 2.3008-.0807 3.3894zm1.0724-3.4301c-1.0086.4413-1.8298-4.9372-.5901-4.61 2.0568 1.1569 1.6994 3.731.5901 4.61zm-.0256-8.3279h.2985v-.5304h.2986c.1502 0 .2053.0624.2262.2052.0152.1088.0113.2395.0477.3253h.2984c-.0533-.0763-.0515-.2358-.0571-.3213-.0097-.1373-.0513-.2796-.1977-.3176v-.0037c.1502-.061.2149-.1807.2149-.341 0-.2048-.1539-.3738-.3974-.3738h-.732v1.3573zm.2985-1.1255h.3269c.1333 0 .2054.0573.2054.188 0 .1369-.0721.1942-.2054.1942H20.03v-.3822zm-1.0337.4633c0 .7009.5682 1.2694 1.2695 1.2694s1.2695-.5684 1.2695-1.2694c0-.7013-.5683-1.2697-1.2695-1.2697-.7013 0-1.2695.5684-1.2695 1.2697zm2.3275 0c0 .5845-.4737 1.058-1.058 1.058s-1.058-.4735-1.058-1.058c0-.5849.4737-1.058 1.058-1.058s1.058.4731 1.058 1.058z" /></svg></figure>
            <figure class="sbc-3cx"><svg viewBox="10 28.4 59.2 23.7"><path d="M18.7 37.9c.5 0 1-.2 1.5-.4s.8-.5 1.1-.8c.3-.4.4-.9.4-1.5q0-1.35-.9-2.1c-.6-.5-1.3-.7-2.1-.7-1.1 0-1.9.4-2.5 1.1s-.8 1.6-.8 2.8h-4.2q0-1.65.6-3c.4-.9.9-1.7 1.5-2.3.6-.7 1.4-1.2 2.3-1.5.9-.4 1.9-.5 3-.5.9 0 1.7.1 2.6.4s1.6.6 2.3 1.2c.7.5 1.2 1.1 1.7 1.9.4.7.6 1.6.6 2.6s-.3 2-.8 2.8-1.2 1.3-2.2 1.6v.1c1.2.3 2.1.8 2.8 1.7s1 1.9 1 3.2c0 1.1-.2 2.1-.7 3-.4.9-1 1.6-1.8 2.2-.7.6-1.6 1-2.6 1.4-1 .3-2 .5-3 .5-1.2 0-2.3-.2-3.3-.5-1-.4-1.8-.9-2.5-1.5-.7-.7-1.2-1.5-1.6-2.4-.4-1-.6-2.1-.5-3.3h4.2c0 .6.1 1.1.3 1.6s.4 1 .7 1.4q.45.6 1.2.9c.5.2 1 .3 1.6.3 1 0 1.8-.3 2.5-.9s1-1.4 1-2.5c0-.8-.2-1.4-.5-1.9q-.45-.6-1.2-.9c-.5-.2-1-.3-1.6-.3h-1.7v-3.1c.6-.5 1.1-.5 1.6-.6" fill="#1e76c0"/><path d="M39.4 31.6c2.4 0 4.8 1 6.6 2.7l.5.5v-3.7l-.1-.1c-2-1.4-4.2-2.1-6.8-2.1-6.6 0-11.9 5-11.9 11.2 0 6.1 5.3 11 11.9 11 2.4 0 4.8-.7 6.8-2.1l.1-.1v-3.7l-.5.5c-1.8 1.7-4.2 2.7-6.6 2.7-4.8 0-8.8-3.8-8.8-8.4.1-4.5 4.1-8.4 8.8-8.4" fill="currentColor"/><path d="M46.5 35.8v8.6l3.8-4.5z" fill="#1e76c0"/><path d="m69.2 51-8.8-10.8 8.8-10.8h-4.7L58 37.3l-6.5-7.9h-4.7l8.8 10.8L46.9 51h4.6l6.5-8 6.5 8z" fill="currentColor"/></svg></figure>
          </div>
        </div>
        <div class="project-content">
          <p class="meta">{{ t("VOIP · CLOUD-MIGRATION") }}</p>
          <h3>{{ t("3CX SBC auf Raspberry Pi") }}</h3>
          <p>{{ t("Mithilfe bei der Migration der 3CX-Telefonanlage vom Rechenzentrum in die Cloud. Dafür habe ich Session Border Controller auf Raspberry Pis aufgesetzt, die die IP-Telefone der Standorte mit der Anlage in der Cloud verbinden.") }}</p>
          <div class="tags"><span v-for="tool in sbcTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="sbcTrigger" :aria-label="t('Projekt ansehen →') + ' ' + t('3CX SBC auf Raspberry Pi')" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openSbc">{{ t("Projekt ansehen →") }}</button>
          </div>
        </div>
      </article>
      <article class="project-card" @click="fromCard($event, openGws)" v-show="filter === 'Alle' || filter === 'Infrastruktur'">
        <div class="project-image gws-cover" role="img" :aria-label='t("Logos von Microsoft und Google")'>
          <div class="gws-logos" aria-hidden="true">
            <svg viewBox="22 22 468 468"><path d="M22.3 22.3h222.6v222.6H22.3z" fill="#f35325"/><path d="M267.1 22.3h222.6v222.6H267.1z" fill="#81bc06"/><path d="M22.3 267.1h222.6v222.6H22.3z" fill="#05a6f0"/><path d="M267.1 267.1h222.6v222.6H267.1z" fill="#ffba08"/></svg>
            <svg class="gws-arrow" viewBox="0 0 48 24"><path d="M2 12h40m-8-8 8 8-8 8" /></svg>
            <svg viewBox="0 0 512 512"><path d="M501.8 261.8c0-18.2-1.6-35.6-4.7-52.4H256v99.1h137.8c-6.1 31.9-24.2 58.9-51.4 77V450h83.1c48.3-44.6 76.3-110.2 76.3-188.2" style="fill:#4285f4"/><path d="M256 512c69.1 0 127.1-22.8 169.4-61.9l-83.1-64.5c-22.8 15.4-51.9 24.7-86.3 24.7-66.6 0-123.1-44.9-143.4-105.4H27.5V371C69.6 454.5 155.9 512 256 512" style="fill:#34a853"/><path d="M112.6 304.6c-5.1-15.4-8.1-31.7-8.1-48.6s3-33.3 8.1-48.6v-66.1H27.5C10 175.7 0 214.6 0 256s10 80.3 27.5 114.7L93.8 319c0 .1 18.8-14.4 18.8-14.4" style="fill:#fbbc05"/><path d="M256 101.9c37.7 0 71.2 13 98 38.2l73.3-73.3C382.8 25.4 325.1 0 256 0 155.9 0 69.6 57.5 27.5 141.3l85.2 66.1c20.2-60.5 76.7-105.5 143.3-105.5" style="fill:#ea4335"/><path d="M0 0h512v512H0z" style="fill:none"/></svg>
          </div>
        </div>
        <div class="project-content">
          <p class="meta">{{ t("WORKPLACE · MIGRATION") }}</p>
          <h3>{{ t("Migration zu Google Workspace") }}</h3>
          <p>{{ t("Mithilfe bei der Migration von Microsoft zu Google Workspace bei Keystone-SDA: Übernahme von E-Mails, Kalendern und Dateien, Einrichtung der Geräte und Support für die Mitarbeitenden.") }}</p>
          <div class="tags"><span v-for="tool in gwsTools" :key="tool">{{ tool }}</span></div>
          <div class="project-actions">
            <button ref="gwsTrigger" :aria-label="t('Projekt ansehen →') + ' ' + t('Migration zu Google Workspace')" class="project-link open-project" type="button" aria-haspopup="dialog" @click="openGws">{{ t("Projekt ansehen →") }}</button>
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
      label="VOIP · CLOUD-MIGRATION · SYSTEMTECHNIK"
      :notes='["Keystone-SDA · Infrastrukturprojekt – keine öffentliche Demo"]'
      :tools="sbcTools"
      :chapters="sbcChapters"
    />
    <CaseStudyDialog
      ref="gwsDialog"
      dialog-id="gws-details"
      title="Migration zu Google Workspace"
      label="WORKPLACE · MIGRATION · KEYSTONE-SDA"
      :notes='["Keystone-SDA · Internes Projekt – keine öffentliche Demo"]'
      :tools="gwsTools"
      :chapters="gwsChapters"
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
.sbc-cover { grid-template-columns: minmax(0, 1fr); background: radial-gradient(circle at 75% 35%, #12303a 0%, transparent 60%), linear-gradient(135deg, #0b1214, #070a0b); padding: 18px; }
.gws-cover { background: radial-gradient(circle at 70% 35%, #1c2a3a 0%, transparent 60%), linear-gradient(135deg, #0d1016, #08090c); padding: 18px; }
.gws-logos { display: flex; align-items: center; justify-content: center; gap: clamp(16px, 4vw, 34px); }
.gws-logos svg { width: clamp(50px, 6vw, 66px); height: auto; }
.gws-logos .gws-arrow { width: clamp(34px, 4vw, 48px); fill: none; stroke: #8a96a8; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.sbc-logos { width: 100%; min-width: 0; display: flex; align-items: center; justify-content: center; gap: clamp(18px, 15%, 72px); color: #f2f6f7; }
.sbc-logos figure { display: grid; justify-items: center; gap: 12px; margin: 0; }
.sbc-logos svg { width: clamp(50px, 6.5vw, 70px); height: auto; fill: currentColor; }
.sbc-logos .sbc-3cx svg { width: clamp(96px, 11vw, 132px); }
.sbc-logos figcaption { font: 500 11px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: #a9b7bb; }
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
  .projects-grid:not(.filtered) .project-card:nth-child(3n + 1):nth-last-child(2) { grid-column: 2 / span 2; }
  .projects-grid:not(.filtered) .project-card:nth-child(3n + 1):last-child { grid-column: 3 / span 2; }
  .project-content { padding: 26px; }
  .project-content h3 { font-size: 26px; }
  }
@media (min-width: 901px) and (max-width: 1120px) {
  .projects-grid:not(.filtered) .project-card:nth-child(odd):last-child { grid-column: 1 / -1; justify-self: center; width: calc(50% - 9px); }
}
@media (max-width: 600px) {
  .sbc-cover { padding: 12px; }
        .project-actions { gap: 4px 16px; }
}
.project-filters { display: flex; flex-wrap: wrap; gap: 8px; margin: -22px 0 26px; }
.project-filters button { font: 550 14px var(--sans); color: var(--soft); padding: 0 18px; min-height: 44px; border-radius: 24px; border: 1px solid var(--border); background: var(--surface); cursor: pointer; }
.project-filters button:hover { border-color: var(--blue); }
.project-filters button[aria-pressed="true"] { background: var(--text); color: var(--bg); }
@media (max-width: 480px) {
  .project-filters { margin-top: 0; gap: 5px; }
  .project-filters button { flex: auto; padding: 0 9px; font-size: 13px; }
}
</style>
