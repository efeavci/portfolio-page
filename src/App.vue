<script setup>
import { localeError, restoreLocale, t } from "./composables/useLocale.js";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import HeroSection from "./components/HeroSection.vue";
import CredentialLink from "./components/CredentialLink.vue";
import ProjectsSection from "./components/ProjectsSection.vue";
import FocusSection from "./components/FocusSection.vue";
import AboutSection from "./components/AboutSection.vue";
import SkillsSection from "./components/SkillsSection.vue";
import JourneySection from "./components/JourneySection.vue";
import EfeAIChat from "./components/EfeAIChat.vue";
import CredentialDialog from "./components/CredentialDialog.vue";
import LanguagePicker from "./components/LanguagePicker.vue";

import { useReadingProgress } from "./composables/useReadingProgress.js";
import CopyButton from "./components/CopyButton.vue";
const { active, progress } = useReadingProgress();
const email = "efe.avci037@gmail.com";
const menuOpen = ref(false);
const theme = ref("dark");

function applyTheme(value) {
  theme.value = value;
  document.documentElement.dataset.theme = value;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "dark" ? "#050506" : "#f5f8fd");
}

function toggleTheme() {
  applyTheme(theme.value === "dark" ? "light" : "dark");
  try { localStorage.setItem("portfolio-theme", theme.value); } catch {}
}

const closeMenu = () => {
  menuOpen.value = false;
};

const handleKeydown = (event) => {
  if (event.key === "Escape") closeMenu();
};

const desktopQuery = window.matchMedia("(min-width: 1121px)");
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
  let savedTheme;
  try { savedTheme = localStorage.getItem("portfolio-theme"); } catch {}
  applyTheme(savedTheme === "light" ? "light" : "dark");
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
    <div class="reading-progress" aria-hidden="true" :style="{ transform: 'scaleX(' + progress + ')' }"></div>
    <div class="nav-shell">
      <a class="brand" href="#top">Efe Avci<span>.</span></a>

      <nav id="main-menu" :class="{ open: menuOpen }" :aria-label='t("Navigation")'>
        <a href="#work" :aria-current="active === 'work' ? 'location' : undefined" @click="closeMenu">{{ t("Projekte") }}</a>
        <a href="#focus" :aria-current="active === 'focus' ? 'location' : undefined" @click="closeMenu">{{ t("Was ich mache") }}</a>
        <a href="#about" :aria-current="active === 'about' ? 'location' : undefined" @click="closeMenu">{{ t("Über mich") }}</a>
        <a href="#skills" :aria-current="active === 'skills' ? 'location' : undefined" @click="closeMenu">{{ t("Skills") }}</a>
        <a href="#journey" :aria-current="active === 'journey' ? 'location' : undefined" @click="closeMenu">{{ t("Werdegang") }}</a>
        <a class="mobile-contact" href="#contact" :aria-current="active === 'contact' ? 'location' : undefined" @click="closeMenu">{{ t("Kontakt") }}</a>
      </nav>

      <div class="header-actions">
        <a class="header-contact" href="#contact" :aria-current="active === 'contact' ? 'location' : undefined">{{ t("Kontakt") }}</a>
        <LanguagePicker :mobile-menu-open="menuOpen" @open="closeMenu" />
        <button
          class="theme-toggle"
          type="button"
          :aria-label="t(theme === 'dark' ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren')"
          :title="t(theme === 'dark' ? 'Light Mode' : 'Dark Mode')"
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

    <section class="stats">
      <div><small>{{ t("Ausbildung") }}</small><strong><CredentialLink credential="efz" label="EFZ" variant="inline" /></strong></div>
      <div><small>{{ t("Studium · laufend") }}</small><strong>BSc</strong></div>
      <div><small>{{ t("Menschen im IT-Support betreut") }}</small><strong>{{ t("Über 200") }}</strong></div>
      <div><small>{{ t("IT seit") }}</small><strong>2020</strong></div>
    </section>

    <ProjectsSection />
    <FocusSection />
    <AboutSection />
    <SkillsSection />
    <JourneySection />

    <section class="contact" id="contact">
      <p class="eyebrow">{{ t("KONTAKT") }}</p>
      <h2>{{ t("Kontakt aufnehmen") }}</h2>
      <p>
        {{ t("Bei Fragen zu meinen Projekten, meiner Arbeit oder einer möglichen Zusammenarbeit erreichst du mich per E-Mail.") }}
      </p>
      <div>
        <a class="button primary" :href="'mailto:' + email"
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
      <div class="email-copy">
        <span>{{ email }}</span>
        <CopyButton :text="email" label="E-Mail kopieren" />
      </div>
    </section>
  </main>

  <EfeAIChat v-show="!menuOpen" />
  <CredentialDialog />

  <footer>
    <span>© {{ new Date().getFullYear() }} Efe Avci</span>
    <span>{{ t("Bern, Schweiz") }}</span>
    <a href="#top">{{ t("Nach oben ↑") }}</a>
  </footer>
</template>

<style scoped>
.mobile-contact { display: none; }
@media (max-width: 1120px) { .mobile-contact { display: block; } }
.reading-progress { position: absolute; inset: auto 0 -1px; height: 2px; background: var(--blue); transform-origin: left; pointer-events: none; }
.site-header a[aria-current] { color: var(--blue); text-decoration: underline; text-underline-offset: 6px; }
.contact .email-copy { margin-top: 18px; align-items: center; gap: 8px 16px; font-size: 14px; color: var(--soft); }
</style>
