/**
 * Website packages on /services/web-design. Each one sets the price, the total time and the four step times
 * shown in "How it runs". Prices and inclusions are Billy's to confirm (suggested Dec 10, 2026).
 * Essential's price matches the "Build" plan on /services (from $3,000).
 */
export type PackageId = "essential" | "professional" | "signature";

export type Package = {
  id: PackageId;
  name: string;
  price: string;
  /** Total time, first call to launch. */
  total: string;
  line: string;
  items: string[];
  /** Diagnose, Design, Build, Launch. */
  times: [string, string, string, string];
  recommended?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: "essential",
    name: "Essential",
    price: "From $3,000",
    total: "About 5 weeks",
    line: "A clean, professional website that gets you found and contacted.",
    items: ["Up to 5 pages", "Custom design on a proven layout", "1 round of design changes", "Contact form, click-to-call and SEO basics"],
    times: ["1 week", "1 week", "2 weeks", "1 week"],
  },
  {
    id: "professional",
    name: "Professional",
    price: "From $6,500",
    total: "About 8 weeks",
    line: "A fully custom website built to turn visitors into leads.",
    items: ["Up to 10 pages", "Custom design around your brand", "2 rounds of design changes", "Lead capture, booking and conversion tracking"],
    times: ["2 weeks", "2 weeks", "3 weeks", "1 week"],
    recommended: true,
  },
  {
    id: "signature",
    name: "Signature",
    price: "From $12,000",
    total: "About 12 weeks",
    line: "A bespoke, premium website, crafted down to the last detail.",
    items: ["Up to 20 pages", "Bespoke design with custom animation", "3 rounds of design changes", "Copywriting, CRM and follow-up automation"],
    times: ["2 weeks", "3 weeks", "5 weeks", "2 weeks"],
  },
];

export const DEFAULT_PACKAGE: PackageId = "professional";
