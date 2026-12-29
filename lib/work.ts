/**
 * Demo websites shown on /work. Real fields are optional: a demo without them shows the [bracketed] placeholders.
 * The hero card shows "[YOUR PRICE]" unless a demo sets `offer` (Palmgate: "Request a quote").
 * When the demos get real content (screens, copy), this moves to one MDX file per demo (see CLAUDE.md → Content).
 */
export type DemoType = "Business website" | "Online store" | "Landing page";

/** The niche a demo is built for. Drives the /work rows (and the ?niche= deep link). */
export type Niche = "med-spas" | "real-estate" | "builders" | "home-services" | "business-brokers";

export type Demo = {
  slug: string;
  n: string;
  type: DemoType;
  niche: Niche;
  /** The day it went up on /work (YYYY-MM-DD, from its commit). Drives the "New" badge (NEW_DAYS). */
  added?: string;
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

// Unlisted placeholders: their niche keeps the type strict but is never shown (they aren't in LISTED).
const placeholders = (["16"] as const).map(
  (n) =>
    ({
      n,
      slug: `demo-${n}`,
      type: "Business website",
      niche: "real-estate",
    }) as Demo,
);

export const DEMOS: Demo[] = [
  {
    slug: "palmgate",
    added: "2026-12-18",
    n: "01",
    type: "Business website",
    niche: "business-brokers",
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
    added: "2026-12-22",
    n: "02",
    type: "Business website",
    niche: "med-spas",
    name: "Breezeway Skin Clinic",
    oneLine: "A calm med spa website that explains every treatment plainly and turns visitors into first-visit bookings.",
    bestFor: "Med spas and aesthetic clinics",
    liveUrl: "https://med-spa-sigma.vercel.app",
    host: "med-spa-sigma.vercel.app",
    screenshot: "/images/work/breezeway-full.jpg",
    desktopShot: "/images/work/breezeway-desktop.jpg",
    mobileShot: "/images/work/breezeway-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=breezeway (the "Make it yours" demo panel is hidden in the shots).
    pages: [
      { label: "Home", path: "/", shot: "/images/work/breezeway/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/breezeway/pages/home-mobile.jpg", device: "mobile" },
      { label: "Treatments", path: "/treatments", shot: "/images/work/breezeway/pages/treatments.jpg" },
      { label: "Wrinkle relaxers", path: "/treatments/wrinkle-relaxers", shot: "/images/work/breezeway/pages/treatment.jpg" },
      { label: "About", path: "/about", shot: "/images/work/breezeway/pages/about.jpg" },
      { label: "Visit", path: "/visit", shot: "/images/work/breezeway/pages/visit.jpg" },
      { label: "Aftercare", path: "/aftercare", shot: "/images/work/breezeway/pages/aftercare.jpg" },
      { label: "Booking", path: "/booking", shot: "/images/work/breezeway/pages/booking.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: clinic details, treatments and prices edited in one place"],
      ["Booking", "First-visit booking form with optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as Palmgate. Measured Dec 22, 2026 (Lighthouse 13.9 mobile, 3 runs): performance 84, 94, 96;
      // accessibility 100 in all three, 22 of 22 applicable weighted audits passed (the same count as Palmgate's 30/30).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 22/22"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Every treatment has clear, plain-language copy and local SEO basics, so people searching in your area can find you.",
      "Each treatment can be its own landing page for Google or Meta ads. We connect tracking at launch.",
      "Booking buttons on every section lead to one short first-visit form.",
      "Booking requests can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "chalkline",
    added: "2026-12-22",
    n: "03",
    type: "Business website",
    niche: "builders",
    name: "Chalkline",
    oneLine:
      "A home builder website that shows the price, the schedule and the crew up front, and turns visitors into site-visit requests.",
    bestFor: "Home builders and remodelers",
    liveUrl: "https://home-builder-ten.vercel.app",
    host: "home-builder-ten.vercel.app",
    screenshot: "/images/work/chalkline-full.jpg",
    desktopShot: "/images/work/chalkline-desktop.jpg",
    mobileShot: "/images/work/chalkline-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=chalkline (the "Make it yours" demo button and panel are hidden in the shots).
    pages: [
      { label: "Home", path: "/", shot: "/images/work/chalkline/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/chalkline/pages/home-mobile.jpg", device: "mobile" },
      { label: "Our work", path: "/work", shot: "/images/work/chalkline/pages/work.jpg" },
      { label: "A project", path: "/work/the-long-house", shot: "/images/work/chalkline/pages/project.jpg" },
      { label: "What we build", path: "/build", shot: "/images/work/chalkline/pages/build.jpg" },
      { label: "How it goes", path: "/process", shot: "/images/work/chalkline/pages/process.jpg" },
      { label: "About", path: "/about", shot: "/images/work/chalkline/pages/about.jpg" },
      { label: "After the keys", path: "/after", shot: "/images/work/chalkline/pages/after.jpg" },
      { label: "Plan a site visit", path: "/visit", shot: "/images/work/chalkline/pages/visit.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, prices, projects and wording edited in one place"],
      ["Lead capture", "Site-visit request form with optional email alerts (Resend)"],
      ["Interactive", "Draggable build schedule with payment stages"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as Palmgate and Breezeway. Measured Dec 23, 2026 (Lighthouse 13.9 mobile, 3 runs): performance 74, 69, 67;
      // accessibility 100 in all three, 28 of 28 applicable weighted audits passed (counted the same way as the others).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 28/28"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Every project has its own page, plus local SEO basics, so homeowners searching in your area can find your work.",
      "Separate pages for new homes, remodels and single rooms give every Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "'Plan a site visit' buttons sit on every page and lead to one short form.",
      "Site-visit requests can send an email alert so you reply quickly. Automatic replies and follow-up emails can be added to your build.",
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
    slug: "freeboard",
    added: "2026-12-22",
    n: "04",
    type: "Business website",
    niche: "real-estate",
    name: "Freeboard",
    oneLine:
      "A waterfront real estate website that shows which homes a buyer's boat can actually reach, and turns visitors into showings.",
    bestFor: "Real estate brokers and agents",
    liveUrl: "https://real-estate-xi-teal.vercel.app",
    host: "real-estate-xi-teal.vercel.app",
    screenshot: "/images/work/freeboard-full.jpg",
    desktopShot: "/images/work/freeboard-desktop.jpg",
    mobileShot: "/images/work/freeboard-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=freeboard (the "Make it yours" demo button and panel are hidden in the shots).
    pages: [
      { label: "Home", path: "/", shot: "/images/work/freeboard/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/freeboard/pages/home-mobile.jpg", device: "mobile" },
      { label: "Homes", path: "/homes", shot: "/images/work/freeboard/pages/homes.jpg" },
      { label: "A home", path: "/homes/the-point", shot: "/images/work/freeboard/pages/home-page.jpg" },
      { label: "How we measure", path: "/measure", shot: "/images/work/freeboard/pages/measure.jpg" },
      { label: "Selling", path: "/selling", shot: "/images/work/freeboard/pages/selling.jpg" },
      { label: "The name", path: "/name", shot: "/images/work/freeboard/pages/name.jpg" },
      { label: "Get picked up", path: "/pickup", shot: "/images/work/freeboard/pages/pickup.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: listings, prices and wording edited in one place"],
      ["Lead capture", "Showing request and home-value forms with optional email alerts (Resend)"],
      ["Interactive", "Boat-fit checker and to-scale water depth and bridge drawings"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 23, 2026 (Lighthouse 13.9 mobile, 3 runs): performance 76, 82, 88;
      // accessibility 100 in all three, 27 of 27 applicable weighted audits passed (counted the same way as the others).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 27/27"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Every listing has its own page with the details buyers search for, plus local SEO basics.",
      "Separate pages for buying, selling and each listing give every Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Showing requests and home-value forms sit where people decide, so interest turns into an enquiry.",
      "Every request can send an email alert so you reply quickly. Automatic replies and follow-up emails can be added to your build.",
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
    slug: "seventy-four",
    added: "2026-12-23",
    n: "05",
    type: "Business website",
    niche: "home-services",
    name: "Seventy-four",
    oneLine: "An AC company site that cools down as you scroll — from 96° at the top to 74° at the bottom.",
    bestFor: "Air conditioning and home service companies",
    liveUrl: "https://home-services-sigma-five.vercel.app",
    host: "home-services-sigma-five.vercel.app",
    screenshot: "/images/work/seventy-four-full.jpg",
    desktopShot: "/images/work/seventy-four-desktop.jpg",
    mobileShot: "/images/work/seventy-four-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=seventy-four (the "Make it yours" demo button and panel are hidden in the shots).
    // "What's it doing?" is a section of the home page (section#doing), shot where it sits rather than at the top.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/seventy-four/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/seventy-four/pages/home-mobile.jpg", device: "mobile" },
      { label: "What’s it doing?", path: "/#doing", shot: "/images/work/seventy-four/pages/doing.jpg" },
      { label: "Repairs", path: "/repairs", shot: "/images/work/seventy-four/pages/repairs.jpg" },
      { label: "New systems", path: "/new-systems", shot: "/images/work/seventy-four/pages/new-systems.jpg" },
      { label: "Prices", path: "/prices", shot: "/images/work/seventy-four/pages/prices.jpg" },
      { label: "Who we are", path: "/about", shot: "/images/work/seventy-four/pages/about.jpg" },
      { label: "Book", path: "/book", shot: "/images/work/seventy-four/pages/book.jpg" },
    ],
    // The three features, listed as Technology rows like Chalkline's and Freeboard's "Interactive" row.
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, prices, problems and wording edited in one place"],
      [
        "Problem guide",
        "“What’s it doing?”: visitors pick the problem (warm air, not turning on, ice on the pipes, dripping…) and see what it likely is and what it usually costs to fix",
      ],
      ["Repair or replace", "“Fix it, or replace it?”: a quick check that gives an honest answer: fix it, replace it, or ask for both prices"],
      ["Booking", "One-hour windows: pick a window, see who’s coming. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 23, 2026 (Lighthouse 13.9 mobile, 3 runs): performance 92, 96, 76;
      // accessibility 100 in all three, 26 of 26 applicable weighted audits passed (counted the same way as the others).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 26/26"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Separate pages for repairs, new systems and prices, plus local SEO basics, so people searching in your area can find you.",
      "Repairs, new systems and prices each give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "“Get someone out” buttons on every page lead to one short booking form, with the problem already picked if they chose one.",
      "Every booking can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "occasion",
    added: "2026-12-23",
    n: "06",
    type: "Business website",
    niche: "med-spas",
    name: "Occasion",
    oneLine: "A med spa site that opens with the event, not the treatment: name the day, and it counts back to when to start.",
    bestFor: "Med spas with clients getting ready for an event",
    liveUrl: "https://med-spa-occasion.vercel.app",
    host: "med-spa-occasion.vercel.app",
    screenshot: "/images/work/occasion-full.jpg",
    desktopShot: "/images/work/occasion-desktop.jpg",
    mobileShot: "/images/work/occasion-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=occasion (the "Make it yours" demo button and panel are hidden in the shots).
    // "The date" is a section of the home page (section#date), shot where it sits rather than at the top.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/occasion/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/occasion/pages/home-mobile.jpg", device: "mobile" },
      { label: "The date", path: "/#date", shot: "/images/work/occasion/pages/date.jpg" },
      { label: "Occasions", path: "/occasions", shot: "/images/work/occasion/pages/occasions.jpg" },
      { label: "The menu", path: "/menu", shot: "/images/work/occasion/pages/menu.jpg" },
      { label: "Who you’ll meet", path: "/people", shot: "/images/work/occasion/pages/people.jpg" },
      { label: "Book", path: "/book", shot: "/images/work/occasion/pages/book.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: clinic details, occasions, treatments, prices and wording edited in one place"],
      ["Date planner", "Visitors pick the day on a calendar and see when to come in, when to try something new and when to stop"],
      ["Treatment menu", "Sorted by how long each treatment needs, with a filter that fades what there isn’t time for"],
      ["Booking", "An invitation that fills in as people answer. The occasion and date carry over. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 23, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 89, 90, 90; accessibility 100 in all three, 26 of 26 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 26/26"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Pages for occasions, treatments and the team, plus local SEO basics, so people searching in your area can find you.",
      "The Occasions page and the treatment menu each give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "The date planner and the “Plan the…” buttons lead to one short booking form, with the occasion already picked.",
      "Every booking can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "stay-put",
    added: "2026-12-23",
    n: "07",
    type: "Business website",
    niche: "builders",
    name: "Stay Put",
    oneLine:
      "A remodeler site that starts with your house number. Visitors type theirs, tape what they want to keep, and book a visit with both filled in.",
    bestFor: "Remodelers who work in older, lived-in homes",
    liveUrl: "https://home-remodeler-stay-put.vercel.app",
    host: "home-remodeler-stay-put.vercel.app",
    screenshot: "/images/work/stay-put-full.jpg",
    desktopShot: "/images/work/stay-put-desktop.jpg",
    mobileShot: "/images/work/stay-put-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=stay-put (the "Make it yours" demo button and panel are hidden in the shots).
    // "The tape" is a section of the home page (section#stays), shot where it sits rather than at the top.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/stay-put/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/stay-put/pages/home-mobile.jpg", device: "mobile" },
      { label: "The tape", path: "/#stays", shot: "/images/work/stay-put/pages/stays.jpg" },
      { label: "Rooms", path: "/rooms", shot: "/images/work/stay-put/pages/rooms.jpg" },
      { label: "What stays", path: "/what-stays", shot: "/images/work/stay-put/pages/page-one.jpg" },
      { label: "Living through it", path: "/living-through-it", shot: "/images/work/stay-put/pages/living.jpg" },
      { label: "Who comes in", path: "/who-comes-in", shot: "/images/work/stay-put/pages/people.jpg" },
      { label: "Book a porch visit", path: "/visit", shot: "/images/work/stay-put/pages/visit.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, rooms, prices, crew and wording edited in one place"],
      ["House number", "Visitors type their own number. It appears over the door and follows them to every page"],
      ["Interactive", "A tape list of what stays, a slider for what moving would cost, and a kitchen remodel week by week"],
      ["Booking", "The number, rooms and tape carry over to one short form. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 23, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 100 and accessibility 100 in all three, 26 of 26 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 26/26"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Pages for rooms, the crew and what a remodel is like to live through, plus local SEO basics, so people searching in your area can find you.",
      "The Rooms page and the week-by-week page each give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "“Book a porch visit” buttons sit on every page and lead to one short form, with the visitor’s choices already in it.",
      "Every visit request can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "on-foot",
    added: "2026-12-23",
    n: "08",
    type: "Business website",
    niche: "real-estate",
    name: "On Foot",
    oneLine:
      "A real estate site that sells what’s outside the front door. One orange line walks out of the front door to the coffee, the market and the pier.",
    bestFor: "Brokerages and agents in walkable neighborhoods",
    liveUrl: "https://real-estate-on-foot.vercel.app",
    host: "real-estate-on-foot.vercel.app",
    screenshot: "/images/work/on-foot-full.jpg",
    desktopShot: "/images/work/on-foot-desktop.jpg",
    mobileShot: "/images/work/on-foot-mobile.jpg",
    concept: true,
    // Captured by npm run capture:demo -- --demo=on-foot (the "Make it yours" demo button and panel are hidden in the shots,
    // and each shot waits for the orange walking line to finish drawing).
    pages: [
      { label: "Home", path: "/", shot: "/images/work/on-foot/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/on-foot/pages/home-mobile.jpg", device: "mobile" },
      { label: "Homes", path: "/homes", shot: "/images/work/on-foot/pages/homes.jpg" },
      { label: "A home", path: "/homes/the-violet-one", shot: "/images/work/on-foot/pages/home-page.jpg" },
      { label: "Neighborhoods", path: "/neighborhoods", shot: "/images/work/on-foot/pages/neighborhoods.jpg" },
      { label: "Selling", path: "/selling", shot: "/images/work/on-foot/pages/selling.jpg" },
      { label: "Who walks with you", path: "/who-walks-with-you", shot: "/images/work/on-foot/pages/walkers.jpg" },
      { label: "Book", path: "/book", shot: "/images/work/on-foot/pages/book.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: homes, prices, walking times, neighborhoods and wording edited in one place"],
      ["Interactive", "An orange walking line that follows the scroll, homes that re-sort by what’s nearby, and a day-in-the-life slider"],
      ["Booking", "Up to three homes a visitor picks carry over to one short form. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 23, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 67, 86, 70; accessibility 100 in all three, 24 of 24 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 24/24"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Pages for homes, neighborhoods and selling, plus a page for a featured home and local SEO basics, so people searching in your area can find you.",
      "Separate pages for homes, neighborhoods and selling give every Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "“Book a walk” sits on every page and leads to one short form, with the homes a visitor picked already in it.",
      "Every request can send an email alert so you reply quickly. Automatic replies and follow-up emails can be added to your build.",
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
    slug: "last-one-in",
    added: "2026-12-23",
    n: "09",
    type: "Business website",
    niche: "home-services",
    name: "Last One In",
    oneLine:
      "A pool care site that sells the jump, not the chlorine. The page is a pool: start on the deck, get deeper as you scroll, and come up next to a duck.",
    bestFor: "Pool care and other weekly home service companies",
    liveUrl: "https://home-services-last-one-in.vercel.app",
    host: "home-services-last-one-in.vercel.app",
    screenshot: "/images/work/last-one-in-full.jpg",
    desktopShot: "/images/work/last-one-in-desktop.jpg",
    mobileShot: "/images/work/last-one-in-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=last-one-in (the "Make it yours" demo button and panel are hidden in the shots).
    // "Can we swim yet?" is a section of the home page (section#swim), shot where it sits rather than at the top.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/last-one-in/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/last-one-in/pages/home-mobile.jpg", device: "mobile" },
      { label: "Can we swim yet?", path: "/#swim", shot: "/images/work/last-one-in/pages/swim.jpg" },
      { label: "Every week", path: "/every-week", shot: "/images/work/last-one-in/pages/every-week.jpg" },
      { label: "Green pools", path: "/green-pools", shot: "/images/work/last-one-in/pages/green-pools.jpg" },
      { label: "Who’s coming", path: "/whos-coming", shot: "/images/work/last-one-in/pages/crew.jpg" },
      { label: "Prices", path: "/prices", shot: "/images/work/last-one-in/pages/prices.jpg" },
      { label: "Get in", path: "/book", shot: "/images/work/last-one-in/pages/book.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, prices, crew and wording edited in one place"],
      ["Interactive", "“Can we swim yet?”: visitors say how the pool looks, then slide through the days until the water clears"],
      ["Price", "“Draw us your pool”: pick the size, trees and screen, and the drawing and the monthly price change together"],
      ["Booking", "Five short questions, and a pool that fills up as you answer. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 23, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 84, 94, 94; accessibility 100 in all three, 25 of 25 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 25/25"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Separate pages for weekly care, green pools and prices, plus local SEO basics, so people searching in your area can find you.",
      "Weekly care, green pools and prices each give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Every page leads to one short booking form, with what the visitor said about their pool already filled in.",
      "Every booking can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "brown-paper",
    added: "2026-12-24",
    n: "10",
    type: "Business website",
    niche: "business-brokers",
    name: "Brown Paper",
    oneLine: "A broker site that sells one thing: a secret. Brown paper covers the windows, and visitors get to tear it.",
    bestFor: "Business brokers whose owners need to keep a sale quiet",
    liveUrl: "https://business-broker-brown-paper.vercel.app",
    host: "business-broker-brown-paper.vercel.app",
    screenshot: "/images/work/brown-paper-full.jpg",
    desktopShot: "/images/work/brown-paper-desktop.jpg",
    mobileShot: "/images/work/brown-paper-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=brown-paper (the "Make it yours" demo button and panel are hidden in the shots).
    // "One of these" is a section of the home page (its heading is #one), shot where it sits rather than at the top.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/brown-paper/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/brown-paper/pages/home-mobile.jpg", device: "mobile" },
      { label: "One of these is for sale", path: "/#one", shot: "/images/work/brown-paper/pages/wall.jpg" },
      { label: "Selling", path: "/selling", shot: "/images/work/brown-paper/pages/selling.jpg" },
      { label: "Buying", path: "/buying", shot: "/images/work/brown-paper/pages/buying.jpg" },
      { label: "A business for sale", path: "/buying/bakery", shot: "/images/work/brown-paper/pages/business.jpg" },
      { label: "Who knows", path: "/who-knows", shot: "/images/work/brown-paper/pages/who-knows.jpg" },
      { label: "Who we are", path: "/who-we-are", shot: "/images/work/brown-paper/pages/who-we-are.jpg" },
      { label: "Talk to us", path: "/talk", shot: "/images/work/brown-paper/pages/talk.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, listings, fees and wording edited in one place"],
      ["Interactive", "A front window that tears where you point, and a “Somebody’s coming!” button that covers the whole site at once"],
      ["Valuation", "“Have a peek”: pick a trade and what you take home, then hold the paper up to see a price range"],
      ["Listings", "Buyers sign a promise before they see the details. The details stay on the server until then"],
      ["Lead capture", "One private contact form for owners and buyers. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 24, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 91, 93, 93; accessibility 100 in all three, 27 of 27 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 27/27"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Separate pages for selling, buying and every listing, plus local SEO basics, so owners and buyers in your area can find you.",
      "Selling, buying and each listing give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Every page leads to one short, private form. It asks owners and buyers different questions, and knows which listing a buyer came from.",
      "Every message and signed promise can send an email alert so you reply quickly. Automatic replies and follow-up emails can be added to your build.",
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
    slug: "any-light",
    added: "2026-12-24",
    n: "11",
    type: "Business website",
    niche: "med-spas",
    name: "Any Light",
    oneLine: "A med spa site lit by one sun. Move it, and the walls, the words and her face all change with it.",
    bestFor: "Med spas that want to sell confidence before treatments",
    liveUrl: "https://med-spa-any-light.vercel.app",
    host: "med-spa-any-light.vercel.app",
    screenshot: "/images/work/any-light-full.jpg",
    desktopShot: "/images/work/any-light-desktop.jpg",
    mobileShot: "/images/work/any-light-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=any-light (the "Make it yours" demo button and panel are hidden in the shots).
    // "The light you avoid" is a section of the home page and "The party flash" one of The lights, shot where they sit.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/any-light/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/any-light/pages/home-mobile.jpg", device: "mobile" },
      { label: "The light you avoid", path: "/", shot: "/images/work/any-light/pages/avoid.jpg" },
      { label: "The lights", path: "/lights", shot: "/images/work/any-light/pages/lights.jpg" },
      { label: "The party flash", path: "/lights#party-flash", shot: "/images/work/any-light/pages/party-flash.jpg" },
      { label: "First look", path: "/first-look", shot: "/images/work/any-light/pages/first-look.jpg" },
      { label: "What we do", path: "/what-we-do", shot: "/images/work/any-light/pages/what-we-do.jpg" },
      { label: "Who’s here", path: "/whos-here", shot: "/images/work/any-light/pages/whos-here.jpg" },
      { label: "Book", path: "/book", shot: "/images/work/any-light/pages/book.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: clinic details, hours, treatments, prices and wording edited in one place"],
      ["Interactive", "Portraits lit live in the browser (WebGL): visitors move a sun, hold a lamp and flip a light switch"],
      ["Portraits", "One command turns the clinic’s own photo into one the light can move over"],
      ["Treatments", "The shadow under each name is how long it might show, with prices, results and “not if” for each one"],
      ["Booking", "The sun is the clock: drag it to pick a time. The light they chose carries over. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 24, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 59, 62, 63 (the light was drawn in software there, with no graphics chip; on a 2015 Intel laptop chip it moves at about
      // 40 frames a second); accessibility 100 in all three, 27 of 27 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 27/27"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Pages for the first visit, every treatment and the team, plus local SEO basics, so people searching in your area can find you.",
      "The first look page and the guide to bad lighting each give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Every page leads to one short booking form, with the light that bothers them already picked.",
      "Every booking can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "elbow-room",
    added: "2026-12-24",
    n: "12",
    type: "Business website",
    niche: "builders",
    name: "Elbow Room",
    oneLine: "A remodeler site that starts in a kitchen that’s too small. Push the wall back, and everybody gets some room.",
    bestFor: "Remodelers who open up kitchens and add rooms",
    liveUrl: "https://home-remodeler-elbow-room.vercel.app",
    host: "home-remodeler-elbow-room.vercel.app",
    screenshot: "/images/work/elbow-room-full.jpg",
    desktopShot: "/images/work/elbow-room-desktop.jpg",
    mobileShot: "/images/work/elbow-room-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=elbow-room (the "Make it yours" demo button and panel are hidden in the shots).
    // "How many for dinner" is a section of the home page, "Take a wall out" one of What we do and "Nine weeks" one of
    // The messy part, shot where they sit.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/elbow-room/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/elbow-room/pages/home-mobile.jpg", device: "mobile" },
      { label: "How many for dinner", path: "/", shot: "/images/work/elbow-room/pages/dinner.jpg" },
      { label: "What we do", path: "/what-we-do", shot: "/images/work/elbow-room/pages/what-we-do.jpg" },
      { label: "Take a wall out", path: "/what-we-do", shot: "/images/work/elbow-room/pages/walls.jpg" },
      { label: "The messy part", path: "/messy-part", shot: "/images/work/elbow-room/pages/messy-part.jpg" },
      { label: "Nine weeks", path: "/messy-part", shot: "/images/work/elbow-room/pages/weeks.jpg" },
      { label: "Who’s coming", path: "/whos-coming", shot: "/images/work/elbow-room/pages/whos-coming.jpg" },
      { label: "Have us over", path: "/visit", shot: "/images/work/elbow-room/pages/visit.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, jobs, prices, the crew and wording edited in one place"],
      ["Interactive", "A kitchen wall visitors push back themselves by dragging, scrolling or arrow keys, and a counter that shows how many fit for dinner"],
      ["Headlines", "Every headline stretches to fill its room, so a longer name or a new line fits without a redesign"],
      ["Estimates", "A floor plan with walls to take out: the rooms join up and the starting price adds up"],
      ["Booking", "A free home visit in one form, with the walls they picked already on it. Checks the ZIP code. Optional email alerts (Resend)"],
      ["Motion", "GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 24, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // performance 93 in all three; accessibility 100, 28 of 28 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 28/28"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Pages for every job, the crew and what living through it is like, plus local SEO basics, so people searching in your area can find you.",
      "The floor plan and the nine weeks each give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Every page leads to one short form for a free home visit, with the walls they want gone already on it.",
      "Every request can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "window-seat",
    added: "2026-12-24",
    n: "13",
    type: "Business website",
    niche: "real-estate",
    name: "Window Seat",
    oneLine: "A real estate site that hands visitors a marker. Every house is sold by the one spot everybody wants.",
    bestFor: "Real estate brokers who want buyers to picture themselves at home",
    liveUrl: "https://real-estate-window-seat.vercel.app",
    host: "real-estate-window-seat.vercel.app",
    screenshot: "/images/work/window-seat-full.jpg",
    desktopShot: "/images/work/window-seat-desktop.jpg",
    mobileShot: "/images/work/window-seat-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=window-seat (the "Make it yours" demo button and panel are hidden in the shots).
    // "Call something" is a section of the home page and "Everybody gets a pen" one of Selling, shot where they sit.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/window-seat/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/window-seat/pages/home-mobile.jpg", device: "mobile" },
      { label: "Call something", path: "/", shot: "/images/work/window-seat/pages/call.jpg" },
      { label: "Houses", path: "/houses", shot: "/images/work/window-seat/pages/houses.jpg" },
      { label: "A house", path: "/houses/far-end-of-the-porch", shot: "/images/work/window-seat/pages/house.jpg" },
      { label: "Selling", path: "/selling", shot: "/images/work/window-seat/pages/selling.jpg" },
      { label: "Everybody gets a pen", path: "/selling", shot: "/images/work/window-seat/pages/pens.jpg" },
      { label: "Who we are", path: "/who-we-are", shot: "/images/work/window-seat/pages/who-we-are.jpg" },
      { label: "Come and look", path: "/come-and-look", shot: "/images/work/window-seat/pages/come-and-look.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, houses, rooms, colors and wording edited in one place"],
      ["Interactive", "Four markers to write on the photos with: draw a loop around what you want by mouse, tap or keyboard, and see who’s fighting over what"],
      ["Listings", "Every house has its own page, built from one list. Search by what you’d want in it and by price"],
      ["Photos", "The site checks how light each photo is and picks a pen color that can be read on it, so your own photos fit right in"],
      ["Booking", "A showing request for up to three houses, with the list of who called what already on it. Optional email alerts (Resend)"],
      ["Motion", "Handwriting that draws itself, plus GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 24, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // home performance 87, 95 and 97; accessibility 100, 27 of 27 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 27/27"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "A page for every house, one for sellers and one for the team, plus local SEO basics, so people searching in your area can find you.",
      "Each house page gives a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Sellers get their own page and form: what they type becomes the headline of their ad while they watch.",
      "Every request can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "heavy-sleeper",
    added: "2026-12-29",
    n: "14",
    type: "Business website",
    niche: "home-services",
    name: "Heavy Sleeper",
    oneLine: "A roofing site you choose by ear. Turn the storm up as far as it goes, and nobody on the page wakes up.",
    bestFor: "Roofers and other home service companies that people call in the middle of the night",
    liveUrl: "https://home-services-heavy-sleeper.vercel.app",
    host: "home-services-heavy-sleeper.vercel.app",
    screenshot: "/images/work/heavy-sleeper-full.jpg",
    desktopShot: "/images/work/heavy-sleeper-desktop.jpg",
    mobileShot: "/images/work/heavy-sleeper-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=heavy-sleeper (the "Make it yours" demo button and panel are hidden in the shots).
    // "What’s that noise?" is a section of the home page, "Tuck yourself in" one of Roofs and "In the morning" one of After a storm,
    // shot where they sit.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/heavy-sleeper/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/heavy-sleeper/pages/home-mobile.jpg", device: "mobile" },
      { label: "What’s that noise?", path: "/", shot: "/images/work/heavy-sleeper/pages/noises.jpg" },
      { label: "Roofs", path: "/roofs", shot: "/images/work/heavy-sleeper/pages/roofs.jpg" },
      { label: "Tuck yourself in", path: "/roofs", shot: "/images/work/heavy-sleeper/pages/tuck.jpg" },
      { label: "After a storm", path: "/after-a-storm", shot: "/images/work/heavy-sleeper/pages/after-a-storm.jpg" },
      { label: "In the morning", path: "/after-a-storm", shot: "/images/work/heavy-sleeper/pages/morning.jpg" },
      { label: "Who’s up there", path: "/whos-up-there", shot: "/images/work/heavy-sleeper/pages/whos-up-there.jpg" },
      { label: "Check my roof", path: "/check-my-roof", shot: "/images/work/heavy-sleeper/pages/check-my-roof.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, prices, crew, advice and wording edited in one place"],
      ["Interactive", "A storm dial that runs the rain, the wind and the lightning on the first screen, from a dry night to the worst one"],
      ["Sound", "Rain on three kinds of roof, noises to recognize and a snoring crew. Nothing plays until it’s pressed, and one switch turns it all off"],
      ["Advice", "Visitors pick the noise they hear, or check off what they see from the yard, and find out how soon to call"],
      ["Booking", "A roof check request that writes its own door hanger while it’s filled in. Optional email alerts (Resend)"],
      ["Motion", "Rain drawn live in the browser, plus GSAP + Lenis smooth scroll"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 29, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // home performance 90, 99 and 99; accessibility 100, 24 of 24 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 24/24"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Separate pages for the roofs, for after a storm and for the crew, plus local SEO basics, so people searching in your area can find you.",
      "After a storm, one page is ready for a Google or Meta ad: what to do tonight, what to look for in the morning, and your number. We connect tracking at launch.",
      "Visitors get an honest answer first, then the right next step: call now, book a check, or go back to bed.",
      "Every request can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
    slug: "handover",
    added: "2026-12-29",
    n: "15",
    type: "Business website",
    niche: "business-brokers",
    name: "Handover",
    oneLine: "A warm, simple broker site with two clear ways in: find out what your business is worth, or see what’s for sale.",
    bestFor: "Business brokers who want owners and buyers to pick up the phone",
    liveUrl: "https://business-broker-handover.vercel.app",
    host: "business-broker-handover.vercel.app",
    screenshot: "/images/work/handover-full.jpg",
    desktopShot: "/images/work/handover-desktop.jpg",
    mobileShot: "/images/work/handover-mobile.jpg",
    concept: true,
    // Captured with scripts/capture-demo.mjs --demo=handover (the "Make it yours" demo button and panel are hidden in the shots).
    // "Businesses for sale" is a section of Buying, and "Price and profit" one of the garden center's page, shot where they sit.
    pages: [
      { label: "Home", path: "/", shot: "/images/work/handover/pages/home.jpg" },
      { label: "Home · phone", path: "/", shot: "/images/work/handover/pages/home-mobile.jpg", device: "mobile" },
      { label: "Selling", path: "/selling", shot: "/images/work/handover/pages/selling.jpg" },
      { label: "Buying", path: "/buying", shot: "/images/work/handover/pages/buying.jpg" },
      { label: "Businesses for sale", path: "/buying#listings", shot: "/images/work/handover/pages/listings.jpg" },
      { label: "A business for sale", path: "/buying/garden-center-bonita-springs", shot: "/images/work/handover/pages/business.jpg" },
      { label: "Price and profit", path: "/buying/garden-center-bonita-springs", shot: "/images/work/handover/pages/numbers.jpg" },
      { label: "About", path: "/about", shot: "/images/work/handover/pages/about.jpg" },
      { label: "Contact", path: "/contact", shot: "/images/work/handover/pages/contact.jpg" },
    ],
    tech: [
      ["Framework", "Next.js 16 + React 19"],
      ["Content", "Config and content files, no database: company details, listings, photos and wording edited in one place"],
      ["Listings", "A page for every business for sale, with price, profit, sales and what’s included. Buyers filter by type and price"],
      ["Lead capture", "One short form that asks sellers and buyers different questions. Optional email alerts (Resend)"],
      ["On phones", "“Call us” and “Free valuation” stay at the bottom of the screen on every page"],
      ["Colors", "Four ready color sets, changed with one word"],
      ["Hosting", "Vercel"],
      // Performance left out, same as the others. Measured Dec 29, 2026 on the same build run locally (Lighthouse 13.9 mobile, 3 runs):
      // home performance 100 in all three; accessibility 100, 29 of 29 applicable weighted audits passed (counted the same way).
      ["Accessibility", "WCAG 2.2 AA checks passed in Lighthouse: 29/29"],
    ],
    offer: { title: "Request a quote", note: "Your brand, content and domain" },
    marketing: [
      "Separate pages for selling, buying and every business for sale, plus local SEO basics, so owners and buyers in your area can find you.",
      "The selling page and each listing give a Google or Meta ad a relevant place to land. We connect tracking at launch.",
      "Every page leads to a phone call or one short form, and the form tells you which listing a buyer is asking about.",
      "Every request can send an email alert so you reply quickly. Automatic replies and reminders can be added to your build.",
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
  ...placeholders,
];

/**
 * Niches on /work, in order (the first entry, "All", is the "New on GMAX" row's stand-in and has no niche).
 * `slug` is the ?niche= value in the URL (it scrolls to that niche's row, #row-<slug>) and the row id.
 */
export type WorkFilter = { label: string; niche?: Niche; slug?: Niche };

export const FILTERS: WorkFilter[] = [
  { label: "All" },
  { label: "Med spas", niche: "med-spas", slug: "med-spas" },
  { label: "Real estate", niche: "real-estate", slug: "real-estate" },
  { label: "Builders & remodelers", niche: "builders", slug: "builders" },
  { label: "Home services", niche: "home-services", slug: "home-services" },
  { label: "Business brokers", niche: "business-brokers", slug: "business-brokers" },
];

/** Demos shown in the /work grid: only those with real content. Placeholders keep their data (and detail page) until then. */
export const LISTED: Demo[] = DEMOS.filter((d) => d.name);

/** Real demos: listed, with a live site. Their count is the Home hero's "<Count> premium websites, and counting." */
export const REAL_DEMOS: Demo[] = LISTED.filter((d) => d.liveUrl);

/** The newest real demo: the highest n with a live site (Home hero, "Just added to our Work page"). */
export const latestDemo = (demos: Demo[] = DEMOS): Demo | undefined =>
  demos.filter((d) => d.name && d.liveUrl).reduce<Demo | undefined>((a, d) => (!a || Number(d.n) > Number(a.n) ? d : a), undefined);

/** Highest n first: the newest site leads. */
export const newestFirst = (demos: Demo[]) => [...demos].sort((x, y) => Number(y.n) - Number(x.n));

/** /work billboard: the newest sites with a live site and a desktop shot. A new entry takes the first slot by itself. */
export const billboardSites = (demos: Demo[] = DEMOS, count = 3) =>
  newestFirst(demos.filter((d) => d.name && d.liveUrl && d.desktopShot)).slice(0, count);

/** A site shows "New" for this many days after its `added` date. */
export const NEW_DAYS = 14;
const DAY = 86_400_000;
/** Whether a site is still new at `now` (local midnight of its `added` day, for NEW_DAYS days). */
export const isNew = (d: Demo, now: number = Date.now()) => {
  if (!d.added) return false;
  const t = Date.parse(`${d.added}T00:00:00`);
  return now >= t && now - t < NEW_DAYS * DAY;
};

/** /work rows: "New on GMAX" (every listed site), then one per niche that has sites, in FILTERS order. Newest first. */
export type WorkRow = { id: string; title: string; niche?: Niche; demos: Demo[] };
export const workRows = (demos: Demo[] = LISTED): WorkRow[] => [
  { id: "new", title: "New on GMAX", demos: newestFirst(demos) },
  ...FILTERS.filter((f) => f.niche)
    .map((f) => ({ id: f.slug as string, title: f.label, niche: f.niche, demos: newestFirst(demos.filter((d) => d.niche === f.niche)) }))
    .filter((r) => r.demos.length > 0),
];
export const rowId = (id: string) => `row-${id}`;

/** Niche rows show up to this many cards side by side; with more, cards keep that width and the row scrolls. */
export const ROW_FIT = 4;
/**
 * Layout of a niche row from its site count, as CSS custom properties on the row (see work-stream.css): --n sets the
 * card width ((row − gaps) / min(n, 4)), --ar the aspect ratio (16:9 when two or fewer share the row, so a half-width
 * card isn't too tall) and --hs the hover scale (wide cards grow less, so they never spill off the screen).
 */
export const rowLayout = (n: number) => ({
  "--n": n,
  "--ar": n <= 2 ? "16 / 9" : "16 / 10",
  "--hs": n <= 2 ? 1.04 : n <= ROW_FIT ? 1.08 : 1.18,
});
export const nicheLabel = (d: Demo) => FILTERS.find((f) => f.niche === d.niche)?.label ?? "";

/**
 * /work is static, so "New" can't be decided at build time (it would go stale between deploys). This inline script runs
 * first inside <main> and writes the slugs that are new today to main[data-new]; NEW_CSS shows their badges
 * (.ws-new[data-for]). Without JavaScript no badge shows. The same NEW_DAYS rule as isNew.
 */
const ADDED = Object.fromEntries(LISTED.filter((d) => d.added).map((d) => [d.slug, d.added]));
export const NEW_PRE_PAINT_SCRIPT =
  `(function(){try{var a=${JSON.stringify(ADDED)},n=Date.now(),s=[];for(var k in a){var t=Date.parse(a[k]+"T00:00:00");` +
  `if(n>=t&&n-t<${NEW_DAYS * DAY})s.push(k)}document.currentScript.parentElement.setAttribute("data-new",s.join(" "))}catch(e){}})()`;
export const NEW_CSS =
  Object.keys(ADDED)
    .map((k) => `[data-new~="${k}"] .ws-new[data-for="${k}"]`)
    .join(",") + "{display:inline-block}";

export const demoHref = (d: Demo) => `/work/${d.slug}`;
export const demoName = (d: Demo) => d.name ?? `[Website name ${d.n}]`;
export const demoBestFor = (d: Demo) => d.bestFor ?? "[Best for: type of business]";
