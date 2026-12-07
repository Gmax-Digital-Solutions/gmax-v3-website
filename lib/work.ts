/**
 * Demo websites shown on /work. Names, prices and "best for" stay [bracketed] placeholders until real demos exist.
 * When the demos get real content (screens, copy), this moves to one MDX file per demo (see CLAUDE.md → Content).
 */
export type DemoType = "Business website" | "Online store" | "Landing page";

export type Demo = { slug: string; n: string; type: DemoType };

export const DEMOS: Demo[] = [
  { n: "01", type: "Business website" },
  { n: "02", type: "Online store" },
  { n: "03", type: "Business website" },
  { n: "04", type: "Landing page" },
  { n: "05", type: "Online store" },
  { n: "06", type: "Business website" },
].map((d) => ({ ...d, slug: `demo-${d.n}` }) as Demo);

/** Filter labels on /work, and the demo type each one shows. */
export const FILTERS: { label: string; type?: DemoType }[] = [
  { label: "All" },
  { label: "Business websites", type: "Business website" },
  { label: "Online stores", type: "Online store" },
  { label: "Landing pages", type: "Landing page" },
];

export const demoHref = (d: Demo) => `/work/${d.slug}`;
