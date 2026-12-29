// Captures screenshots of a live demo website for /work.
// Usage: npm run capture:demo [-- --demo=palmgate|breezeway|chalkline|freeboard|seventy-four|occasion|stay-put|on-foot|last-one-in|brown-paper|any-light|elbow-room|window-seat|heavy-sleeper|handover] [--only=hero|pages]   (default: palmgate)
//
// hero:  public/images/work/<demo>-full.jpg (full page, 1440 wide, max 8000 tall),
//        <demo>-desktop.jpg (1440 × 900 first screen) and <demo>-mobile.jpg (390 × 844 first screen).
// pages: public/images/work/<demo>/pages/<page>.jpg (first screen at 1440 × 900 @2x, resized to 1800 wide)
//        and <page>-mobile.jpg (390 × 844 @3x, resized to 780 wide), for the "Every page, side by side" strip.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

/**
 * One entry per demo. `pages` feed the strip; `mobile: true` also takes a phone shot.
 * `hide` is CSS that keeps demo-only chrome out of the shots. Keep its selectors narrow: a broad [class*=cursor]
 * also matches <html class="has-cursor"> and Tailwind cursor-pointer buttons.
 */
const DEMOS = {
  palmgate: {
    base: "https://business-broker-two.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "listings", path: "/businesses-for-sale" },
      { name: "listing", path: "/businesses/marine-service-yacht-rigging-sarasota", mobile: true },
      { name: "sell", path: "/sell-a-business" },
      { name: "commercial", path: "/commercial-real-estate" },
      { name: "franchise", path: "/franchise-opportunities" },
      { name: "investor", path: "/investor-visas" },
      { name: "about", path: "/about" },
      { name: "contact", path: "/contact" },
    ],
    // The demo banner, the page-open curtain and the custom cursor (a fixed, pointer-events-none layer pinned top-left).
    hide: `
      .demo-banner, [data-demo-banner], .page-curtain,
      body .fixed.pointer-events-none.top-0.left-0 { display: none !important; }
    `,
  },
  breezeway: {
    base: "https://med-spa-sigma.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "treatments", path: "/treatments" },
      { name: "treatment", path: "/treatments/wrinkle-relaxers" },
      { name: "about", path: "/about" },
      { name: "visit", path: "/visit" },
      { name: "aftercare", path: "/aftercare" },
      { name: "booking", path: "/booking" },
    ],
    // The "Make it yours" demo panel: a fixed button at the bottom left, or the open panel. Both sit directly in <body>.
    // The site has no top demo banner (its demo note is a line of footer text).
    hide: `
      body > button.fixed.bottom-4.left-4.z-40,
      body > section[aria-label="Make it yours"] { display: none !important; }
    `,
  },
  chalkline: {
    base: "https://home-builder-ten.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "work", path: "/work" },
      { name: "project", path: "/work/the-long-house" },
      { name: "build", path: "/build" },
      { name: "process", path: "/process" },
      { name: "about", path: "/about" },
      { name: "after", path: "/after" },
      { name: "visit", path: "/visit" },
    ],
    // The "Demo site. Make it yours" button (fixed, bottom left) and the open "Make it yours" panel. Both sit directly in
    // <body> and carry data-demo-banner. There is no separate top demo bar (checked in the live DOM, Dec 23, 2026).
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  freeboard: {
    base: "https://real-estate-xi-teal.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "homes", path: "/homes" },
      { name: "home-page", path: "/homes/the-point" },
      { name: "measure", path: "/measure" },
      { name: "selling", path: "/selling" },
      { name: "name", path: "/name" },
      { name: "pickup", path: "/pickup" },
    ],
    // Same demo panel as Chalkline: the "Demo site. Make it yours" button (fixed, bottom left) and, once opened, the
    // "Make it yours" section. Both sit directly in <body> with data-demo-banner; no top bar (live DOM, Dec 23, 2026).
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "seventy-four": {
    base: "https://home-services-sigma-five.vercel.app",
    // Headings arrive swollen by the heat and tighten; the demo stops all motion within 5 s, so wait that long.
    settle: 5000,
    pages: [
      { name: "home", path: "/", mobile: true },
      // The "What's it doing?" section of the home page (section#doing), not the first screen.
      { name: "doing", path: "/", anchor: "#doing" },
      { name: "repairs", path: "/repairs" },
      { name: "new-systems", path: "/new-systems" },
      { name: "prices", path: "/prices" },
      { name: "about", path: "/about" },
      { name: "book", path: "/book" },
    ],
    // The "Demo site. Make it yours" button (fixed) and, once opened, the "Make it yours" section: both sit directly in
    // <body> with data-demo-banner, like Chalkline and Freeboard (source: src/components/demo/studio.tsx, Dec 23, 2026).
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  occasion: {
    base: "https://med-spa-occasion.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      // The date planner: a section of the home page (section#date), shot where it sits.
      { name: "date", path: "/", anchor: "#date" },
      { name: "occasions", path: "/occasions" },
      { name: "menu", path: "/menu" },
      { name: "people", path: "/people" },
      { name: "book", path: "/book?for=wedding" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "stay-put": {
    base: "https://home-remodeler-stay-put.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      // The taped list: a section of the home page (section#stays), shot where it sits.
      { name: "stays", path: "/", anchor: "#stays" },
      { name: "rooms", path: "/rooms" },
      { name: "page-one", path: "/what-stays" },
      { name: "living", path: "/living-through-it" },
      { name: "people", path: "/who-comes-in" },
      { name: "visit", path: "/visit" },
    ],
    // Same demo panel as the others: "Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "on-foot": {
    base: "https://real-estate-on-foot.vercel.app",
    // The orange walking line draws as far as the page has been scrolled (it never goes back), so scroll the phone hero too.
    settle: 2000,
    // Shoot only once the walking line has finished drawing. With reduced motion it is drawn whole at once. With motion it
    // stops a little short of its end once it scrolls out of view, so a first-screen shot only needs it to have stopped
    // (same dash offset as the last check, 500 ms ago) with its tip below the bottom of the screen. Pages without it pass.
    ready: `(() => {
      const path = document.querySelectorAll(".way-line path")[1];
      if (!path) return true;
      const off = parseFloat(path.style.strokeDashoffset || "0");
      const was = window.__wayOff;
      window.__wayOff = off;
      if (off < 1) return true;
      const top = document.querySelector(".way").getBoundingClientRect().top;
      return off === was && top + Number(document.querySelector(".way-line circle").getAttribute("cy")) > innerHeight;
    })()`,
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "homes", path: "/homes" },
      { name: "home-page", path: "/homes/the-violet-one" },
      { name: "neighborhoods", path: "/neighborhoods" },
      { name: "selling", path: "/selling" },
      { name: "walkers", path: "/who-walks-with-you" },
      { name: "book", path: "/book" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours" (fixed, bottom right) and the open "Make it yours" panel,
    // both in <body> with data-demo-banner (source: src/components/demo/studio.tsx, Dec 23, 2026).
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "last-one-in": {
    base: "https://home-services-last-one-in.vercel.app",
    // The headline drops into the water letter by letter, then bobs.
    settle: 2000,
    pages: [
      { name: "home", path: "/", mobile: true },
      // "Can we swim yet?": a section of the home page (section#swim), shot where it sits.
      { name: "swim", path: "/", anchor: "#swim" },
      { name: "every-week", path: "/every-week" },
      { name: "green-pools", path: "/green-pools" },
      { name: "crew", path: "/whos-coming" },
      { name: "prices", path: "/prices" },
      { name: "book", path: "/book" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner. The moving light on the
    // water hides itself off screen, so show all of it for the full-page shot.
    hide: `
      body > [data-demo-banner] { display: none !important; }
      .sun { visibility: visible !important; }
    `,
  },
  "brown-paper": {
    base: "https://business-broker-brown-paper.vercel.app",
    // The paper over the front window rips open in about 1.5 s.
    settle: 2500,
    pages: [
      { name: "home", path: "/", mobile: true },
      // "One of these is for sale.": the wall of shops on the home page (its heading is #one), shot where it sits.
      { name: "wall", path: "/", anchor: "#one" },
      { name: "selling", path: "/selling" },
      { name: "buying", path: "/buying" },
      { name: "business", path: "/buying/bakery" },
      { name: "who-knows", path: "/who-knows" },
      { name: "who-we-are", path: "/who-we-are" },
      { name: "talk", path: "/talk" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "any-light": {
    base: "https://med-spa-any-light.vercel.app",
    // The day runs from dawn to mid-afternoon once, about 5 s after the portrait can be lit.
    settle: 6000,
    ready: "[...document.querySelectorAll('.face:has(> canvas)')].every((f) => f.hasAttribute('data-lit'))",
    pages: [
      { name: "home", path: "/", mobile: true },
      // The five everyday lights: on the home page, and in the guide on The lights. Shot where they sit.
      { name: "avoid", path: "/", anchor: ".booth" },
      { name: "lights", path: "/lights" },
      { name: "party-flash", path: "/lights", anchor: "#party-flash" },
      { name: "first-look", path: "/first-look" },
      { name: "what-we-do", path: "/what-we-do" },
      { name: "whos-here", path: "/whos-here" },
      { name: "book", path: "/book" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "elbow-room": {
    base: "https://home-remodeler-elbow-room.vercel.app",
    settle: 2500,
    // Headlines hide until each line has been fitted to its room.
    ready: "!document.documentElement.hasAttribute('data-fitting')",
    pages: [
      { name: "home", path: "/", mobile: true },
      // Sections, shot where they sit.
      { name: "dinner", path: "/", anchor: "section:has(.seats)" },
      { name: "what-we-do", path: "/what-we-do" },
      { name: "walls", path: "/what-we-do", anchor: ".house" },
      { name: "messy-part", path: "/messy-part" },
      { name: "weeks", path: "/messy-part", anchor: "section:has(.weeks)" },
      { name: "whos-coming", path: "/whos-coming" },
      { name: "visit", path: "/visit" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "window-seat": {
    base: "https://real-estate-window-seat.vercel.app",
    // The handwriting draws itself letter by letter.
    settle: 3500,
    // Photos wait with a clean face until they've been scrolled to.
    ready: "!document.querySelector('[data-wait]')",
    pages: [
      { name: "home", path: "/", mobile: true },
      // Sections, shot where they sit.
      { name: "call", path: "/", anchor: ".room" },
      { name: "houses", path: "/houses" },
      { name: "house", path: "/houses/far-end-of-the-porch" },
      { name: "selling", path: "/selling" },
      { name: "pens", path: "/selling", anchor: ".pic:has(+ .split)" },
      { name: "who-we-are", path: "/who-we-are" },
      { name: "come-and-look", path: "/come-and-look" },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  "heavy-sleeper": {
    base: "https://home-services-heavy-sleeper.vercel.app",
    // The headline breathes and the rain needs a moment to fill the screen.
    settle: 2500,
    pages: [
      { name: "home", path: "/", mobile: true },
      // Sections, shot where they sit.
      { name: "noises", path: "/", anchor: ".bed > .in", above: 330 },
      { name: "roofs", path: "/roofs" },
      { name: "tuck", path: "/roofs", anchor: ".tuck" },
      { name: "after-a-storm", path: "/after-a-storm" },
      { name: "morning", path: "/after-a-storm", anchor: ".yard" },
      { name: "whos-up-there", path: "/whos-up-there" },
      // Far enough down to see the door hanger and the cat together.
      { name: "check-my-roof", path: "/check-my-roof", anchor: ".book", above: -335 },
    ],
    // Same demo panel as the others: "Demo site. Make it yours", in <body> with data-demo-banner.
    hide: `
      body > [data-demo-banner] { display: none !important; }
    `,
  },
  handover: {
    base: "https://business-broker-handover.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "selling", path: "/selling" },
      { name: "buying", path: "/buying" },
      // Sections, shot where they sit.
      { name: "listings", path: "/buying", anchor: "#listings" },
      { name: "business", path: "/buying/garden-center-bonita-springs" },
      { name: "numbers", path: "/buying/garden-center-bonita-springs", anchor: ".detail", above: 110 },
      { name: "about", path: "/about" },
      { name: "contact", path: "/contact" },
    ],
    // The demo panel, and the line on Contact that waits for a real street address.
    hide: `
      body > [data-demo-banner], main .contact dl > div:nth-child(3) { display: none !important; }
    `,
  },
};

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const NAME = arg("demo") ?? "palmgate";
if (!DEMOS[NAME]) {
  console.error(`Unknown demo "${NAME}". Use --demo=${Object.keys(DEMOS).join("|")}`);
  process.exit(1);
}
const { base: BASE, pages: PAGES, hide: HIDE, settle: SETTLE, ready: READY } = DEMOS[NAME];
const out = path.resolve("public/images/work");
const MAX_H = 8000;
const only = arg("only");

class PageError extends Error {}

/** Opens a page and throws PageError when it 404s, errors (5xx) or shows Next's "couldn't load" screen. */
async function load(page, url) {
  const res = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  const status = res?.status() ?? 0;
  const body = await page
    .locator("body")
    .innerText()
    .catch(() => "");
  if (status === 404) throw new PageError(`404 at ${url}`);
  // The demo answers a missing listing with a 200 "This listing is no longer available" page: treat it as a 404.
  if (/this listing is no longer available/i.test(body)) throw new PageError(`listing not found (soft 404) at ${url}`);
  if (status >= 500 || /this page couldn.t load/i.test(body)) {
    throw new PageError(`${url} didn't load (HTTP ${status}). The demo's database is probably paused: wake it, then run this again.`);
  }
}

async function open(browser, viewport, reducedMotion = "no-preference", url = BASE) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1, reducedMotion });
  await load(page, url);
  return page;
}

async function slowScroll(page, { step = 300, pause = 120, settle = 1500 } = {}) {
  await page.evaluate(
    async ([step, pause]) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await wait(pause);
      }
      window.scrollTo(0, document.documentElement.scrollHeight);
    },
    [step, pause],
  );
  await page.waitForLoadState("networkidle").catch(() => {});
  // Fonts and every image (lazy ones included, now that the scroll has reached them) before the shot.
  await page
    .evaluate(async () => {
      await document.fonts.ready;
      // Images hidden at this width never load, so don't wait for them.
      const pending = [...document.images].filter((i) => !i.complete && i.getClientRects().length);
      await Promise.all(pending.map((i) => new Promise((r) => (i.onload = i.onerror = r))));
    })
    .catch(() => {});
  await page.waitForTimeout(settle);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
}

/** Waits for the demo's own "finished" check, if it has one (On Foot: the walking line fully drawn). */
async function untilReady(page) {
  if (!READY) return;
  await page.waitForFunction(READY, null, { polling: 500, timeout: 15000 }).catch(() => console.log("  ! not ready after 15 s, shot anyway"));
}

async function captureHero(browser) {
  const desk = await open(browser, { width: 1440, height: 900 });
  await desk.addStyleTag({ content: HIDE });
  await slowScroll(desk, SETTLE ? { settle: SETTLE } : undefined);
  await untilReady(desk);
  await desk.screenshot({ path: path.join(out, `${NAME}-desktop.jpg`), type: "jpeg", quality: 82 });

  // The full page is shot with reduced motion, so scroll effects (iris, pins, reveals) show their final state.
  const full = await open(browser, { width: 1440, height: 900 }, "reduce");
  await full.addStyleTag({ content: HIDE });
  await slowScroll(full);
  await untilReady(full);
  // Scroll-pinned sections (GSAP .pin-spacer) only exist to be scrolled through: in a still image they leave a
  // tall empty gap. Collapse the spacer to its content for the full-page shot.
  await full.addStyleTag({ content: ".pin-spacer { height: auto !important; padding: 0 !important; }" });
  await full.waitForTimeout(300);
  const h = await full.evaluate(() => document.documentElement.scrollHeight);
  await full.screenshot({
    path: path.join(out, `${NAME}-full.jpg`),
    type: "jpeg",
    quality: 82,
    fullPage: true,
    clip: { x: 0, y: 0, width: 1440, height: Math.min(h, MAX_H) },
  });
  console.log(`full page: 1440 × ${Math.min(h, MAX_H)}${h > MAX_H ? ` (cropped from ${h})` : ""}`);

  const phone = await open(browser, { width: 390, height: 844 });
  await phone.addStyleTag({ content: HIDE });
  if (SETTLE) await slowScroll(phone, { settle: SETTLE });
  await untilReady(phone);
  await phone.waitForTimeout(1500);
  await phone.screenshot({ path: path.join(out, `${NAME}-mobile.jpg`), type: "jpeg", quality: 82 });

  console.log(`saved ${NAME}-full.jpg, ${NAME}-desktop.jpg, ${NAME}-mobile.jpg in public/images/work`);
}

async function capturePages(browser) {
  const dir = path.join(out, NAME, "pages");
  await mkdir(dir, { recursive: true });
  // Reduced motion so the curtain and reveals show their final state.
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: "reduce" });
  const shots = [
    ...PAGES.map((p) => ({ ...p, ctx: desk, file: `${p.name}.jpg`, width: 1800 })),
    ...PAGES.filter((p) => p.mobile).map((p) => ({ ...p, ctx: phone, file: `${p.name}-mobile.jpg`, width: 780 })),
  ];
  const saved = [];
  const skipped = [];
  for (const s of shots) {
    const page = await s.ctx.newPage();
    try {
      await load(page, BASE + s.path);
      await page.addStyleTag({ content: HIDE });
      await slowScroll(page, { step: 600, pause: 80, settle: 300 });
      await untilReady(page);
      if (s.anchor) {
        // A section shot: scroll its top to the top of the screen, then let it settle. `above` keeps that many pixels
        // of what's above it in the shot; a negative number starts further down.
        await page.evaluate(([sel, above]) => window.scrollTo(0, document.querySelector(sel).getBoundingClientRect().top + window.scrollY - above), [s.anchor, s.above ?? 0]);
        await page.waitForTimeout(SETTLE ?? 800);
      }
      await page.waitForTimeout(800);
      const png = await page.screenshot({ type: "png" });
      await sharp(png).resize({ width: s.width }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(dir, s.file));
      saved.push(s.file);
      console.log(`  ✓ ${s.file}  ${s.path}`);
    } catch (e) {
      if (!(e instanceof PageError)) throw e;
      skipped.push(`${s.file} (${e.message})`);
      console.log(`  ✗ ${s.file}  skipped: ${e.message}`);
    } finally {
      await page.close();
    }
  }
  console.log(`pages: saved ${saved.length} in public/images/work/${NAME}/pages${skipped.length ? `; skipped ${skipped.length}:\n    ${skipped.join("\n    ")}` : ""}`);
}

// Any Light draws its portraits with WebGL, which headless Chromium only does in software when it is asked to.
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
try {
  await mkdir(out, { recursive: true });
  if (only !== "pages") await captureHero(browser);
  if (only !== "hero") await capturePages(browser);
} catch (e) {
  console.error(String(e.message ?? e));
  process.exitCode = 1;
} finally {
  await browser.close();
}
