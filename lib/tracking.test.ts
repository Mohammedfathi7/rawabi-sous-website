import { shouldLoadGtm } from "./tracking";

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(!shouldLoadGtm({ analytics: false, marketing: false }, "GTM-P85JXR3L"), "no consent must not load GTM");
assert(shouldLoadGtm({ analytics: true, marketing: false }, "GTM-P85JXR3L"), "analytics consent may load GTM container");
assert(shouldLoadGtm({ analytics: false, marketing: true }, "GTM-P85JXR3L"), "marketing consent may load GTM container");
assert(shouldLoadGtm({ analytics: true, marketing: true }, "GTM-P85JXR3L"), "accept-all may load GTM container");
assert(!shouldLoadGtm({ analytics: true, marketing: true }, ""), "empty ID must not load GTM");
assert(!shouldLoadGtm({ analytics: true, marketing: true }, "not a valid id"), "unsafe ID must not load GTM");

console.log("tracking tests passed");
