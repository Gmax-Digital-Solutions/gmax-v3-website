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
  preview: "/#preview",
} as const;

export type NavKey = "work" | "caseStudies" | "services" | "about" | "contact";
