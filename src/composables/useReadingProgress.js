import { ref, onMounted, onBeforeUnmount } from "vue";

export function useReadingProgress() {
  const active = ref("");
  const progress = ref(0);
  let frame, observer, sections;
  function measure() {
    frame = null;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    progress.value = end > 0 ? Math.min(1, Math.max(0, scrollY / end)) : 0;
    const border = Math.min(180, innerHeight * 0.32);
    active.value =
      scrollY >= end - 2
        ? "contact"
        : (sections.findLast((el) => el.getBoundingClientRect().top <= border)
            ?.id ?? "");
  }
  function schedule() {
    frame ??= requestAnimationFrame(measure);
  }
  onMounted(() => {
    sections = [...document.querySelectorAll("main > section[id]")];
    observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
  });
  onBeforeUnmount(() => {
    observer?.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
  });
  return { active, progress };
}
