import { ref, shallowRef } from "vue";

// Load the translation resources through the same-origin Fetch API.
// German is the source language and remains available without a network request.
export const locale = ref("de");
export const localeLoading = ref(false);
export const localeError = ref(false);
const messages = shallowRef({});
const cache = new Map();
export const languages = [
  { code: "de", label: "Deutsch", htmlLang: "de-CH" },
  { code: "en", label: "English", htmlLang: "en" },
  { code: "fr", label: "Français", htmlLang: "fr-CH" },
  { code: "it", label: "Italiano", htmlLang: "it-CH" },
];
const supported = new Set(languages.map(language => language.code));

export function t(source) {
  return Object.hasOwn(messages.value, source) ? messages.value[source] : source;
}

export async function setLocale(next) {
  if (!supported.has(next) || localeLoading.value) return false;
  localeError.value = false;
  localeLoading.value = true;
  try {
    let dictionary = {};
    if (next !== "de") {
      if (!cache.has(next)) {
        const response = await fetch(`${import.meta.env.BASE_URL}locales/${next}.json`, {
          signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error("Translation unavailable");
        dictionary = await response.json();
        if (!dictionary || Array.isArray(dictionary) || typeof dictionary !== "object" ||
            !Object.values(dictionary).every(value => typeof value === "string")) {
          throw new Error("Invalid translation response");
        }
        cache.set(next, dictionary);
      } else {
        dictionary = cache.get(next);
      }
    }
    messages.value = dictionary;
    locale.value = next;
    document.documentElement.lang = languages.find(language => language.code === next).htmlLang;
    try { localStorage.setItem("portfolio-locale", next); } catch {}
    return true;
  } catch {
    localeError.value = true;
    return false;
  } finally {
    localeLoading.value = false;
  }
}

export function restoreLocale() {
  try {
    const saved = localStorage.getItem("portfolio-locale");
    if (saved && saved !== "de" && supported.has(saved)) void setLocale(saved);
  } catch {}
}
