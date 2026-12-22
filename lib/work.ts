/**
 * Demo websites shown on /work. Real fields are optional: a demo without them shows the [bracketed] placeholders.
 * The hero card shows "[YOUR PRICE]" unless a demo sets `offer` (Palmgate: "Request a quote").
 * When the demos get real content (screens, copy), this moves to one MDX file per demo (see CLAUDE.md → Content).
 */
export type DemoType = "Business website" | "Online store" | "Landing page";

export type Demo = {
  slug: string;
  n: string;
  type: DemoType;
  /** Real demo fields (optional). */
  name?: string;
  oneLine?: string;
  bestFor?: string;
  liveUrl?: string;
  host?: string;
  /** Tall full-page screenshot, 1440 wide. */
  screenshot?: string;
  /** First screen at 1440 × 900. */
  desktopShot?: string;
  /** First screen at 390 × 844. */
  mobileShot?: string;
  /** Technology list: [label, value]. */
  tech?: [string, string][];
  /** Fictional business made to show the work: never a client. */
  concept?: boolean;
  /** First-screen shots of the demo's pages, in order, for the "Every page, side by side" strip. */
  pages?: DemoPage[];
  /** Hero card: replaces "Make it yours from [YOUR PRICE]" and its note. */
  offer?: { title: string; note: string };
  /** Marketing card bodies, in the order SEO, Paid ads, Lead capture, Email & follow-up (labels and headings stay shared). */
  marketing?: [string, string, string, string];
  /** Hosting list: [label, value]. */
  hosting?: [string, string][];
  /** Security list. */
  security?: string[];
};

export type DemoPage = { label: string; path: string; shot: string; device?: "desktop" | "mobile" };

const placeholders = (["03", "04", "05", "06"] as const).map(
  (n, i) =>
    ({
      n,
      slug: `demo-${n}`,
      type: (["Business website", "Landing page", "Online store", "Business website"] as const)[i],
    }) as Demo,
);

export const DEMOS: Demo[] = [
  {
    slug: "palmgate",
    n: "01",
    type: "Business website",
    name: "Palmgate Business Advisors",
    oneLine: "A confidential brokerage website that turns business owners into valuation requests and buyers into NDA requests.",
    bestFor: "Business brokers and M&A advisors",
    liveUrl: "https://business-broker-two.vercel.app",
    host: "business-broker-two.vercel.app",
    screenshot: "/images/work/palmgate-full.jpg",
    desktopShot: "/images/work/palmgate-desktop.jpg",
    mobileShot: "/images/work/palmgate-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo. The listing page (/businesses/marine-service-yacht-rigging-sarasota) is left out:
    // the demo answers it with "This listing is no longer available".
    pages: [
      { label: "Home", path: "/", shot: "/images/work/palmgate/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/palmgate/pages/home-mobile.jpg", device: "mobile" },
      { label: "Businesses for sale", path: "/businesses-for-sale", shot: "/images/work/palmgate/pages/listings.jpg" },
      { label: "Sell a business", path: "/sell-a-business", shot: "/images/work/palmgate/pages/sell.jpg" },
      { label: "Commercial real estate", path: "/commercial-real-estate", shot: "/images/work/palmgate/pages/commercial.jpg" },
      { label: "Franchises", path: "/franchise-opportunities", shot: "/images/work/palmgate/pages/franchise.jpg" },
      { label: "Investor visas", path: "/investor-visas", shot: "/images/work/palmgate/pages/investor.jpg" },
      { label: "About", path: "/about", shot: "/images/work/palmgate/pages/about.jpg" },
      { label: "Contact", path: "/contact", shot: "/images/work/palmgate/pages/contact.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Postgres database (Prisma + Supabase) with listing filters"],
      ["Lead capture", "Valuation and NDA request forms with email alerts (Resend)"],
      ["Hosting", "Vercel"],
      ["Analytics", "Google Analytics 4, connected at launch"],
      // Performance row hidden at Billy's request (Dec 17, 2026). Measured score, kept for reference:
      // ["Performance", "64/100 on mobile (Lighthouse)"] (Lighthouse 13.9 mobile, median of 3 runs: 64, 70, 62; accessibility 100 in all three).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 30/30"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Clear page structure, fast-loading listings and local SEO basics, so owners and buyers in your area can find you.",
      "Separate pages for sellers, buyers and franchises give every Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Valuation and NDA request forms sit where people decide, so interest turns into an enquiry.",
      "Every form sends an email alert, so you can reply quickly. Automatic replies and follow-up emails can be added to your build.",
    ],
    hosting: [
      ["Host", "Vercel"],
      ["Global delivery", "Vercel global network (CDN)"],
      ["Uptime target", "99.9%"],
      ["Domain & email", "Domain connection and business email setup"],
      ["Maintenance", "Optional monthly plan"],
    ],
    security: [
      "SSL certificate (HTTPS) on every page",
      "Automatic backups · Daily on live client sites",
      "Spam and bot protection on forms · Included in your build",
      "Software and security updates · Handled by GMAX",
      "Privacy policy and cookie consent · Set up for US visitors",
    ],
  },
  {
    slug: "breezeway",
    n: "02",
    type: "Business website",
    name: "Breezeway Skin Clinic",
    oneLine: "A photo-led clinic website that starts with how people want to feel, then turns that into a booking request.",
    bestFor: "Med spas and skin clinics",
    liveUrl: "https://med-spa-sigma.vercel.app",
    host: "med-spa-sigma.vercel.app",
    screenshot: "/images/work/breezeway-full.jpg",
    desktopShot: "/images/work/breezeway-desktop.jpg",
    mobileShot: "/images/work/breezeway-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=breezeway
    pages: [
      { label: "Home", path: "/", shot: "/images/work/breezeway/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/breezeway/pages/home-mobile.jpg", device: "mobile" },
      { label: "Treatments", path: "/treatments", shot: "/images/work/breezeway/pages/treatments.jpg" },
      { label: "Treatment detail", path: "/treatments/wrinkle-relaxers", shot: "/images/work/breezeway/pages/wrinkle-relaxers.jpg" },
      { label: "About", path: "/about", shot: "/images/work/breezeway/pages/about.jpg" },
      { label: "Visit", path: "/visit", shot: "/images/work/breezeway/pages/visit.jpg" },
      { label: "Aftercare", path: "/aftercare", shot: "/images/work/breezeway/pages/aftercare.jpg" },
      { label: "Booking · phone", path: "/booking", shot: "/images/work/breezeway/pages/booking-mobile.jpg", device: "mobile" },
      { label: "Booking", path: "/booking", shot: "/images/work/breezeway/pages/booking.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Treatments, prices, photos and colors each edited in one place"],
      ["Lead capture", "Booking request form with email alerts (Resend), or a link to your own booking system"],
      ["Hosting", "Vercel"],
      ["Analytics", "Google Analytics 4, connected at launch"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Clear page structure and local SEO basics, with room for a page per treatment, so people nearby can find you.",
      "Treatment pages give every Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "A feeling finder and a price estimate both lead into the booking form, and carry the visitor’s choice with them.",
      "Every booking request can send an email alert, so you can reply quickly. Follow-up emails can be added to your build.",
    ],
    hosting: [
      ["Host", "Vercel"],
      ["Global delivery", "Vercel global network (CDN)"],
      ["Uptime target", "99.9%"],
      ["Domain & email", "Domain connection and business email setup"],
      ["Maintenance", "Optional monthly plan"],
    ],
    security: [
      "SSL certificate (HTTPS) on every page",
      "Booking form asks people to keep medical details for their visit",
      "Spam and bot protection on forms · Included in your build",
      "Software and security updates · Handled by GMAX",
      "Privacy policy and cookie consent · Set up for US visitors",
    ],
  },
  ...placeholders,
];

/** Filter labels on /work, and the demo type each one shows. */
export const FILTERS: { label: string; type?: DemoType }[] = [
  { label: "All" },
  { label: "Business websites", type: "Business website" },
  { label: "Online stores", type: "Online store" },
  { label: "Landing pages", type: "Landing page" },
];

/** Demos shown in the /work grid: only those with real content. Placeholders keep their data (and detail page) until then. */
export const LISTED: Demo[] = DEMOS.filter((d) => d.name);

/** Filters that have at least one listed demo ("All" always shows). */
export const VISIBLE_FILTERS = FILTERS.filter((f) => !f.type || LISTED.some((d) => d.type === f.type));

export const demoHref = (d: Demo) => `/work/${d.slug}`;
export const demoName = (d: Demo) => d.name ?? `[Demo name ${d.n}]`;
export const demoBestFor = (d: Demo) => d.bestFor ?? "[Best for: type of business]";
