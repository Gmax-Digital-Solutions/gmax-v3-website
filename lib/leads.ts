/**
 * Server-side lead delivery for the Contact brief (CLAUDE.md → Forms and leads).
 * Each destination is switched on by its environment variables (see .env.example):
 *   - Cloudflare Turnstile spam check: TURNSTILE_SECRET_KEY (+ NEXT_PUBLIC_TURNSTILE_SITE_KEY for the widget)
 *   - HubSpot CRM contact:              HUBSPOT_TOKEN (private app token with crm.objects.contacts.write)
 *   - Resend email to the team:        RESEND_API_KEY, LEADS_FROM_EMAIL, LEADS_TO_EMAIL
 *   - Supabase row (shared with the old gmaxdigitals.com site): NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 * The instant follow-up email to the visitor is not sent yet: its wording is still an open decision (docs/HANDOFF.md).
 * Only import this from server code (server actions).
 */
import type { Brief } from "./brief";

const env = (k: string) => process.env[k]?.trim() || "";

export const turnstileOn = () => !!env("TURNSTILE_SECRET_KEY");

/** True when Cloudflare confirms the token (or when Turnstile isn't configured). */
export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  const secret = env("TURNSTILE_SECRET_KEY");
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const data = (await res.json()) as { success?: boolean };
    return !!data.success;
  } catch {
    return false;
  }
}

const summary = (b: Brief) =>
  [
    `Name: ${b.name}`,
    `Company: ${b.company || "—"}`,
    `Needs: ${b.need}`,
    `Budget: ${b.budget || "—"}`,
    `Email: ${b.email}`,
    `90-day goal: ${b.goal || "—"}`,
    `Source: ${b.source || "Contact page"}`,
  ].join("\n");

async function toHubSpot(b: Brief): Promise<boolean> {
  const token = env("HUBSPOT_TOKEN");
  const [firstname, ...rest] = b.name.split(/\s+/);
  const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ properties: { email: b.email, firstname, lastname: rest.join(" "), company: b.company } }),
  });
  // 409: the contact already exists, which is fine for a returning lead.
  return res.ok || res.status === 409;
}

async function toResend(b: Brief): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env("LEADS_FROM_EMAIL"),
      to: env("LEADS_TO_EMAIL").split(",").map((s) => s.trim()),
      reply_to: b.email,
      subject: `New project brief: ${b.company || b.name}`,
      text: summary(b),
    }),
  });
  return res.ok;
}

/**
 * One row in public.project_briefs: the V3 table in the same Supabase database as the old site (whose tables,
 * contact_messages included, are left untouched). Every brief field has its own column; empty optional fields
 * (company, budget, goal) are sent as null. id, created_at and status ('new') are filled by the database.
 * Insert only, through the REST endpoint, never select/update/upsert/delete. The table has RLS on with no policies,
 * so only the service role key can write to it; that key is server-only (no NEXT_PUBLIC_ prefix) and never reaches the browser.
 */
async function toSupabase(b: Brief): Promise<boolean> {
  const url = env("NEXT_PUBLIC_SUPABASE_URL").replace(/\/+$/, "");
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  const res = await fetch(`${url}/rest/v1/project_briefs`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      full_name: b.name,
      email: b.email,
      company: b.company || null,
      need: b.need,
      budget: b.budget || null,
      goal: b.goal || null,
      source: b.source || "Contact page",
    }),
  });
  // Status only: the response body can echo the submitted values.
  if (!res.ok) console.error(`[brief] Supabase insert returned ${res.status}.`);
  return res.ok;
}

/**
 * Sends the brief to every configured destination. Delivered when at least one succeeds.
 * With nothing configured: development logs the brief and succeeds; production fails, so no lead is silently lost.
 */
export async function deliverBrief(b: Brief): Promise<"sent" | "failed"> {
  const jobs: { name: string; run: () => Promise<boolean> }[] = [];
  if (env("HUBSPOT_TOKEN")) jobs.push({ name: "HubSpot", run: () => toHubSpot(b) });
  if (env("RESEND_API_KEY") && env("LEADS_FROM_EMAIL") && env("LEADS_TO_EMAIL")) jobs.push({ name: "Resend", run: () => toResend(b) });
  if (env("NEXT_PUBLIC_SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY")) jobs.push({ name: "Supabase", run: () => toSupabase(b) });

  if (!jobs.length) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[brief] No lead destination configured; brief not sent anywhere:\n${summary(b)}`);
      return "sent";
    }
    console.error(
      "[brief] No lead destination configured (HUBSPOT_TOKEN, RESEND_API_KEY + LEADS_FROM_EMAIL + LEADS_TO_EMAIL, or NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY).",
    );
    return "failed";
  }

  const results = await Promise.all(
    jobs.map(async (j) => {
      try {
        const ok = await j.run();
        if (!ok) console.error(`[brief] ${j.name} rejected the brief.`);
        return ok;
      } catch (e) {
        // Error name only: a fetch error can carry request details.
        console.error(`[brief] ${j.name} failed: ${e instanceof Error ? e.name : "unknown error"}`);
        return false;
      }
    }),
  );
  return results.some(Boolean) ? "sent" : "failed";
}
