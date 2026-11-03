import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { parseConsultPayload, validate, type FormData } from "./validate";
import { buildConsultEmail } from "./mail";
import { saveConsultRequest } from "./consult-store";

const base = (): FormData => ({
  business: "عيادة النور",
  contact: "محمد أحمد",
  contactRepresentativeName: "",
  mobile: "+966512345678",
  service: "pay",
});

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

const emptyRep = validate(base());
assert(Object.keys(emptyRep).length === 0, "empty representative should be valid");

const withRep = validate({ ...base(), contactRepresentativeName: "سارة علي" });
assert(Object.keys(withRep).length === 0, "representative name should be optional and valid");

const egypt = parseConsultPayload({ ...base(), mobile: "+201012345678" });
assert(egypt?.mobile === "+201012345678", `Egypt number stored, got ${egypt?.mobile}`);

const saudi = parseConsultPayload({ ...base(), mobile: "+966 51 234 5678" });
assert(saudi?.mobile === "+966512345678", `Saudi number stored, got ${saudi?.mobile}`);

const uae = parseConsultPayload({ ...base(), mobile: "+971501234567" });
assert(uae?.mobile === "+971501234567", `UAE number stored, got ${uae?.mobile}`);

const missingRep = parseConsultPayload({
  business: "عيادة النور",
  contact: "محمد أحمد",
  mobile: "+201012345678",
  service: "pay",
});
assert(missingRep?.contactRepresentativeName === "", "missing representative becomes empty string");
assert(missingRep?.mobile === "+201012345678", "Egypt number accepted without representative");

const withRepParsed = parseConsultPayload({ ...base(), contactRepresentativeName: " سارة علي ", mobile: "+97150 123 4567" });
assert(withRepParsed?.contactRepresentativeName === "سارة علي", "representative is trimmed");
assert(withRepParsed?.mobile === "+971501234567", "UAE number normalized to E.164");

const saudiLocalRejected = validate({ ...base(), mobile: "0512345678" });
assert(!!saudiLocalRejected.mobile, "national number without country code should be rejected");

const invalid = parseConsultPayload({ ...base(), mobile: "+12" });
assert(invalid === null, "invalid international number rejected");

const nullRep = parseConsultPayload({
  business: "عيادة النور",
  contact: "محمد أحمد",
  contactRepresentativeName: null,
  mobile: "+966512345678",
  service: "pay",
});
assert(nullRep?.contactRepresentativeName === "", "null representative is accepted as empty");

const emailEmpty = buildConsultEmail(base(), new Date("2026-11-03T10:00:00+03:00"));
assert(emailEmpty.text.includes("اسم ممثل التواصل: غير محدد"), "email text has empty representative");
assert(emailEmpty.html.includes("+966512345678"), "email html includes E.164 phone");

const emailFull = buildConsultEmail(
  { ...base(), contactRepresentativeName: "سارة علي", mobile: "+201012345678" },
  new Date("2026-11-03T10:00:00+03:00"),
);
assert(emailFull.text.includes("اسم ممثل التواصل: سارة علي"), "email text includes representative");
assert(emailFull.html.includes("سارة علي"), "email html includes representative");
assert(emailFull.html.includes("+201012345678"), "email html includes Egypt number");
assert(emailFull.subject === "طلب استشارة جديد - روابي سوس", "email subject preserved");

async function testStore() {
  const storeFile = path.join(os.tmpdir(), `rawabi-consult-test-${Date.now()}.jsonl`);
  process.env.CONSULT_STORE_PATH = storeFile;
  const storedEmpty = await saveConsultRequest(base(), new Date("2026-11-03T10:00:00+03:00"));
  assert(storedEmpty.stored, "empty representative record is stored");
  assert(storedEmpty.record.contactRepresentativeName === "", "stored representative can be empty");
  assert(storedEmpty.record.mobile === "+966512345678", "stored Saudi number keeps country code");

  const storedEgypt = await saveConsultRequest(
    { ...base(), contactRepresentativeName: "سارة علي", mobile: "+201012345678" },
    new Date("2026-11-03T10:01:00+03:00"),
  );
  assert(storedEgypt.record.mobile === "+201012345678", "stored Egypt number keeps country code");
  assert(storedEgypt.record.contactRepresentativeName === "سارة علي", "stored representative name");

  const storedUae = await saveConsultRequest(
    { ...base(), mobile: "+971501234567" },
    new Date("2026-11-03T10:02:00+03:00"),
  );
  assert(storedUae.record.mobile === "+971501234567", "stored UAE number keeps country code");

  const lines = (await fs.readFile(storeFile, "utf8")).trim().split("\n");
  assert(lines.length === 3, "three records appended to store");
  await fs.unlink(storeFile).catch(() => undefined);
}

testStore().then(() => console.log("validate tests passed"));
