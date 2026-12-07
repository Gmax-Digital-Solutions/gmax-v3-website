/**
 * Client case studies for /case-studies and /case-studies/[client].
 *
 * There are no real case studies yet, so the only entries are drafts: [bracketed] placeholder templates that show
 * the layout. Drafts are listed and built in development (`next dev`) and on previews that set SHOW_DRAFTS=1;
 * production builds leave them out, so the pages fall back to their empty state ("Your business could be our next
 * case study"). Never publish invented clients, numbers or quotes: add a real entry (draft: false) only with the
 * client's own data and permission. When real stories arrive, this moves to one MDX file per case study
 * (see CLAUDE.md → Content).
 */

export type Stat = { value: string; label: string };
export type Result = { value: string; label: string; before: string };

export type CaseStudy = {
  slug: string;
  /** Placeholder or unfinished: never shown in production. */
  draft?: boolean;
  client: string;
  /** Hero headline after "Client:". */
  outcome: string;
  /** One line for cards. */
  summary: string;
  industry: string;
  city: string;
  services: string;
  timeline: string;
  website: string;
  /** Short pill on the card (shows on hover). */
  keyResult: string;
  /** Shown large at the top of /case-studies (the first featured one wins). */
  featured?: boolean;
  /** Three headline numbers on the featured card. */
  stats: Stat[];
  challenge: string;
  approach: string;
  steps: { diagnose: string; build: string; market: string };
  results: Result[];
  quote: { text: string; name: string; role: string };
};

const template = (n: string, featured = false): CaseStudy => ({
  slug: `example-client-${n}`,
  draft: true,
  featured,
  client: `[Client name ${n}]`,
  outcome: "[the one-line outcome of the project].",
  summary: "[One line on the outcome of the project.]",
  industry: "[Industry]",
  city: "[Florida city]",
  services: "[Web design · Lead generation]",
  timeline: "[Weeks]",
  website: "[clientsite.com]",
  keyResult: "[Key result]",
  stats: [
    { value: "[+X%]", label: "[Metric]" },
    { value: "[X]", label: "[Metric]" },
    { value: "[X days]", label: "[Timeframe]" },
  ],
  challenge: "[What the client’s website and lead flow looked like before, and the goal they came to us with.]",
  approach: "[How we diagnosed the problem, what we built, and how we marketed it.]",
  steps: { diagnose: "[Key finding]", build: "[What we built]", market: "[Channels used]" },
  results: [
    { value: "[X]", label: "[Metric, e.g. leads per month]", before: "[Before]" },
    { value: "[X]", label: "[Metric]", before: "[Before]" },
    { value: "[X]", label: "[Metric]", before: "[Before]" },
  ],
  quote: { text: "[A short quote from the client about working with Gmax.]", name: "[Client name]", role: "[Role, Company]" },
});

const ALL: CaseStudy[] = [template("01", true), template("02"), template("03")];

const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

/** Case studies that may be shown in this build, in display order. */
export const CASE_STUDIES: CaseStudy[] = ALL.filter((c) => showDrafts || !c.draft);

export const caseHref = (c: CaseStudy) => `/case-studies/${c.slug}`;
