<script setup>
import { chatMessages, projectAnswer, chatError } from "../composables/chat.js";
import { t } from "../composables/useLocale.js";
import ChatAnswer from "./ChatAnswer.vue";
import { computed, ref, nextTick, onMounted, onBeforeUnmount } from "vue";
const endpoint = import.meta.env.VITE_EFE_AI_API_URL || "";
const open = ref(false);
const loading = ref(false);
const launcher = ref(null);
const closeButton = ref(null);
const docked = ref(false);
function updateDock() {
  const entry = document.getElementById("ai-entry");
  if (!entry) return;
  const bottom = entry.getBoundingClientRect().bottom;
  const next = bottom < 65;
  const opacity = Math.max(0, Math.min(1, (bottom - 64) / 48));
  entry.style.setProperty("--entry-opacity", String(opacity));
  if (next === docked.value) return;
  const focused = document.activeElement === launcher.value;
  docked.value = next;
  if (focused) nextTick(() => launcher.value?.focus({ preventScroll: true }));
}
onMounted(() => {
  updateDock();
  window.addEventListener("scroll", updateDock, { passive: true });
  window.addEventListener("resize", updateDock);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateDock);
  window.removeEventListener("resize", updateDock);
});
let loadingTimer;
let hasLoaded = false;
const busy = ref(false);
const question = ref("");
const log = ref([]);
const history = ref([]);
const scroller = ref(null);
const examples = ["Welche Projekte hat Efe entwickelt?", "Welche Technologien kennt Efe?", "Was ist EcoCharge?"];
const followUp = computed(() => {
  const last = log.value.at(-1);
  if (last?.role !== "assistant") return "";
  if (/raspberry|sbc/i.test(last.content)) return "Wie funktioniert der Sprachassistent?";
  if (/whisper|ollama|elevenlabs/i.test(last.content)) return "Was wurde beim Onboarding automatisiert?";
  if (/ecocharge|monitoring|hot chilli/i.test(last.content)) return "Welche Projekte sind öffentlich?";
  return examples[0];
});
let pending;
function cancel() {
  pending?.abort();
}
function clearChat() {
  cancel();
  question.value = "";
  log.value = [];
  history.value = [];
}
async function scroll(behavior = "smooth") {
  await nextTick();
  if (!scroller.value) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = scroller.value;
  const latest = [...box.querySelectorAll(".chat-message")].at(-1);
  const start = latest ? latest.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 8 : box.scrollHeight;
  box.scrollTo({
    top: log.value.length && !busy.value ? start : box.scrollHeight,
    behavior: reducedMotion ? "auto" : behavior,
  });
}

function clearLoadingTimer() {
  window.clearTimeout(loadingTimer);
  loadingTimer = undefined;
}

async function openChat() {
  if (open.value) return;
  clearLoadingTimer();
  // Die Ladeanimation erscheint nur beim ersten Öffnen.
  loading.value = !hasLoaded && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  open.value = true;
  if (loading.value) {
    loadingTimer = window.setTimeout(() => {
      loadingTimer = undefined;
      hasLoaded = true;
      if (open.value) loading.value = false;
    }, 350);
  }
  await nextTick();
  if (open.value) closeButton.value?.focus({ preventScroll: true });
  if (open.value && !loading.value) void scroll("auto");
}

function closeChat() {
  if (!open.value) return;
  clearLoadingTimer();
  open.value = false;
  nextTick(() => launcher.value?.focus({ preventScroll: true }));
}

function toggleChat() {
  if (open.value) closeChat();
  else void openChat();
}

function afterStageEnter() {
  if (!loading.value) void scroll("auto");
}

onBeforeUnmount(() => { clearLoadingTimer(); cancel(); });
async function send(value = question.value) {
  const text = value.trim();
  if (!text || busy.value || !endpoint || text.length > 500) return;
  question.value = "";
  log.value.push({ role: "user", content: text });
  busy.value = true;
  const controller = new AbortController();
  pending = controller;
  const timer = setTimeout(() => controller.abort(new DOMException("Timeout", "TimeoutError")), 25000);
  await scroll();
  try {
    const local = projectAnswer(text, t);
    let answer = local;
    if (!answer) {
      const messages = chatMessages(history.value, text);
      const request = (items) => fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: items }),
        signal: controller.signal,
      });
      let response = await request(messages);
      if ([400, 413].includes(response.status) && messages.length > 1) {
        history.value = [];
        response = await request(messages.slice(-1));
      }
      if (!response.ok) throw Object.assign(new Error(), {status: response.status});
      const data = await response.json();
      if (typeof data.reply !== "string" || !data.reply.trim()) throw new Error();
      answer = data.reply.trim();
    }
    controller.signal.throwIfAborted();
    log.value.push({ role: "assistant", content: answer, local: !!local });
    history.value.push({ role: "user", content: text }, { role: "assistant", content: answer });
    history.value = history.value.slice(-6);
  } catch (error) {
    if (controller.signal.reason?.name === "AbortError") {
      if (log.value.at(-1)?.role === "user") {
        log.value.pop();
        question.value = text;
      }
      return;
    }
    const message = chatError(error?.name === "TimeoutError" ? 408 : error.status);
    question.value = text;
    log.value.push({ role: "error", content: message });
  } finally {
    clearTimeout(timer);
    pending = null;
    busy.value = false;
    await scroll();
  }
}
</script>

<template>
  <div class="efe-ai" @keydown.esc.stop="closeChat">
    <Transition name="chat-panel">
      <section v-if="open" id="efe-ai-panel" class="efe-ai-panel" aria-labelledby="efe-ai-title">
        <header class="efe-ai-head">
          <div class="chat-identity">
            <span class="chat-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" width="23" height="23" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5Z" />
                <path d="M12 12 4 8m8 4 8-4m-8 4v9" opacity=".65"/>
                <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>
              </svg>
            </span>
            <div>
              <strong id="efe-ai-title">Efe AI</strong>
              <small>{{ t("Fragen über Efe & seine Projekte") }}</small>
            </div>
          </div>
          <button v-if="log.length" class="chat-clear" type="button" @click="clearChat" :aria-label="t('Verlauf löschen')" :title="t('Verlauf löschen')">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>
          </button>
          <button ref="closeButton" class="chat-close" type="button" :aria-label='t("Chat schliessen")' @click="closeChat">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
          </button>
        </header>

        <div class="chat-stage">
          <Transition name="chat-stage" @after-enter="afterStageEnter">
            <div v-if="loading" key="loading" class="chat-loader" role="status">
              <div class="loader-network" aria-hidden="true">
                <svg viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="54" class="loader-orbit"/>
                  <path d="M60 16 98 38v44l-38 22-38-22V38Z" class="loader-outline"/>
                  <path d="M60 16v44l38-22M60 60l38 22M60 60v44M60 60 22 82M60 60 22 38" class="loader-links"/>
                  <circle cx="60" cy="60" r="6" class="loader-core"/>
                  <g class="loader-nodes">
                    <circle cx="60" cy="16" r="3"/><circle cx="98" cy="38" r="3"/>
                    <circle cx="98" cy="82" r="3"/><circle cx="60" cy="104" r="3"/>
                    <circle cx="22" cy="82" r="3"/><circle cx="22" cy="38" r="3"/>
                  </g>
                  <circle cx="60" cy="6" r="3" class="loader-packet"/>
                </svg>
              </div>
              <div class="loader-copy">
                <strong>Efe AI<span>.</span></strong>
                <p>{{ t("Chat wird geladen …") }}</p>
              </div>
              <div class="loader-progress" aria-hidden="true"><span></span></div>
            </div>

            <div v-else key="ready" class="chat-ready">
              <div ref="scroller" class="efe-ai-messages" role="log" aria-live="polite">
                <div class="chat-message assistant">
                  <span class="chat-message-name">Efe AI</span>
                  <div class="efe-ai-msg assistant">{{ t("Hallo! 👋 Ich bin Efe AI. Frag mich etwas über Efe, seine Projekte oder Technologien.") }}</div>
                </div>
                <div v-for="(item, i) in log" :key="i" class="chat-message" :class="item.role">
                  <span v-if="item.role === 'assistant'" class="chat-message-name">{{ item.local ? t("Aus der Projektdokumentation") : "Efe AI" }}</span>
                  <ChatAnswer v-if="item.role === 'assistant'" :text="item.content" @navigate="closeChat" />
                  <div v-else class="efe-ai-msg" :class="item.role">{{ item.role === "error" ? t(item.content) : item.content }}</div>
                </div>
                <div v-if="busy" class="chat-message assistant">
                  <span class="chat-message-name">Efe AI</span>
                  <div class="efe-ai-msg assistant chat-thinking">
                    <span class="thinking-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    {{ t("Denke nach …") }}
                  </div>
                </div>
                <p v-if="!endpoint" class="efe-ai-notice">{{ t("Die KI-Anbindung wird gerade eingerichtet. Der Chat ist noch nicht öffentlich aktiv.") }}</p>
                <div v-else-if="!log.length" class="efe-ai-examples">
                  <span class="chat-example-label">{{ t("Vorschläge") }}</span>
                  <button v-for="example in examples" :key="example" type="button" @click="send(t(example))">
                    <span>{{ t(example) }}</span>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
                  </button>
                </div>
                <button v-if="!busy && followUp" type="button" class="suggestion" @click="send(t(followUp))">{{ t(followUp) }} →</button>
              </div>
              <div class="chat-composer">
                <form class="efe-ai-form" @submit.prevent="send()">
                  <label class="efe-ai-sr" for="efe-ai-input">{{ t("Deine Frage") }}</label>
                  <input id="efe-ai-input" v-model="question" maxlength="500" :disabled="!endpoint || busy" :placeholder='t("Stelle deine Frage …")' autocomplete="off" />
                  <button v-if="busy" type="button" :aria-label="t('Antwort stoppen')" @click="cancel">■</button>
                  <button v-else type="submit" :disabled="!endpoint || busy || !question.trim()" :aria-label='t("Nachricht senden")'>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>
                  </button>
                </form>
                <p class="efe-ai-foot">{{ t("Nachrichten werden zur Beantwortung an Cloudflare Workers AI übermittelt. KI kann Fehler machen – bitte keine persönlichen oder vertraulichen Daten eingeben.") }}</p>
              </div>
            </div>
          </Transition>
        </div>
      </section>
    </Transition>
    <Teleport defer to="#ai-entry" :disabled="docked">
    <button v-show="!open" ref="launcher" @keydown.esc.stop="closeChat" class="efe-ai-launch" type="button" :aria-expanded="open" :aria-controls="open ? 'efe-ai-panel' : undefined" :aria-label='t(open ? "Chat schliessen" : "Efe AI Chat öffnen oder schliessen")' @click="toggleChat">
      <span class="launch-icon" aria-hidden="true">
        <svg class="launch-spark" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 1.5c.9 5.8 4.7 9.6 10.5 10.5-5.8.9-9.6 4.7-10.5 10.5C11.1 16.7 7.3 12.9 1.5 12 7.3 11.1 11.1 7.3 12 1.5Z"/></svg>
      </span>
      <span class="launch-label">{{ t("Frag Efe AI") }}</span>
    </button>
    </Teleport>
  </div>
</template>

<style scoped>
.efe-ai {
  --chat-bg: var(--surface);
  --chat-raised: var(--surface2);
  --chat-edge: var(--border);
  position: fixed;
  z-index: 110;
  right: max(16px, 3vw, env(safe-area-inset-right, 0px));
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  font-family: var(--sans);
}
.efe-ai-panel {
  position: absolute;
  right: 0;
  bottom: calc(100% + 12px);
  display: flex;
  flex-direction: column;
  width: min(420px, calc(100vw - 32px));
  height: min(610px, calc(100dvh - 98px - env(safe-area-inset-bottom, 0px)));
  border: 1px solid var(--chat-edge);
  border-radius: 22px;
  background: var(--chat-bg);
  color: var(--text);
  box-shadow: 0 22px 80px #0007, 0 0 0 1px color-mix(in srgb, var(--blue) 7%, transparent);
  overflow: hidden;
  transform-origin: bottom right;
}
.efe-ai-head {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 15px 17px;
  border-bottom: 1px solid var(--chat-edge);
  background: var(--chat-bg);
}
.chat-identity { display: flex; align-items: center; gap: 11px; min-width: 0; }
.chat-identity > div { min-width: 0; overflow-wrap: anywhere; }
.chat-avatar {
  flex: 0 0 42px;
  height: 42px;
  display: grid;
  place-items: center;
  color: var(--blue);
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--blue) 30%, transparent);
  background: color-mix(in srgb, var(--blue) 10%, var(--chat-raised));
}
.efe-ai-head strong, .efe-ai-head small { display: block; }
.efe-ai-head strong { font-size: 16px; font-weight: 700; letter-spacing: -.025em; }
.efe-ai-head small { font-size: 11px; line-height: 1.4; color: var(--muted); margin-top: 2px; }
.chat-close {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border: 1px solid transparent;
  border-radius: 11px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
}
.chat-close:hover { color: var(--text); border-color: var(--chat-edge); background: var(--chat-raised); }
.chat-stage { position: relative; flex: 1; min-height: 0; isolation: isolate; overflow: hidden; }
.chat-loader, .chat-ready { position: absolute; inset: 0; }
.chat-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 19px;
  padding: 20px;
  background: radial-gradient(ellipse at 50% 42%, color-mix(in srgb, var(--blue) 9%, transparent), transparent 65%), var(--chat-bg);
}
.loader-network { width: min(120px, 40%); color: var(--blue); }
.loader-network svg { display: block; width: 100%; height: auto; overflow: visible; }
.loader-orbit { stroke: currentColor; opacity: .22; stroke-dasharray: 2 5; }
.loader-outline { stroke: currentColor; stroke-width: 1.1; opacity: .75; }
.loader-links { stroke: currentColor; stroke-width: 1; opacity: .34; }
.loader-core { fill: currentColor; transform-origin: 60px 60px; animation: core-pulse 1s ease-in-out infinite; }
.loader-nodes, .loader-packet { fill: currentColor; }
.loader-packet { transform-origin: 60px 60px; animation: orbit-packet 2s linear infinite; }
.loader-copy { text-align: center; }
.loader-copy strong { font-size: 26px; font-weight: 750; letter-spacing: -.05em; }
.loader-copy strong span { color: var(--blue); }
.loader-copy p { font-size: 12px; color: var(--muted); margin-top: 3px; }
.loader-progress { width: min(160px, 65%); height: 3px; border-radius: 9px; overflow: hidden; background: var(--chat-edge); }
.loader-progress span { display: block; width: 100%; height: 100%; background: var(--blue); transform-origin: left; animation: load-chat .7s ease-out both; }
@keyframes orbit-packet { to { transform: rotate(360deg); } }
@keyframes core-pulse { 50% { transform: scale(1.35); opacity: .55; } }
@keyframes load-chat { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.chat-ready { display: flex; flex-direction: column; min-height: 0; }
.efe-ai-messages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--chat-edge) transparent;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
  padding: 21px 17px;
}
.chat-message { align-self: flex-start; max-width: 94%; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.chat-message.user { align-self: flex-end; max-width: 88%; }
.chat-message-name { font-size: 10px; font-weight: 650; color: var(--muted); padding-inline: 3px; }
.efe-ai-messages :deep(.efe-ai-msg) {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 14px;
  padding: 11px 13px;
  font-size: 13px;
  line-height: 1.65;
}
.efe-ai-messages :deep(.efe-ai-msg.assistant) { background: var(--chat-raised); color: var(--text); border: 1px solid var(--chat-edge); border-top-left-radius: 4px; }
.efe-ai-msg.user { background: var(--blue2); color: #fff; border-bottom-right-radius: 4px; }
.efe-ai-msg.error { color: #ffd3d6; background: #332326; }
.chat-thinking { display: flex; align-items: center; gap: 9px; color: var(--muted); font-size: 12px; }
.thinking-dots { display: flex; align-items: center; gap: 3px; }
.thinking-dots i { width: 4px; height: 4px; border-radius: 50%; background: var(--blue); animation: thinking 1.2s ease-in-out infinite; }
.thinking-dots i:nth-child(2) { animation-delay: .15s; }
.thinking-dots i:nth-child(3) { animation-delay: .3s; }
@keyframes thinking { 0%, 70%, 100% { opacity: .35; transform: translateY(0); } 35% { opacity: 1; transform: translateY(-3px); } }
.efe-ai-examples { display: grid; gap: 7px; width: 100%; padding-top: 3px; }
.chat-example-label { color: var(--muted); font: 500 10px/1.5 var(--mono); letter-spacing: .08em; text-transform: uppercase; margin-bottom: 3px; }
.efe-ai-examples button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  min-height: 44px;
  border: 1px solid var(--chat-edge);
  border-radius: 10px;
  padding: 9px 11px;
  background: transparent;
  color: var(--soft);
  cursor: pointer;
  font: 500 12px/1.45 var(--sans);
  overflow-wrap: anywhere;
}
.efe-ai-examples button:hover { color: var(--text); border-color: var(--blue); background: color-mix(in srgb, var(--blue) 7%, var(--chat-bg)); }
.efe-ai-examples button svg { color: var(--blue); flex-shrink: 0; }
.efe-ai-notice { color: #d7b67b; font-size: 12px; overflow-wrap: anywhere; }
.chat-composer { flex-shrink: 0; padding: 13px 14px 12px; border-top: 1px solid var(--chat-edge); background: var(--chat-bg); }
.efe-ai-form {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--chat-edge);
  border-radius: 13px;
  padding: 5px;
  background: var(--chat-raised);
}
.efe-ai-form:focus-within { border-color: var(--blue); }
.efe-ai-form input { min-width: 0; flex: 1; border: 0; background: transparent; color: var(--text); padding: 10px 8px; font: 14px var(--sans); outline: none; }
.efe-ai-form input::placeholder { color: var(--muted); }
.efe-ai-form button {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 9px;
  background: var(--blue2);
  color: #fff;
  cursor: pointer;
}
.efe-ai-form button:disabled { opacity: .38; cursor: not-allowed; }
.efe-ai-foot { color: var(--muted); text-align: center; font-size: 10px; line-height: 1.5; padding-top: 9px; overflow-wrap: anywhere; }
.efe-ai-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.efe-ai-launch {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 50px;
  margin-left: auto;
  border: 1px solid color-mix(in srgb, var(--blue) 75%, #fff 10%);
  border-radius: 14px;
  background: var(--blue2);
  color: #fff;
  box-shadow: 0 8px 28px #0005;
  padding: 0 14px;
  font: 650 13px var(--sans);
  cursor: pointer;
}
.launch-icon { width: 22px; height: 22px; display: grid; place-items: center; position: relative; flex: 0 0 22px; }
.launch-icon svg { position: absolute; inset: 1px; transition: opacity .22s ease, transform .28s ease; }
.launch-label { display: block; max-width: 140px; white-space: nowrap; overflow: hidden; opacity: 1; transition: max-width .28s ease, opacity .18s ease, margin .28s ease; }
.chat-panel-enter-active { transition: opacity .28s ease, transform .36s cubic-bezier(.16, 1, .3, 1); }
.chat-panel-leave-active { transition: opacity .24s ease, transform .28s cubic-bezier(.4, 0, .7, 1); pointer-events: none; }
.chat-panel-enter-from, .chat-panel-leave-to { opacity: 0; transform: translateY(15px) scale(.95); }
.chat-stage-enter-active { transition: opacity .3s ease, transform .3s cubic-bezier(.16, 1, .3, 1); }
.chat-stage-leave-active { transition: opacity .22s ease; pointer-events: none; z-index: 2; }
.chat-stage-enter-from { opacity: 0; transform: translateY(9px); }
.chat-stage-leave-to { opacity: 0; }
:global([data-theme="light"] .efe-ai-msg.error) { background: #fde9e9; color: #952c35; }
:global([data-theme="light"] .efe-ai-notice) { color: #865c1b; }
@media (max-width: 600px), (max-height: 500px) {
  .efe-ai { right: max(12px, env(safe-area-inset-right, 0px)); bottom: calc(10px + env(safe-area-inset-bottom, 0px)); }
  .efe-ai-panel { position: fixed; inset: auto max(12px, env(safe-area-inset-right, 0px)) calc(72px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px)); width: auto; height: min(610px, calc(100dvh - 86px - env(safe-area-inset-bottom, 0px) - env(safe-area-inset-top, 0px))); border-radius: 17px; }
  .efe-ai-head { padding: 10px 12px; }
  .efe-ai-messages { padding: 15px 12px; }
  .chat-composer { padding: 9px 10px; }
  .efe-ai-form input { font-size: 16px; }
}
/* When the introduction leaves the viewport the compact launcher sits beside the brand. */
.efe-ai { inset: 10px auto auto calc(max(var(--gutter), (100vw - var(--max)) / 2) + 92px); }
.efe-ai-panel { width: min(420px, calc(100vw - 32px)); position: fixed; inset: auto 16px max(16px, env(safe-area-inset-bottom)) auto; height: min(610px, calc(100dvh - 36px)); }
.efe-ai > .efe-ai-launch {
  width: 44px; min-height: 44px; padding: 0; border-radius: 14px; gap: 0; box-shadow: none;
  animation: dock-in .25s ease-out;
}
.efe-ai > .efe-ai-launch .launch-label { display: none; }
#ai-entry .efe-ai-launch {
  min-height: 48px; border-radius: 10px; color: var(--blue);
  background: color-mix(in srgb, var(--blue) 9%, var(--bg)); box-shadow: none;
}
#ai-entry .efe-ai-launch:hover { background: color-mix(in srgb, var(--blue) 17%, var(--bg)); }
@keyframes dock-in { from { opacity: 0; transform: translateY(5px) scale(.82); } }
@media (prefers-reduced-motion: no-preference) {
  #ai-entry .efe-ai-launch { opacity: var(--entry-opacity, 1); transition: opacity .14s ease; }
}
@media (max-width:1120px) { .efe-ai { top: 7px; } }
@media (max-width:480px) { .efe-ai { left: calc(var(--gutter) + 78px); } }
@media (prefers-reduced-motion: reduce) { .efe-ai > .efe-ai-launch { animation: none; } }
@media (max-height: 450px) {
  .chat-loader { gap: 9px; padding: 8px; }
  .loader-network { width: 66px; }
  .loader-copy strong { font-size: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .loader-core, .loader-packet, .loader-progress span, .thinking-dots i { animation: none; }
  .loader-progress span { transform: scaleX(.5); }
  .chat-stage-enter-active, .chat-stage-leave-active, .chat-panel-enter-active, .chat-panel-leave-active, .launch-icon svg, .launch-label { transition: none; }
}
.chat-clear, .suggestion { cursor: pointer; font: 500 13px var(--sans); color: var(--soft); border: 1px solid var(--border); border-radius: 12px; background: var(--chat-bg); }
.chat-clear { flex: none; display: grid; place-items: center; width: 36px; height: 36px; margin-left: auto; }
.suggestion { text-align: left; padding: 10px 12px; }
.chat-clear:hover, .suggestion:hover { border-color: var(--blue); color: var(--blue); }
</style>
