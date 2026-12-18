import { gwsChapters } from "../src/data/gws.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../worker/efe-ai/src/index.js";
import {
  chatMessages,
  projectAnswer,
  chatError,
} from "../src/composables/chat.js";
import { kiChapters } from "../src/data/ki.js";
import { sbcChapters } from "../src/data/sbc.js";

const user = (content) => ({ role: "user", content });
const assistant = (content) => ({ role: "assistant", content });
function send(messages, overrides = {}, origin = "https://efeavci.github.io") {
  const request = new Request("https://example.org", {
    method: "POST",
    headers: { Origin: origin },
    body: JSON.stringify({ messages }),
  });
  return worker.fetch(request, {
    AI: { run: async () => ({ response: "ok" }) },
    AI_RATE_LIMITER: { limit: async () => ({ success: true }) },
    ...overrides,
  });
}

test("Assistant replies have a separate length limit", async () => {
  for (const n of [501, 980, 2500, 2501]) {
    const reply = await send([user("A"), assistant("x".repeat(n)), user("B")]);
    assert.equal(reply.status, n > 2500 ? 400 : 200);
  }
});
test("Reject malformed input before calling the AI", async () => {
  for (const messages of [
    [],
    [null],
    [user(" ")],
    [user("x".repeat(501))],
    [assistant("x")],
    [{ role: "system", content: "x" }],
  ]) {
    assert.equal((await send(messages)).status, 400);
  }
});
test("Reject excessive UTF-8 payloads", async () => {
  assert.equal((await send([user("字".repeat(8100))])).status, 413);
});
test("Validate request origin and bindings", async () => {
  assert.equal(
    (await send([user("?")], {}, "https://example.org")).status,
    403,
  );
  assert.equal((await send([user("?")], { AI: null })).status, 503);
  assert.equal(
    (await send([user("?")], { AI_RATE_LIMITER: null })).status,
    503,
  );
});
test("Rate limit and empty model output", async () => {
  assert.equal(
    (
      await send([user("?")], {
        AI_RATE_LIMITER: { limit: () => ({ success: false }) },
      })
    ).status,
    429,
  );
  assert.equal(
    (await send([user("?")], { AI: { run: () => ({ response: " " }) } }))
      .status,
    502,
  );
});
test("History retains whole turns within legacy and UTF-8 limits", () => {
  const history = Array.from({ length: 5 }, () => [
    user("例".repeat(500)),
    assistant("例".repeat(980)),
  ]).flat();
  const messages = chatMessages(history, "Weiter");
  assert.equal(messages.length, 5);
  assert.equal(messages[0].role, "user");
  assert.equal(messages.at(-2).content.length, 500);
  assert.equal(history.at(-1).content.length, 980);
  assert.ok(Buffer.byteLength(JSON.stringify({ messages })) <= 8000);
});
test("Portfolio knowledge includes all six projects and distinguishes 3CX uses", () => {
  const answer = (q) => projectAnswer(q, (x) => x);
  assert.equal(
    answer("Welche Projekte hat Efe entwickelt?").split("\n\n").length,
    6,
  );
  assert.match(answer("Google Workspace"), /Microsoft/);
  assert.match(answer("3CX Migration"), /Rechenzentrum/);
  assert.doesNotMatch(answer("3CX Migration"), /Whisper/);
  assert.match(answer("Wie funktioniert der SBC?"), /Tunnel/);
  assert.match(answer("Was ist Whisper?"), /ElevenLabs/);
  assert.match(
    answer("Was automatisiert Efe beim Onboarding?"),
    /HR-Meldungen/,
  );
  assert.equal(answer("Was studiert Efe?"), "");
});
for (const lang of ["en", "fr", "it"]) {
  test("Translated project chapters and chat states · " + lang, () => {
    const dict = JSON.parse(
      readFileSync("public/locales/" + lang + ".json", "utf8"),
    );
    const keys = [...kiChapters, ...sbcChapters, ...gwsChapters].flatMap((c) => [
      c.short,
      c.title,
      c.lead,
      ...c.points,
    ]);
    for (const key of [
      ...keys,
      ...[400, 429, 504, 503].map(chatError),
      "Aus der Projektdokumentation",
      "IP-Telefone",
      "Anruf",
    ])
      assert.ok(dict[key], key);
  });
}

test("Hot Chilli Pepper keeps the restaurant name distinct from the street address", () => {
  const answer = projectAnswer("Was ist Hot Chilli Pepper?", (text) => text);
  assert.match(
    answer,
    /Hot Chilli Pepper ist ein Restaurant an der Bernstrasse 43 in Ostermundigen/,
  );
  assert.match(
    projectAnswer("Wo wird Hot Chilli Pepper gehostet?", (text) => text),
    /Infomaniak/,
  );
});
