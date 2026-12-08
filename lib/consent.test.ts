import { createConsent, parseConsent } from "./consent";

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(parseConsent(null) === null, "null input should be empty");
assert(parseConsent("{") === null, "invalid JSON should be empty");
assert(parseConsent(JSON.stringify({ version: 1, analytics: true })) === null, "incomplete payload should be empty");
assert(parseConsent(JSON.stringify({ version: 99, necessary: true, analytics: false, marketing: false, timestamp: "2026-11-28" })) === null, "wrong version should be empty");

const saved = createConsent(true, false, "2026-11-28T10:00:00.000Z");
const parsed = parseConsent(JSON.stringify(saved));
assert(parsed?.analytics === true, "analytics should persist");
assert(parsed?.marketing === false, "marketing should persist");
assert(parsed?.necessary === true, "necessary should stay enabled");
assert(parsed?.timestamp === "2026-11-28T10:00:00.000Z", "timestamp should persist");

console.log("consent tests passed");
