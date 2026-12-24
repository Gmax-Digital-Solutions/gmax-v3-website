/**
 * Home hero window: seasonal editions of slide 1 ("Season").
 *
 * The edition is chosen by today's date in America/New_York. Home is pre-rendered, so the choice is made in the browser:
 * every edition's slide 1 is in the HTML, and EDITION_PRE_PAINT_SCRIPT (inlined at the top of the hero) sets
 * data-edition on the hero before first paint, so CSS shows only that edition. Without JavaScript the default shows.
 * ?edition=christmas|new-year|default previews one, but only in dev or when NEXT_PUBLIC_ALLOW_EDITION_PREVIEW=1.
 */
import { routes } from "@/lib/links";

export type EditionId = "christmas" | "new-year" | "default";

/** Card body: plain text, or a { placeholder } shown as a grey [bracketed] box until the real copy exists. */
export type BodyPart = string | { placeholder: string };

export type Edition = {
  id: EditionId;
  /** First and last day (inclusive) as MM-DD in America/New_York. A range can wrap the year (12-27 → 01-15). None: the fallback. */
  from?: string;
  to?: string;
  /** Slide 1 photo. Leave out to use the hero loop (HeroScene: poster, and the video on desktop). */
  image?: { src: string; alt: string };
  /** The Canvas card at the bottom left. Leave out for no card. */
  card?: { kicker: string; title: string; body: BodyPart[]; cta: { label: string; href: string } };
  /** Christmas: the header wordmark's dot becomes a hanging bauble. */
  ornament?: boolean;
  /** Label in the slide controls while slide 1 shows. */
  label: string;
};

const POSTER = { src: "/images/hero/hero-poster.jpg", alt: "Waterfront home in Florida at blue hour, lit from inside, with a pool and a dock" };

/** Checked in order; the first edition whose dates include today wins. Keep `default` (no dates) last. */
export const EDITIONS: Edition[] = [
  {
    id: "christmas",
    from: "12-01",
    to: "12-26",
    // Unsplash photo (Unsplash License), supplied by Billy as christmas.jpg. Photographer to confirm: the file has no credit metadata.
    image: { src: "/images/hero/christmas.jpg", alt: "Close-up of Christmas tree branches with warm lights glowing out of focus behind them" },
    card: {
      kicker: "Christmas at GMAX",
      title: "Your new homepage, under the tree.",
      body: ["Send us your website and we’ll design a preview of your new homepage, free, before we ever talk. Offer ends ", { placeholder: "[end date]" }, "."],
      cta: { label: "Get my free preview", href: routes.preview },
    },
    ornament: true,
    label: "Season",
  },
  {
    id: "new-year",
    from: "12-27",
    to: "01-15",
    // The current hero poster until a New Year photo exists.
    image: POSTER,
    card: {
      kicker: "New year, new website",
      title: "Start 2027 with a site that sells.",
      body: [{ placeholder: "[New Year offer details and end date]" }],
      cta: { label: "Book a call", href: routes.contact },
    },
    label: "Season",
  },
  // No promotion: the hero loop with no card.
  { id: "default", label: "Featured" },
];

/** The edition ids in order, for ?edition= and tests. */
export const EDITION_IDS = EDITIONS.map((e) => e.id);

/**
 * Picks an edition id for a MM-DD day. Self-contained on purpose: it is also inlined into the pre-paint script
 * (its source is serialized), so it must not use anything from outside its own body.
 */
export function editionForDay(day: string, ranges: { id: string; from?: string; to?: string }[]): string {
  for (const r of ranges) {
    if (!r.from || !r.to) return r.id;
    const inside = r.from <= r.to ? day >= r.from && day <= r.to : day >= r.from || day <= r.to;
    if (inside) return r.id;
  }
  return "default";
}

/** Today's MM-DD in America/New_York. */
export function newYorkDay(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("month")}-${get("day")}`;
}

const RANGES = EDITIONS.map(({ id, from, to }) => ({ id, from, to }));

/** The edition for a moment in time (America/New_York). */
export const editionFor = (now: Date = new Date()): Edition =>
  EDITIONS.find((e) => e.id === editionForDay(newYorkDay(now), RANGES)) ?? EDITIONS[EDITIONS.length - 1];

/** Whether ?edition= previews are honoured: in dev, or when NEXT_PUBLIC_ALLOW_EDITION_PREVIEW=1 (read at build time). */
export const EDITION_PREVIEW_ALLOWED = process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_ALLOW_EDITION_PREVIEW === "1";

/**
 * Inline script for the top of the hero <section>. It runs while the HTML is parsed (before the nav and the window paint)
 * and sets data-edition (and data-ornament for Christmas) on its parent, the hero section.
 */
export const EDITION_PRE_PAINT_SCRIPT =
  `(function(){try{` +
  `var pick=${editionForDay.toString()};` +
  `var r=${JSON.stringify(RANGES)},orn=${JSON.stringify(EDITIONS.filter((e) => e.ornament).map((e) => e.id))};` +
  `var id=null,q=${EDITION_PREVIEW_ALLOWED ? `new URLSearchParams(location.search).get("edition")` : "null"};` +
  `for(var i=0;i<r.length;i++)if(r[i].id===q)id=q;` +
  `if(!id){var p=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),m="",d="";` +
  `for(var j=0;j<p.length;j++){if(p[j].type==="month")m=p[j].value;if(p[j].type==="day")d=p[j].value}id=pick(m+"-"+d,r)}` +
  `var s=document.currentScript.parentElement;s.setAttribute("data-edition",id);if(orn.indexOf(id)>-1)s.setAttribute("data-ornament","")` +
  `}catch(e){}})();`;
