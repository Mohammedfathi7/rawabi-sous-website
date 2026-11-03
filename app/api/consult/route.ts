import { NextResponse } from "next/server";
import { parseConsultPayload } from "@/lib/validate";
import { sendConsultEmail } from "@/lib/mail";
import { saveConsultRequest } from "@/lib/consult-store";

export const runtime = "nodejs";

const recent = new Map<string, number>();
const DUP_WINDOW_MS = 60_000;
const MAX_BODY_BYTES = 8_192;

function tooSoon(mobile: string) {
  const now = Date.now();
  const key = mobile.replace(/[\s-]/g, "");
  const last = recent.get(key);
  if (last && now - last < DUP_WINDOW_MS) return true;
  recent.set(key, now);
  if (recent.size > 200) {
    for (const [k, t] of recent) {
      if (now - t > DUP_WINDOW_MS) recent.delete(k);
    }
  }
  return false;
}

export async function POST(req: Request) {
  const raw = await req.text().catch(() => "");
  if (!raw || Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const data = parseConsultPayload(json);
  if (!data) return NextResponse.json({ error: "invalid" }, { status: 400 });

  if (tooSoon(data.mobile)) {
    return NextResponse.json({ error: "duplicate" }, { status: 429 });
  }

  const submittedAt = new Date();
  await saveConsultRequest(data, submittedAt);
  const result = await sendConsultEmail(data, submittedAt);
  if (!result.ok && result.reason === "not_configured") {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }
  if (!result.ok) {
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
