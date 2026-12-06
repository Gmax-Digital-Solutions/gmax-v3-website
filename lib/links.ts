export const routes = {
  home: "/",
  work: "/work",
  caseStudies: "/case-studies",
  services: "/services",
  process: "/#process",
  about: "/about",
  contact: "/contact",
  preview: "/#preview",
} as const;

export type NavKey = "work" | "caseStudies" | "services" | "about" | "contact";
