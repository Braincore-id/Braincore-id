import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./index.js";

const valid = { name: "Budi", email: "budi@example.com", subject: "Halo", message: "Baris 1\nBaris 2" };

async function submit(fields = valid, { path = "/terima-kasih", origin = "https://braincore.id", allowed = true, send } = {}) {
  const sent = [];
  const body = new URLSearchParams(fields).toString();
  const headers = { "Content-Type": "application/x-www-form-urlencoded", "Content-Length": String(body.length) };
  if (origin) headers.Origin = origin;
  const env = {
    CONTACT_TO: "owner@example.com",
    ASSETS: { fetch: async (input) => new Response(new URL(input.url ?? input).pathname) },
    CONTACT_LIMIT: { limit: async () => ({ success: allowed }) },
    EMAIL: { send: send ?? (async (mail) => void sent.push(mail)) },
  };
  const response = await worker.fetch(new Request(`https://braincore.id${path}`, { method: "POST", headers, body }), env);
  return { response, sent, body: await response.text() };
}

test("a valid message is sent once and lands on the thank-you page", async () => {
  const { response, sent } = await submit();
  assert.equal(response.status, 303);
  assert.equal(response.headers.get("Location"), "https://braincore.id/terima-kasih");
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "owner@example.com");
  assert.equal(sent[0].replyTo, "budi@example.com");
  assert.match(sent[0].text, /Baris 1\nBaris 2/);
});

test("a failed send never shows the thank-you page", async () => {
  const { response, body } = await submit(valid, { path: "/en/thank-you", send: async () => { throw new Error("down"); } });
  assert.equal(response.status, 502);
  assert.equal(body, "/en/message-failed");
});

test("the honeypot looks successful but sends nothing", async () => {
  const { response, sent } = await submit({ ...valid, "bot-field": "x" });
  assert.equal(response.status, 303);
  assert.equal(sent.length, 0);
});

test("line breaks cannot reach the subject", async () => {
  const { sent } = await submit({ ...valid, subject: "Halo\r\nBcc: x@example.com" });
  assert.equal(sent[0].subject, "[braincore.id] Halo Bcc: x@example.com");
});

for (const [name, fields, options, status] of [
  ["another origin", valid, { origin: "https://evil.example" }, 403],
  ["a missing origin", valid, { origin: null }, 403],
  ["an empty field", { ...valid, message: " " }, {}, 400],
  ["two addresses", { ...valid, email: "a@example.com,b@example.com" }, {}, 400],
  ["an oversized body", { ...valid, message: "x".repeat(100_001) }, {}, 413],
  ["too many attempts", valid, { allowed: false }, 429],
]) {
  test(`${name} is refused`, async () => {
    const { response, sent } = await submit(fields, options);
    assert.equal(response.status, status);
    assert.equal(sent.length, 0);
  });
}
