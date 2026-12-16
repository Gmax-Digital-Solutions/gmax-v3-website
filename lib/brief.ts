/** The Contact "project brief": shared by the form (client) and the server action. */

export const NEEDS = ["a new website", "more leads", "the full revenue engine", "help deciding"] as const;
/** Budget ranges in US dollars (confirmed Dec 10, 2026). */
export const BUDGETS = ["$500–$1,000", "$1,000–$5,000", "$5,000–$10,000", "$10,000–$20,000", "$20,000+", "let’s talk"] as const;

export type Brief = {
  name: string;
  company: string;
  need: string;
  budget: string;
  email: string;
  goal: string;
  /** Where the visitor came from, e.g. "Free site preview" from the Home section. */
  source: string;
};

export type BriefState = { ok: true } | { ok: false; error: string } | null;

export const LIMITS = { name: 100, company: 120, email: 254, goal: 300, source: 60 } as const;

export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/** What's still missing before the brief can be sent (in reading order). */
export function missingFields(b: Pick<Brief, "name" | "email" | "need">) {
  const m: string[] = [];
  if (!b.name.trim()) m.push("your name");
  if (!emailOk(b.email)) m.push("a valid email");
  if (!b.need) m.push("what you need");
  return m;
}

/** "a, b and c" */
export const listJoin = (items: string[]) => items.join(", ").replace(/, ([^,]*)$/, " and $1");

/** Reads and cleans a submitted brief. Returns the brief, or the list of what's missing/invalid. */
export function parseBrief(fd: FormData): { brief: Brief } | { missing: string[] } {
  const s = (k: keyof typeof LIMITS | "need" | "budget") => String(fd.get(k) ?? "").trim();
  const clip = (v: string, k: keyof typeof LIMITS) => v.slice(0, LIMITS[k]);
  const need = s("need");
  const budget = s("budget");
  const brief: Brief = {
    name: clip(s("name"), "name"),
    company: clip(s("company"), "company"),
    need: (NEEDS as readonly string[]).includes(need) ? need : "",
    budget: (BUDGETS as readonly string[]).includes(budget) ? budget : "",
    email: clip(s("email"), "email"),
    goal: clip(s("goal"), "goal"),
    source: clip(s("source"), "source"),
  };
  const missing = missingFields(brief);
  return missing.length ? { missing } : { brief };
}
