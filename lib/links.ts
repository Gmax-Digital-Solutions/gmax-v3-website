export const routes = {
  home: "/",
  work: "/work",
  caseStudies: "/case-studies",
  services: "/services",
  /** Only one detail page is designed so far; every service row points to it until the others exist. */
  serviceDetail: "/services/web-design",
  process: "/#process",
  about: "/about",
  contact: "/contact",
  /** "Book a 20-minute call": replace with the real scheduling link (e.g. Calendly) when it exists. */
  booking: "/contact",
  preview: "/#preview",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
} as const;

/** Turn on when the first real case study is ready. No placeholders or invented results. */
export const SHOW_CASE_STUDIES = false;

/** Filter for link lists: drops Case studies while its switch is off. */
export const isLinkShown = (l: { href: string }) => SHOW_CASE_STUDIES || l.href !== routes.caseStudies;

export type NavKey = "work" | "caseStudies" | "services" | "about" | "contact";
