import { CONSENT_DEFAULTS_SCRIPT, gtmHeadSnippet } from "./tracking";

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

const snippet = gtmHeadSnippet("GTM-NLKWCH3L");
assert(snippet.includes("GTM-NLKWCH3L"), "head snippet must use the new container");
assert(snippet.split("GTM-NLKWCH3L").length === 2, "container ID must appear once");
assert(snippet.split("googletagmanager.com/gtm.js").length === 2, "gtm.js must be requested once");
assert(!snippet.includes("GTM-P85JXR3L"), "old container must not be installed");
assert(!snippet.includes("googletagmanager.com/gtag/js"), "standalone gtag.js must not be installed");
assert(!snippet.includes("noscript"), "GTM must not add a body install");
assert(gtmHeadSnippet("") === "", "empty ID must not install GTM");
assert(gtmHeadSnippet("not a valid id") === "", "unsafe ID must not install GTM");
assert(CONSENT_DEFAULTS_SCRIPT.includes("ad_storage:'denied'"), "marketing storage must start denied");
assert(CONSENT_DEFAULTS_SCRIPT.includes("analytics_storage:'denied'"), "analytics storage must start denied");

console.log("tracking tests passed");
