import { shallowRef } from "vue";

// Eine gemeinsame Zertifikatsansicht für die ganze Seite.
const viewer = shallowRef(null);

export function registerCredentialViewer(instance) {
  viewer.value = instance;
}

export function openCredential(key, trigger) {
  viewer.value?.show(key, trigger);
}
