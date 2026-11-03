import { promises as fs } from "fs";
import path from "path";
import type { FormData } from "./validate";

export type ConsultRecord = FormData & {
  id: string;
  submittedAt: string;
  source: "rawabi-sous-website";
};

export function consultStorePath() {
  return process.env.CONSULT_STORE_PATH?.trim() || path.join(process.cwd(), "data", "consult-submissions.jsonl");
}

export async function saveConsultRequest(data: FormData, submittedAt: Date) {
  const record: ConsultRecord = {
    ...data,
    id: `${submittedAt.getTime()}-${Math.random().toString(36).slice(2, 10)}`,
    submittedAt: submittedAt.toISOString(),
    source: "rawabi-sous-website",
  };

  try {
    const file = consultStorePath();
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
    return { stored: true as const, record };
  } catch {
    return { stored: false as const, record };
  }
}
