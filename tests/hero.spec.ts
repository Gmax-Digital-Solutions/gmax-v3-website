import { expect, test, type Locator, type Page } from "@playwright/test";
import { editionFor } from "@/content/hero/editions";
import { numberWord } from "@/lib/number-words";
import { DEMOS, REAL_DEMOS, latestDemo, type Demo } from "@/lib/work";

// Home hero window: seasonal editions, the latest demo, the demo count and the slide controls.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("gx-consent", JSON.stringify({ v: 1, analytics: false, at: "2026-12-22T00:00:00.000Z" })));
});

/** Noon in New York on a day (EST, -05:00, all season). */
const ny = (date: string) => new Date(`${date}T12:00:00-05:00`);

const hero = (page: Page) => {
  const win = page.getByRole("region", { name: "What’s new at GMAX" });
  return {
    win,
    section: page.locator("[data-hero]"),
    label: win.locator(".hwin-lb"),
    slide: (name: string) => win.getByRole("group", { name }),
    dot: (n: number) => win.locator(".hwin-dot").nth(n),
    next: win.getByRole("button", { name: "Next slide" }),
    prev: win.getByRole("button", { name: "Previous slide" }),
  };
};

/** The control label as shown: slide 1 renders every edition's label and CSS shows only the active edition's. */
const shown = (label: Locator) =>
  label.evaluate((el) =>
    [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE || getComputedStyle(n as Element).display !== "none").map((n) => n.textContent).join(""),
  );

/** Opens Home with the page clock fixed on a New York day, so the pre-paint script picks that day's edition. */
async function openOn(page: Page, date: string, path = "/") {
  await page.clock.install({ time: ny(date) });
  await page.goto(path);
  const h = hero(page);
  await h.win.scrollIntoViewIfNeeded();
  return h;
}

test.describe("Hero editions: dates (America/New_York)", () => {
  for (const [date, id] of [
    ["2026-12-01", "christmas"],
    ["2026-12-26", "christmas"],
    ["2026-12-27", "new-year"],
    ["2027-01-15", "new-year"],
    ["2027-01-16", "default"],
    ["2026-11-30", "default"],
    ["2027-07-04", "default"],
  ] as const) {
    test(`${date} → ${id}`, () => {
      expect(editionFor(ny(date)).id).toBe(id);
    });
  }

  test("days turn over at midnight in New York, not UTC", () => {
    // 23:30 on Dec 26 in New York is already Dec 27 in UTC.
    expect(editionFor(new Date("2026-12-27T04:30:00Z")).id).toBe("christmas");
    // 00:00 on Jan 16 in New York.
    expect(editionFor(new Date("2027-01-16T05:00:00Z")).id).toBe("default");
  });

  test("Dec 1: Christmas card, the bauble on the header wordmark, label Season", async ({ page }) => {
    const h = await openOn(page, "2026-12-01");
    await expect(h.section).toHaveAttribute("data-edition", "christmas");
    const card = h.slide("Season").locator(".hwin-card:visible");
    await expect(card).toHaveCount(1);
    await expect(card.getByRole("heading", { name: "Your new homepage, under the tree." })).toBeVisible();
    await expect(card.getByText("Christmas at GMAX")).toBeVisible();
    await expect(card.getByText("[end date]")).toBeVisible();
    await expect(card.getByRole("link", { name: /Get my free preview/ })).toHaveAttribute("href", "/#preview");
    await expect.poll(() => shown(h.label)).toBe("Season");
    await expect(page.locator(".gx-nav .gx-bauble")).toHaveCSS("opacity", "1");
    await expect(page.locator(".gx-nav > a > .gx-logo circle")).toHaveCSS("opacity", "0");
    // The mobile menu's wordmark keeps its dot.
    await expect(page.locator(".gx-menu-top .gx-logo circle")).toHaveCSS("opacity", "1");
  });

  test("Dec 27: New Year card with its placeholder, no bauble", async ({ page }) => {
    const h = await openOn(page, "2026-12-27");
    await expect(h.section).toHaveAttribute("data-edition", "new-year");
    const card = h.slide("Season").locator(".hwin-card:visible");
    await expect(card.getByRole("heading", { name: "Start 2027 with a site that sells." })).toBeVisible();
    await expect(card.getByText("[New Year offer details and end date]")).toBeVisible();
    await expect(card.getByRole("link", { name: /Book a call/ })).toHaveAttribute("href", "/contact");
    await expect(page.locator(".gx-nav .gx-bauble")).toHaveCSS("opacity", "0");
    await expect(page.locator(".gx-nav > a > .gx-logo circle")).toHaveCSS("opacity", "1");
  });

  test("Jan 16: no promotion, the hero loop with no card, label Featured", async ({ page }) => {
    const h = await openOn(page, "2027-01-16");
    await expect(h.section).toHaveAttribute("data-edition", "default");
    await expect(h.slide("Featured").locator(".hwin-card:visible")).toHaveCount(0);
    await expect(h.slide("Featured").getByRole("img", { name: /Waterfront home in Florida at blue hour/ }).locator("visible=true")).toHaveCount(1);
    await expect.poll(() => shown(h.label)).toBe("Featured");
    await expect(page.locator(".gx-nav .gx-bauble")).toHaveCSS("opacity", "0");
  });
});

test.describe("Hero editions: ?edition preview (dev)", () => {
  test("?edition= overrides the date", async ({ page }) => {
    const h = await openOn(page, "2026-12-10", "/?edition=new-year");
    await expect(h.section).toHaveAttribute("data-edition", "new-year");
    await expect(h.slide("Season").getByRole("heading", { name: "Start 2027 with a site that sells." })).toBeVisible();
  });

  test("?edition=default on a Christmas day shows no card and no bauble", async ({ page }) => {
    const h = await openOn(page, "2026-12-10", "/?edition=default");
    await expect(h.section).toHaveAttribute("data-edition", "default");
    await expect(h.win.locator(".hwin-card:visible")).toHaveCount(0);
    await expect(page.locator(".gx-nav .gx-bauble")).toHaveCSS("opacity", "0");
  });

  test("an unknown ?edition falls back to the date", async ({ page }) => {
    const h = await openOn(page, "2026-12-10", "/?edition=easter");
    await expect(h.section).toHaveAttribute("data-edition", "christmas");
  });
});

test.describe("Hero: latest demo and demo count", () => {
  test("latest demo is the highest n with a live site (today: Handover)", () => {
    expect(latestDemo()?.slug).toBe("handover");
    const fake = [
      { n: "03", slug: "a", name: "A", liveUrl: "https://a.example" },
      { n: "11", slug: "b", name: "B" }, // no live site
      { n: "10", slug: "c", name: "C", liveUrl: "https://c.example" },
      { n: "12", slug: "demo-12" }, // placeholder
    ] as Demo[];
    expect(latestDemo(fake)?.slug).toBe("c");
    expect(latestDemo(DEMOS)?.n).toBe([...REAL_DEMOS].sort((x, y) => Number(y.n) - Number(x.n))[0].n);
  });

  test("count is spelled out as a word", () => {
    expect(REAL_DEMOS.length).toBe(15);
    expect(numberWord(9)).toBe("Nine");
    expect(numberWord(10)).toBe("Ten");
    expect(numberWord(11)).toBe("Eleven");
    expect(numberWord(12)).toBe("Twelve");
    expect(numberWord(13)).toBe("Thirteen");
    expect(numberWord(14)).toBe("Fourteen");
    expect(numberWord(15)).toBe("Fifteen");
    expect(numberWord(21)).toBe("Twenty-one");
    expect(numberWord(40)).toBe("Forty");
  });

  test("Latest work slide: Handover, its host, Work page and live site links, no niche words", async ({ page }) => {
    const h = await openOn(page, "2026-12-10");
    await h.dot(1).click();
    const s = h.slide("Latest work");
    await expect(s).toBeVisible();
    await expect(s.getByText("Just added to our Work page")).toBeVisible();
    await expect(s.getByRole("heading", { name: "Handover" })).toBeVisible();
    await expect(s.locator(".hwin-bar")).toHaveText("business-broker-handover.vercel.app");
    await expect(s.getByRole("img", { name: "The Handover website homepage" })).toHaveAttribute("src", /handover-desktop/);
    await expect(s.getByRole("link", { name: "See it on our Work page" })).toHaveAttribute("href", "/work/handover");
    const live = s.getByRole("link", { name: /Visit the live site/ });
    await expect(live).toHaveAttribute("href", "https://business-broker-handover.vercel.app");
    await expect(live).toHaveAttribute("target", "_blank");
    await expect(s.locator(".hwin-txt")).not.toContainText(/broker/i);
  });

  test("Update slide: “Fifteen premium websites, and counting.” with a 3 × 3 grid linking to the newest nine", async ({ page }) => {
    const h = await openOn(page, "2026-12-10");
    await h.dot(2).click();
    const s = h.slide("Update");
    await expect(s.getByRole("heading", { name: "Fifteen premium websites, and counting." })).toBeVisible();
    const tiles = s.locator(".hwin-grid a");
    await expect(tiles).toHaveCount(9);
    for (const [k, d] of [...REAL_DEMOS].sort((a, b) => Number(a.n) - Number(b.n)).slice(-9).entries()) {
      await expect(tiles.nth(k)).toHaveAttribute("href", `/work/${d.slug}`);
      await expect(tiles.nth(k)).toHaveAccessibleName(d.name!);
    }
    await expect(s.getByRole("link", { name: /Browse the work/ })).toHaveAttribute("href", "/work");
  });
});

test.describe("Hero: slide controls", () => {
  test("dots, ‹ › and arrow keys change slides, and the label follows", async ({ page }) => {
    const h = await openOn(page, "2026-12-10");
    await expect.poll(() => shown(h.label)).toBe("Season");
    await h.next.click();
    await expect.poll(() => shown(h.label)).toBe("Latest work");
    await expect(h.dot(1)).toHaveAttribute("aria-current", "true");
    await h.next.click();
    await expect.poll(() => shown(h.label)).toBe("Update");
    await h.next.click();
    await expect.poll(() => shown(h.label)).toBe("Season");
    await h.prev.click();
    await expect.poll(() => shown(h.label)).toBe("Update");
    await h.dot(1).click();
    await expect.poll(() => shown(h.label)).toBe("Latest work");
    // Keys work while focus is inside the window.
    await h.dot(1).focus();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => shown(h.label)).toBe("Update");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect.poll(() => shown(h.label)).toBe("Season");
    // Only the active slide is reachable.
    await expect(h.win.locator(".hwin-slide[inert]")).toHaveCount(2);
  });

  test("auto-advances every 7 s, and pauses while the pointer is over it", async ({ page }) => {
    test.skip(test.info().project.name === "phone", "hover is a pointer behaviour");
    const h = await openOn(page, "2026-12-10");
    await page.mouse.move(5, 5);
    await expect(h.win).not.toHaveClass(/is-paused/);
    await page.clock.runFor(7100);
    await expect.poll(() => shown(h.label)).toBe("Latest work");
    await h.win.hover();
    await expect(h.win).toHaveClass(/is-paused/);
    await page.clock.runFor(15000);
    await expect.poll(() => shown(h.label)).toBe("Latest work");
    // Leaving restarts a full 7 s.
    await page.mouse.move(5, 5);
    await expect(h.win).not.toHaveClass(/is-paused/);
    await page.clock.runFor(6000);
    await expect.poll(() => shown(h.label)).toBe("Latest work");
    await page.clock.runFor(1200);
    await expect.poll(() => shown(h.label)).toBe("Update");
  });

  test("keyboard focus inside pauses it", async ({ page }) => {
    const h = await openOn(page, "2026-12-10");
    await page.mouse.move(5, 5);
    await h.next.focus(); // programmatic focus matches :focus-visible, like keyboard focus
    await expect(h.win).toHaveClass(/is-paused/);
    await page.clock.runFor(15000);
    await expect.poll(() => shown(h.label)).toBe("Season");
  });

  test("swipe left and right change slides on touch", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "touch only");
    const h = await openOn(page, "2026-12-10");
    const swipe = (from: number, to: number) =>
      h.win.evaluate(
        (el, [a, b]) => {
          const t = (x: number) => new Touch({ identifier: 1, target: el, clientX: x, clientY: 300 });
          el.dispatchEvent(new TouchEvent("touchstart", { touches: [t(a)], changedTouches: [t(a)], bubbles: true }));
          el.dispatchEvent(new TouchEvent("touchend", { touches: [], changedTouches: [t(b)], bubbles: true }));
        },
        [from, to],
      );
    await swipe(300, 100);
    await expect.poll(() => shown(h.label)).toBe("Latest work");
    await swipe(100, 300);
    await expect.poll(() => shown(h.label)).toBe("Season");
    await swipe(200, 180); // under 40px: ignored
    await expect.poll(() => shown(h.label)).toBe("Season");
  });

  test("tap targets below 900px: 44px tall, arrows 44 × 44, dots at least 24px wide without overlapping", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "phone layout");
    const h = await openOn(page, "2026-12-10");
    // The hit area is the button grown by its ::before (negative insets).
    const hit = (b: Locator) =>
      b.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const p = getComputedStyle(el, "::before");
        const px = (v: string) => (v === "auto" ? 0 : parseFloat(v));
        return { left: r.left + px(p.left), right: r.right - px(p.right), h: r.height - px(p.top) - px(p.bottom) };
      });
    const dots = await Promise.all([0, 1, 2].map((k) => hit(h.dot(k))));
    for (const d of dots) {
      expect(d.h).toBeGreaterThanOrEqual(44);
      expect(d.right - d.left).toBeGreaterThanOrEqual(24);
    }
    expect(dots[0].right).toBeLessThanOrEqual(dots[1].left + 0.5);
    expect(dots[1].right).toBeLessThanOrEqual(dots[2].left + 0.5);
    for (const b of [h.prev, h.next]) {
      const a = await hit(b);
      expect(a.h).toBeGreaterThanOrEqual(44);
      expect(a.right - a.left).toBeGreaterThanOrEqual(44);
      // Still a circle.
      const box = (await b.boundingBox())!;
      expect(Math.abs(box.width - box.height)).toBeLessThan(1);
    }
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });
    test("nothing advances by itself, but the dots and buttons still work", async ({ page }) => {
      const h = await openOn(page, "2026-12-10");
      await page.mouse.move(5, 5);
      await page.clock.runFor(30000);
      await expect.poll(() => shown(h.label)).toBe("Season");
      await expect(h.win).toHaveClass(/is-paused/);
      // No zoom: the photo sits at its final scale.
      await expect(h.slide("Season").locator(".hwin-ph").first()).toHaveCSS("transform", "none");
      await h.next.click();
      await expect.poll(() => shown(h.label)).toBe("Latest work");
      await h.dot(2).click();
      await expect.poll(() => shown(h.label)).toBe("Update");
      await expect(page.locator(".gx-nav .gx-bauble")).toHaveCSS("animation-name", "none");
    });
  });
});
