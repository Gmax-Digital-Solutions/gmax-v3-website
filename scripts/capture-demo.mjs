// Captures screenshots of a live demo website for /work.
// Usage: npm run capture:demo -- [--demo=palmgate|breezeway] [--only=hero|pages]   (Palmgate when no demo is given)
// DEMO_URL=http://localhost:3010 captures a copy running somewhere else.
//
// hero:  public/images/work/<demo>-full.jpg (full page, 1440 wide, max 8000 tall),
//        <demo>-desktop.jpg (1440 × 900 first screen) and <demo>-mobile.jpg (390 × 844 first screen).
// pages: public/images/work/<demo>/pages/<page>.jpg (first screen at 1440 × 900 @2x, resized to 1800 wide)
//        and <page>-mobile.jpg (390 × 844 @3x, resized to 780 wide), for the "Every page, side by side" strip.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const NAME = process.argv.find((a) => a.startsWith("--demo="))?.slice(7) ?? "palmgate";
const out = path.resolve("public/images/work");
const MAX_H = 8000;
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7);

/** Each demo's address and the pages for its strip. `mobile: true` also takes a phone shot. */
const DEMOS = {
  palmgate: {
    url: "https://business-broker-two.vercel.app",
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
  },
  breezeway: {
    url: "https://med-spa-sigma.vercel.app",
    pages: [
      { name: "home", path: "/", mobile: true },
      { name: "treatments", path: "/treatments" },
      { name: "wrinkle-relaxers", path: "/treatments/wrinkle-relaxers" },
      { name: "about", path: "/about" },
      { name: "visit", path: "/visit" },
      { name: "aftercare", path: "/aftercare" },
      { name: "booking", path: "/booking", mobile: true },
    ],
  },
};
if (!DEMOS[NAME]) throw new Error(`Unknown demo "${NAME}". Choose one of: ${Object.keys(DEMOS).join(", ")}`);
const BASE = process.env.DEMO_URL ?? DEMOS[NAME].url;
const PAGES = DEMOS[NAME].pages;

// Hides the demo banner, the page-open curtain and the custom cursor (a fixed, pointer-events-none layer
// pinned top-left) so they don't end up in the shots. Keep these selectors narrow: a broad [class*=cursor]
// also matches the site's <html class="has-cursor"> and Tailwind cursor-pointer buttons.
const HIDE = `
  .demo-banner, [data-demo-banner], .page-curtain,
  body .fixed.pointer-events-none.top-0.left-0 { display: none !important; }
`;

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
  await page.waitForTimeout(settle);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
}

async function captureHero(browser) {
  const desk = await open(browser, { width: 1440, height: 900 });
  await desk.addStyleTag({ content: HIDE });
  await slowScroll(desk);
  await desk.screenshot({ path: path.join(out, `${NAME}-desktop.jpg`), type: "jpeg", quality: 82 });

  // The full page is shot with reduced motion, so scroll effects (iris, pins, reveals) show their final state.
  const full = await open(browser, { width: 1440, height: 900 }, "reduce");
  await full.addStyleTag({ content: HIDE });
  await slowScroll(full);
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

const browser = await chromium.launch();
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
