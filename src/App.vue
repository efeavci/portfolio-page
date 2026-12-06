<script setup>
import { locale, localeLoading, localeError, setLocale, restoreLocale, t } from "./composables/useLocale.js";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import HeroSection from "./components/HeroSection.vue";
import ProjectsSection from "./components/ProjectsSection.vue";
import FocusSection from "./components/FocusSection.vue";
import AboutSection from "./components/AboutSection.vue";
import SkillsSection from "./components/SkillsSection.vue";
import JourneySection from "./components/JourneySection.vue";
import EfeAIChat from "./components/EfeAIChat.vue";

const menuOpen = ref(false);
const theme = ref("dark");

function applyTheme(value) {
  theme.value = value;
  document.documentElement.dataset.theme = value;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "dark" ? "#050506" : "#f5f7fa");
}

function toggleTheme() {
  applyTheme(theme.value === "dark" ? "light" : "dark");
}

async function changeLanguage(event) {
  const select = event.target;
  await setLocale(select.value);
  select.value = locale.value;
}

const technologies = [
  "Python",
  "Django",
  "JavaScript",
  "HTML",
  "CSS",
  "Chart.js",
  "Intune",
  "Microsoft 365",
  "Entra ID",
  "Azure",
  "PowerShell",
  "Git",
];

const closeMenu = () => {
  menuOpen.value = false;
};

const handleKeydown = (event) => {
  if (event.key === "Escape") closeMenu();
};

const desktopQuery = window.matchMedia("(min-width: 1001px)");
const handleResize = (event) => {
  if (event.matches) closeMenu();
};

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? "hidden" : "";

  if (open) {
    window.addEventListener("keydown", handleKeydown);
  } else {
    window.removeEventListener("keydown", handleKeydown);
  }
});

onMounted(() => {
  desktopQuery.addEventListener("change", handleResize);
  applyTheme("dark");
  restoreLocale();
});

onBeforeUnmount(() => {
  document.body.style.overflow = "";
  window.removeEventListener("keydown", handleKeydown);
  desktopQuery.removeEventListener("change", handleResize);
});
</script>

<template>
  <a class="skip-link" href="#content">{{ t("Zum Inhalt") }}</a>

  <header class="site-header">
    <div class="nav-shell">
      <a class="brand" href="#top">Efe Avci<span>.</span></a>

      <nav id="main-menu" :class="{ open: menuOpen }" :aria-label='t("Navigation")'>
        <a href="#work" @click="closeMenu">{{ t("Projekte") }}</a>
        <a href="#focus" @click="closeMenu">{{ t("Was ich mache") }}</a>
        <a href="#about" @click="closeMenu">{{ t("Über mich") }}</a>
        <a href="#skills" @click="closeMenu">Skills</a>
        <a href="#journey" @click="closeMenu">{{ t("Werdegang") }}</a>
        <a class="mobile-contact" href="#contact" @click="closeMenu">{{ t("Kontakt") }}</a>
      </nav>

      <div class="header-actions">
        <a class="header-contact" href="mailto:efe.avci037@gmail.com">{{ t("Kontakt") }}</a>
        <select
          class="language-select"
          :aria-label="t('Sprache')"
          :value="locale"
          :disabled="localeLoading"
          @change="changeLanguage"
        >
          <option value="de" lang="de">DE</option>
          <option value="en" lang="en">EN</option>
        </select>
        <button
          class="theme-toggle"
          type="button"
          :aria-label="t(theme === 'dark' ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren')"
          :title="theme === 'dark' ? 'Light Mode' : 'Dark Mode'"
          @click="toggleTheme"
        >
          <svg v-if="theme === 'dark'" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M19.07 4.93l-1.42 1.42m-11.3 11.3-1.42 1.42" />
          </svg>
          <svg v-else aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
          </svg>
        </button>

        <button
          class="menu-button"
          type="button"
          :aria-label="t(menuOpen ? 'Menü schliessen' : 'Menü öffnen')"
          :aria-expanded="menuOpen"
          aria-controls="main-menu"
          @click="menuOpen = !menuOpen"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
    <p v-if="localeError" class="locale-error" role="status">{{ t("Sprachwechsel fehlgeschlagen. Bitte erneut versuchen.") }}</p>
  </header>

  <main id="content">
    <HeroSection />

    <section class="ticker" :aria-label='t("Technologien")'>
      <div class="ticker-track">
        <div
          v-for="group in 2"
          :key="group"
          class="ticker-group"
          :aria-hidden="group === 2"
        >
          <span v-for="tech in technologies" :key="`${group}-${tech}`">{{
            tech
          }}</span>
        </div>
      </div>
    </section>

    <section class="stats">
      <div><small>{{ t("Ausbildung") }}</small><strong>EFZ</strong></div>
      <div><small>{{ t("Studium · laufend") }}</small><strong>BSc</strong></div>
      <div><small>{{ t("Mitarbeitende im Support") }}</small><strong>200+</strong></div>
      <div><small>{{ t("IT seit") }}</small><strong>2020</strong></div>
    </section>

    <ProjectsSection />
    <FocusSection />
    <AboutSection />
    <SkillsSection />
    <JourneySection />

    <section class="contact" id="contact">
      <p class="eyebrow">{{ t("KONTAKT") }}</p>
      <h2>{{ t("Lass uns etwas entwickeln.") }}</h2>
      <p>
        {{ t("Du möchtest mehr über mich oder meine Projekte erfahren? Ich freue mich auf deine Nachricht.") }}
      </p>
      <div>
        <a class="button primary" href="mailto:efe.avci037@gmail.com"
          >{{ t("E-Mail schreiben") }}</a
        >
        <a
          class="button secondary"
          href="https://github.com/efeavci"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub ↗</a
        >
      </div>
    </section>
  </main>

  <EfeAIChat />

  <footer>
    <span>© {{ new Date().getFullYear() }} Efe Avci</span>
    <span>{{ t("Bern, Schweiz") }}</span>
    <a href="#top">{{ t("Nach oben ↑") }}</a>
  </footer>
</template>

<style scoped>
.mobile-contact { display: none; }
@media (max-width: 1000px) { .mobile-contact { display: block; } }
</style>
