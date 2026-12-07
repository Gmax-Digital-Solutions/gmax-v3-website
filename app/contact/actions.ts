"use server";

import { headers } from "next/headers";
import { listJoin, parseBrief, type BriefState } from "@/lib/brief";
import { deliverBrief, verifyTurnstile } from "@/lib/leads";

const FALLBACK = "Something went wrong sending your brief. Please try again in a moment, or email us at [hello@yourdomain.com].";

/** Contact brief → spam check → CRM + team email. */
export async function sendBrief(_prev: BriefState, fd: FormData): Promise<BriefState> {
  // Honeypot: real visitors never see or fill this field. Pretend it worked so bots learn nothing.
  if (String(fd.get("website") ?? "").trim()) return { ok: true };

  const parsed = parseBrief(fd);
  if ("missing" in parsed) return { ok: false, error: `Almost there. Please add ${listJoin(parsed.missing)}.` };

  const h = await headers();
  const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? undefined;
  const human = await verifyTurnstile(String(fd.get("cf-turnstile-response") ?? ""), ip);
  if (!human) return { ok: false, error: "We couldn’t confirm you’re not a bot. Please try again." };

  const result = await deliverBrief(parsed.brief);
  return result === "sent" ? { ok: true } : { ok: false, error: FALLBACK };
}
