import { gwsChapters } from "../data/gws.js";
import { hotChapters } from "../data/hotchilli.js";
import { kiChapters } from "../data/ki.js";
import { sbcChapters } from "../data/sbc.js";

// Older deployments accept only 500 characters per history message.
// Keep the complete answer in the UI and send only complete conversation turns.
export function chatMessages(history, question) {
  const messages = [{ role: "user", content: question }];
  for (let i = history.length - 2; i >= 0 && messages.length < 7; i -= 2) {
    const pair = history.slice(i, i + 2).map(({ role, content }) => ({
      role,
      content: content.slice(0, 500).replace(/[\uD800-\uDBFF]$/, ""),
    }));
    const json = JSON.stringify({ messages: [...pair, ...messages] });
    if (new TextEncoder().encode(json).length > 8000) break;
    messages.unshift(...pair);
  }
  return messages;
}

// Answer recurring project questions from the translated portfolio itself.
export function projectAnswer(text, t) {
  const q = text.toLowerCase();
  if (
    /öffentlich|public|pubblic|demo/.test(q) &&
    /projekte|projects|projets|progetti|davon|dieser|these|quels|quali/.test(q)
  ) {
    return t(
      "Öffentlich zugänglich sind EcoCharge und Hot Chilli Pepper. Monitoring, KI & Automatisierung, das 3CX-SBC-Projekt und die Migration zu Google Workspace sind interne Arbeiten.",
    );
  }
  // Do not turn a request for figures or a comparison into a generic summary.
  if (
    /wie viele|kosten|vergleiche?|how many|compare|costs?|combien|quanti|quanto|confronta/.test(
      q,
    )
  )
    return "";
  if (/hot chill?i pepper/.test(q) && !/monitoring|ecocharge|3cx/.test(q)) {
    const technical = /techn|stack|framework|programm|html|css|javascript/.test(
      q,
    );
    const hosting = /host|server|sicher|security|sécurité|sicurezza/.test(q);
    const design = /design|gestalt|layout/.test(q);
    const chapters = hosting ? [4] : technical ? [1, 3] : design ? [2] : [0, 1];
    return chapters.map((index) => t(hotChapters[index].lead)).join("\n\n");
  }
  if (/google workspace|microsoft.*google|migr.*workspace/.test(q))
    return [t("Migration zu Google Workspace"), ...gwsChapters.slice(0, 2).map((c) => t(c.lead))].join("\n\n");
  if (/3cx|raspberry|\bsbcs?\b/.test(q) && /migr|cloud|rechenzentrum|data cent/.test(q))
    return [t("3CX SBC auf Raspberry Pi"), t(sbcChapters[0].lead), t(sbcChapters[2].lead)].join("\n\n");
  const sbc = /\bsbcs?\b|raspberry|session border/.test(q);
  const voice =
    /whisper|elevenlabs|ollama|sprachassistent|voice assistant|assistant vocal|assistente vocale/.test(
      q,
    );
  const automation = /onboarding|offboarding|ticket|hr-meld/.test(q);
  const sections = [];
  if (sbc || (q.includes("3cx") && !voice && !automation)) {
    sections.push([
      t("3CX SBC auf Raspberry Pi"),
      t(sbcChapters[2].lead),
      t(sbcChapters[1].lead),
    ]);
  }
  if (voice || (q.includes("3cx") && !sbc && !automation)) {
    sections.push([
      t(kiChapters[1].title),
      t(kiChapters[1].lead),
      t(kiChapters[1].points[0]),
    ]);
  }
  if (q.includes("intranet"))
    sections.push([t(kiChapters[2].title), t(kiChapters[2].lead)]);
  if (automation)
    sections.push([
      t(kiChapters[3].title),
      ...kiChapters[3].points.slice(0, 2).map(t),
    ]);
  if (/claude code|system.prompt/.test(q))
    sections.push([
      t(kiChapters[4].title),
      t(kiChapters[4].lead),
      ...kiChapters[4].points.map(t),
    ]);
  if (
    /\b(ki|ia|ai)\b/.test(q) &&
    /automati|projekt|project|projet|progett/.test(q) &&
    !sections.length
  ) {
    sections.push([
      t("KI & Automatisierung"),
      t(kiChapters[1].lead),
      t(kiChapters[2].lead),
      ...kiChapters[3].points.slice(0, 2).map(t),
    ]);
  }
  if (sections.length)
    return sections.map((parts) => parts.join("\n")).join("\n\n");
  if (
    /\b(projekte|projekten|projects|projets|progetti)\b/.test(q) &&
    /welche|alle|jedes|übersicht|what|which|list|all\b|quels|tous|quali|tutti/.test(
      q,
    ) &&
    !/öffentlich|public|pubblic|demo|intern/.test(q)
  ) {
    return [
      [t("KI & Automatisierung"), "Whisper, Ollama, ElevenLabs, 3CX"],
      ["Monitoring", "Django, Python, PostgreSQL, Chart.js"],
      ["Hot Chilli Pepper", "HTML, CSS, JavaScript"],
      ["EcoCharge", "PHP, MySQL, Smartcar, Open-Meteo"],
      [t("3CX SBC auf Raspberry Pi"), "Linux, SIP, VoIP"],
      [t("Migration zu Google Workspace"), "Microsoft 365, Google Workspace"],
    ]
      .map(([name, tools]) => name + " · " + tools)
      .join("\n\n");
  }
  return "";
}

export function chatError(status) {
  if (status === 429)
    return "Zu viele Anfragen. Bitte versuche es in einer Minute erneut.";
  if (status === 400 || status === 413)
    return "Die Anfrage wurde abgelehnt. Bitte stelle eine kürzere Frage.";
  if (status === 408 || status === 504)
    return "Die Antwort dauert zu lange. Bitte versuche es erneut.";
  return "Die KI ist gerade nicht erreichbar. Bitte versuche es später erneut.";
}
