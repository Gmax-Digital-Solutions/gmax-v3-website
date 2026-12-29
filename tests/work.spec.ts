import { expect, test, type Page } from "@playwright/test";
import { DEMOS, billboardSites, isNew, rowLayout, workRows, type Demo } from "@/lib/work";

// Every test starts as a visitor who already chose cookies, so the cookie banner (bottom of the screen on phones)
// doesn't sit over the buttons and catch taps meant for them.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("gx-consent", JSON.stringify({ v: 1, analytics: false, at: "2026-12-22T00:00:00.000Z" })));
});

const bb = (page: Page) => {
  const root = page.getByRole("region", { name: "Featured at GMAX" });
  return { root, on: root.locator(".ws-feat.is-on"), pips: root.getByRole("button", { name: /^Show / }) };
};
const at = (page: Page, day: string) => page.clock.install({ time: new Date(`${day}T12:00:00`) });

test.describe("Work: billboard", () => {
  test("picks the 3 newest websites with a live site; a new entry takes the first slot", () => {
    expect(billboardSites().map((d) => d.slug)).toEqual(["handover", "heavy-sleeper", "window-seat"]);
    const extra: Demo[] = [
      { slug: "x16", n: "16", type: "Business website", niche: "med-spas", name: "X", liveUrl: "https://x.test", desktopShot: "/x.jpg" },
      { slug: "x17", n: "17", type: "Business website", niche: "med-spas", name: "No live site", desktopShot: "/y.jpg" },
    ];
    expect(billboardSites([...DEMOS, ...extra]).map((d) => d.slug)).toEqual(["x16", "handover", "heavy-sleeper"]);
  });

  test("shows the newest site over its own shot, with its info row and buttons", async ({ page }) => {
    await at(page, "2026-12-29");
    await page.goto("/work");
    const b = bb(page);
    await expect(b.root.locator(".ws-feat")).toHaveCount(3);
    await expect(b.on).toHaveAttribute("aria-label", "1 of 3: Handover");
    await expect(b.on.getByRole("heading", { name: "Handover" })).toBeVisible();
    await expect(b.on.locator(".ws-tag")).toHaveText("GMAX premium website · Business brokers");
    await expect(b.on.locator(".ws-meta")).toHaveText(/New\s*Live now\s*Ready to make yours\s*Sample brand\s*15 of 15/);
    await expect(b.on.getByRole("img", { name: "The Handover homepage" })).toHaveAttribute("src", /handover-desktop/);
    const live = b.on.getByRole("link", { name: "Visit the live site" });
    await expect(live).toHaveAttribute("href", "https://business-broker-handover.vercel.app");
    await expect(live).toHaveAttribute("target", "_blank");
    await expect(b.on.getByRole("link", { name: "More info" })).toHaveAttribute("href", "/work/handover");
    // The other two slides are out of the tab order and the accessibility tree.
    await expect(b.root.locator(".ws-feat[inert]")).toHaveCount(2);
    if (test.info().project.name === "desktop") await expect(b.on.locator(".ws-host")).toHaveText("business-broker-handover.vercel.app");
    else await expect(b.on.locator(".ws-host")).toBeHidden();
  });

  test("turns over every 8 s, and the pips pick a site", async ({ page }) => {
    await at(page, "2026-12-29");
    await page.goto("/work");
    const b = bb(page);
    await expect(b.on).toHaveAttribute("aria-label", /Handover/);
    await page.clock.runFor(8100);
    await expect(b.on).toHaveAttribute("aria-label", "2 of 3: Heavy Sleeper");
    await b.pips.nth(2).click();
    await expect(b.on).toHaveAttribute("aria-label", "3 of 3: Window Seat");
    await expect(b.pips.nth(2)).toHaveAttribute("aria-current", "true");
  });

  test("pauses on hover; arrow keys change the site while hovered", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "hover needs a mouse");
    await at(page, "2026-12-29");
    await page.goto("/work");
    const b = bb(page);
    await b.on.locator(".ws-title").hover();
    await page.clock.runFor(20000);
    await expect(b.on).toHaveAttribute("aria-label", /Handover/);
    await page.keyboard.press("ArrowRight");
    await expect(b.on).toHaveAttribute("aria-label", /Heavy Sleeper/);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(b.on).toHaveAttribute("aria-label", /Window Seat/);
  });

  test("pauses while keyboard focus is inside", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "keyboard");
    await at(page, "2026-12-29");
    await page.goto("/work");
    const b = bb(page);
    await b.on.getByRole("link", { name: "More info" }).focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await page.mouse.move(0, 0);
    await page.clock.runFor(20000);
    await expect(b.on).toHaveAttribute("aria-label", /Handover/);
  });

  test("swipe changes the site", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "touch");
    await page.goto("/work");
    const b = bb(page);
    const swipe = (from: number, to: number) =>
      b.root.evaluate(
        (el, [a, z]) => {
          const t = (x: number) => new Touch({ identifier: 1, target: el, clientX: x, clientY: 300 });
          el.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [t(a)], changedTouches: [t(a)] }));
          el.dispatchEvent(new TouchEvent("touchend", { bubbles: true, touches: [], changedTouches: [t(z)] }));
        },
        [from, to],
      );
    await swipe(300, 100);
    await expect(b.on).toHaveAttribute("aria-label", /Heavy Sleeper/);
    await swipe(100, 300);
    await expect(b.on).toHaveAttribute("aria-label", /Handover/);
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });
    test("doesn't advance or zoom, but the pips still work", async ({ page }) => {
      await at(page, "2026-12-29");
      await page.goto("/work");
      const b = bb(page);
      await page.clock.runFor(30000);
      await expect(b.on).toHaveAttribute("aria-label", /Handover/);
      await expect(b.on.locator(".ws-art")).toHaveCSS("transform", "none");
      await b.pips.nth(1).click();
      await expect(b.on).toHaveAttribute("aria-label", /Heavy Sleeper/);
    });
  });
});

test.describe("Work: intro and rows", () => {
  test("one h1, the intro and a jump link per row", async ({ page }) => {
    await page.goto("/work");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("Premium websites, ready to be yours.");
    await expect(page.getByText("Every site here is a real, working website we designed and built, shown with a sample brand.")).toBeVisible();
    const jump = page.getByRole("navigation", { name: "Jump to a row" }).getByRole("link");
    await expect(jump).toHaveText(["New on GMAX", "Med spas", "Real estate", "Builders & remodelers", "Home services", "Business brokers"]);
    await expect(jump.nth(2)).toHaveAttribute("href", "#row-real-estate");
  });

  test("rows and counts per niche, newest first, each card linking to its page", async ({ page }) => {
    await page.goto("/work");
    const row = (id: string) => page.locator(`#row-${id}`);
    const expected: [string, string, string[]][] = [
      ["new", "New on GMAX15 sites", ["handover", "heavy-sleeper", "window-seat", "elbow-room", "any-light", "brown-paper", "last-one-in", "on-foot", "stay-put", "occasion", "seventy-four", "freeboard", "chalkline", "breezeway", "palmgate"]],
      ["med-spas", "Med spas3 sites", ["any-light", "occasion", "breezeway"]],
      ["real-estate", "Real estate3 sites", ["window-seat", "on-foot", "freeboard"]],
      ["builders", "Builders & remodelers3 sites", ["elbow-room", "stay-put", "chalkline"]],
      ["home-services", "Home services3 sites", ["heavy-sleeper", "last-one-in", "seventy-four"]],
      ["business-brokers", "Business brokers3 sites", ["handover", "brown-paper", "palmgate"]],
    ];
    await expect(page.locator(".ws-row")).toHaveCount(expected.length);
    for (const [id, heading, slugs] of expected) {
      await expect(row(id).getByRole("heading", { level: 2 })).toHaveText(heading);
      await expect(row(id).locator(".ws-card-link")).toHaveCount(slugs.length);
      for (const [k, slug] of slugs.entries()) await expect(row(id).locator(".ws-card-link").nth(k)).toHaveAttribute("href", `/work/${slug}`);
    }
    await expect(row("new").locator(".ws-card").first().locator(".ws-num")).toHaveText("15");
    await expect(row("new").getByRole("link", { name: "Handover", exact: true })).toBeVisible();
    // Niche rows use bigger cards (above 600px; phones show one 86% card per row everywhere).
    if (test.info().project.name !== "desktop") return;
    const small = (await row("new").locator(".ws-card").first().boundingBox())!.width;
    const big = (await row("med-spas").locator(".ws-card").first().boundingBox())!.width;
    expect(big).toBeGreaterThan(small);
  });

  test("a niche with no sites gets no row (and no placeholder)", () => {
    const only = DEMOS.filter((d) => d.niche === "med-spas" && d.name);
    expect(workRows(only).map((r) => r.id)).toEqual(["new", "med-spas"]);
  });

  test("?niche=real-estate opens at the Real estate row; unknown values stay at the top", async ({ page }) => {
    await page.goto("/work?niche=real-estate");
    await expect.poll(async () => Math.round((await page.locator("#row-real-estate").boundingBox())!.y)).toBeLessThan(120);
    await expect.poll(async () => Math.round((await page.locator("#row-real-estate").boundingBox())!.y)).toBeGreaterThanOrEqual(0);
    await page.goto("/work?niche=nope");
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });

  test("a jump link scrolls to its row", async ({ page }) => {
    await page.goto("/work");
    await page.getByRole("navigation", { name: "Jump to a row" }).getByRole("link", { name: "Business brokers" }).click();
    await expect.poll(async () => Math.round((await page.locator("#row-business-brokers").boundingBox())!.y), { timeout: 5000 }).toBeLessThan(120);
  });

  test("hovering a card grows it and shows ▶ live site, ⓘ and the pitch", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "hover needs a fine pointer");
    await page.goto("/work");
    const card = page.locator("#row-new .ws-card").nth(1);
    await card.scrollIntoViewIfNeeded();
    const before = (await card.boundingBox())!.width;
    await card.hover();
    await expect(card.locator(".ws-pop")).toHaveCSS("opacity", "1");
    await expect.poll(async () => (await card.boundingBox())!.width).toBeGreaterThan(before * 1.1);
    await expect(card.getByRole("link", { name: "Visit the Heavy Sleeper live site" })).toHaveAttribute("href", "https://home-services-heavy-sleeper.vercel.app");
    await expect(card.locator(".ws-pop p")).toContainText("A roofing site you choose by ear");
  });

  test("cards are reachable by keyboard, with the panel and a Teal ring", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "keyboard");
    await page.goto("/work");
    const link = page.locator("#row-new .ws-card-link").first();
    await link.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-color", "rgb(46, 216, 195)");
    await expect(page.locator("#row-new .ws-card").first().locator(".ws-pop")).toHaveCSS("opacity", "1");
    await page.keyboard.press("Tab");
    await expect(page.locator("#row-new").getByRole("link", { name: "Visit the Handover live site" })).toBeFocused();
  });

  test("no sideways page scroll; rows scroll sideways with snap points", async ({ page }) => {
    await page.goto("/work");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    const track = page.locator("#row-new .ws-track");
    await expect(track).toHaveCSS("scroll-snap-type", "x mandatory");
    expect(await track.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  });
});

test.describe("Work: niche row card widths", () => {
  /** Business brokers, cut to 1 card and then grown to n cards in the DOM, with the row style React sets for n (rowLayout). */
  const rowOf = async (page: Page, n: number) => {
    await page.goto("/work", { waitUntil: "networkidle" });
    // Hydrated first, so React doesn't replace the cloned cards.
    await expect(page.locator("#row-new .ws-card")).toHaveCount(15);
    const row = page.locator("#row-business-brokers");
    await row.evaluate((el, [count, vars]) => {
      const track = el.querySelector(".ws-track")!;
      const [card, ...others] = track.querySelectorAll(".ws-card");
      others.forEach((c) => c.remove());
      for (let k = 1; k < (count as number); k++) track.appendChild(card.cloneNode(true));
      for (const [key, v] of Object.entries(vars as Record<string, string | number>)) (el as HTMLElement).style.setProperty(key, String(v));
    }, [n, rowLayout(n)] as const);
    return row;
  };
  const measure = (row: ReturnType<Page["locator"]>) =>
    row.evaluate((el) => {
      const t = el.querySelector(".ws-track") as HTMLElement;
      const pad = parseFloat(getComputedStyle(t).paddingLeft);
      const cards = [...t.querySelectorAll(".ws-card")].map((c) => c.getBoundingClientRect());
      return { content: t.clientWidth - 2 * pad, gap: parseFloat(getComputedStyle(t).columnGap), w: cards[0].width, h: cards[0].height, scrolls: t.scrollWidth > t.clientWidth + 1 };
    });

  for (const n of [1, 2, 4, 5]) {
    test(`${n} site${n === 1 ? "" : "s"}: ${n <= 4 ? "cards share the full row width" : "4-up width, and the row scrolls"}`, async ({ page }) => {
      const m = await measure(await rowOf(page, n));
      if (test.info().project.name === "phone") {
        // ≤ 600px: one card at 86% with the next peeking in.
        expect(m.w).toBeCloseTo(m.content * 0.86, 0);
        expect(m.scrolls).toBe(n > 1);
        return;
      }
      const k = Math.min(n, 4);
      expect(m.w).toBeCloseTo((m.content - (k - 1) * m.gap) / k, 0);
      expect(m.scrolls).toBe(n > 4);
      // 16:9 when two or fewer share the row, 16:10 otherwise.
      expect(m.w / m.h).toBeCloseTo(n <= 2 ? 16 / 9 : 16 / 10, 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    });
  }

  test("real rows: three sites are three equal cards, ending at the right gutter", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "desktop layout");
    await page.goto("/work");
    for (const niche of ["med-spas", "real-estate", "builders", "home-services", "business-brokers"]) {
      const m = await measure(page.locator(`#row-${niche}`));
      expect(m.w).toBeCloseTo((m.content - 2 * m.gap) / 3, 0);
      expect(m.scrolls).toBe(false);
    }
  });

  // Every niche has three sites now, so the two-site layout is checked on a row cut to two.
  test("two sites are two half-width cards, ending at the right gutter", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "desktop layout");
    const row = await rowOf(page, 2);
    const m = await measure(row);
    expect(m.w).toBeCloseTo((m.content - m.gap) / 2, 0);
    const gutter = await row.locator(".ws-track").evaluate((t) => parseFloat(getComputedStyle(t).paddingLeft));
    const [first, last] = await Promise.all([row.locator(".ws-card").first().boundingBox(), row.locator(".ws-card").last().boundingBox()]);
    expect(first!.x).toBeCloseTo(gutter, 0);
    expect(last!.x + last!.width).toBeCloseTo(page.viewportSize()!.width - gutter, 0);
    await expect(row.locator(".ws-arw")).toHaveCount(0);
  });

  test("wide cards grow less on hover (2 sites: 1.04)", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "hover needs a fine pointer");
    const card = (await rowOf(page, 2)).locator(".ws-card").last();
    await card.scrollIntoViewIfNeeded();
    const before = (await card.boundingBox())!;
    await card.hover();
    await expect.poll(async () => (await card.boundingBox())!.width / before.width, { timeout: 3000 }).toBeCloseTo(1.04, 2);
    const after = (await card.boundingBox())!;
    expect(after.x + after.width).toBeLessThan(page.viewportSize()!.width);
  });
});

test.describe("Work: New badges", () => {
  test("isNew: 14 days from the added day", () => {
    const d = { added: "2026-12-18" } as Demo;
    expect(isNew(d, new Date("2026-12-18T00:00:00").getTime())).toBe(true);
    expect(isNew(d, new Date("2026-12-31T23:59:00").getTime())).toBe(true);
    expect(isNew(d, new Date("2027-01-01T00:00:00").getTime())).toBe(false);
    expect(isNew(d, new Date("2026-12-17T12:00:00").getTime())).toBe(false);
    expect(isNew({} as Demo)).toBe(false);
  });

  for (const [day, count, billboardNew] of [
    ["2026-12-29", 15, true],
    ["2027-01-01", 14, true],
    ["2027-01-20", 0, false],
  ] as const) {
    test(`on ${day}: ${count} New badges in New on GMAX`, async ({ page }) => {
      await at(page, day);
      await page.goto("/work");
      await expect(page.locator("#row-new .ws-badge:visible")).toHaveCount(count);
      if (day === "2027-01-01") await expect(page.locator('#row-new .ws-badge[data-for="palmgate"]')).toBeHidden();
      const tag = bb(page).on.locator(".ws-new-txt");
      if (billboardNew) await expect(tag).toBeVisible();
      else await expect(tag).toBeHidden();
    });
  }
});

test.describe("Work: Palmgate demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/palmgate");
    await expect(page).toHaveTitle(/Palmgate Business Advisors · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Palmgate Business Advisors");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Palmgate Business Advisors live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://business-broker-two.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://business-broker-two.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText("Google Analytics 4, connected at launch")).toBeVisible();
    await expect(page.getByText("64/100 on mobile (Lighthouse)")).toHaveCount(0);
    await expect(page.getByText("Request a quote")).toBeVisible();
    await expect(page.getByText("Sample brand", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Shown with a sample brand and content. Your version uses your name, content and domain.")).toHaveCount(1);
    // The next demo (Breezeway) is real, so the "Next website" link shows and goes to it
    await expect(page.getByText("Next website")).toBeVisible();
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/breezeway");
    await expect(page.locator("main")).not.toContainText("[");
  });
});

test.describe("Work: Breezeway demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/breezeway");
    await expect(page).toHaveTitle(/Breezeway Skin Clinic · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Breezeway Skin Clinic");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Breezeway Skin Clinic live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://med-spa-sigma.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://med-spa-sigma.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText("GSAP + Lenis smooth scroll")).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 22/22")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (Chalkline) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/chalkline");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/breezeway");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(8);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("med-spa-sigma.vercel.app");
    await expect(strip.locator(".pg-url").nth(2)).toHaveText("med-spa-sigma.vercel.app/treatments/wrinkle-relaxers");
    await expect(strip.getByRole("img", { name: "Breezeway Skin Clinic: Booking page" })).toHaveCount(1);
  });
});

test.describe("Work: Chalkline demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/chalkline");
    await expect(page).toHaveTitle(/Chalkline · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Chalkline");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Chalkline live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://home-builder-ten.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://home-builder-ten.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText("Draggable build schedule with payment stages")).toBeVisible();
    await expect(page.getByText("Site-visit request form with optional email alerts (Resend)")).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 28/28")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (Freeboard) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/freeboard");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/chalkline");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("home-builder-ten.vercel.app");
    await expect(strip.locator(".pg-url").nth(2)).toHaveText("home-builder-ten.vercel.app/work/the-long-house");
    await expect(strip.getByRole("img", { name: "Chalkline: Plan a site visit page" })).toHaveCount(1);
  });
});

test.describe("Work: Freeboard demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/freeboard");
    await expect(page).toHaveTitle(/Freeboard · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Freeboard");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Freeboard live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://real-estate-xi-teal.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://real-estate-xi-teal.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText("Boat-fit checker and to-scale water depth and bridge drawings")).toBeVisible();
    await expect(page.getByText("Showing request and home-value forms with optional email alerts (Resend)")).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 27/27")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (Seventy-four) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/seventy-four");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/freeboard");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(8);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("real-estate-xi-teal.vercel.app");
    await expect(strip.locator(".pg-url").nth(2)).toHaveText("real-estate-xi-teal.vercel.app/homes/the-point");
    await expect(strip.getByRole("img", { name: "Freeboard: Get picked up page" })).toHaveCount(1);
  });
});

test.describe("Work: Seventy-four demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/seventy-four");
    await expect(page).toHaveTitle(/Seventy-four · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Seventy-four");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(page.getByText("from 96° at the top to 74° at the bottom")).toBeVisible();

    const frame = page.locator('iframe[title="Seventy-four live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://home-services-sigma-five.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://home-services-sigma-five.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^“What’s it doing\?”: visitors pick the problem/)).toBeVisible();
    await expect(page.getByText(/^“Fix it, or replace it\?”: a quick check/)).toBeVisible();
    await expect(page.getByText("One-hour windows: pick a window, see who’s coming. Optional email alerts (Resend)")).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 26/26")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (Occasion) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/occasion");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/seventy-four");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(8);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("home-services-sigma-five.vercel.app");
    await expect(strip.locator(".pg-url").nth(1)).toHaveText("home-services-sigma-five.vercel.app/#doing");
    await expect(strip.locator(".pg-url").nth(4)).toHaveText("home-services-sigma-five.vercel.app/prices");
    await expect(strip.getByRole("img", { name: "Seventy-four: Book page" })).toHaveCount(1);
  });
});

test.describe("Work: Occasion demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/occasion");
    await expect(page).toHaveTitle(/Occasion · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Occasion");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Occasion live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://med-spa-occasion.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://med-spa-occasion.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^Visitors pick the day on a calendar/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 26/26")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (Stay Put) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/stay-put");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/occasion");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(7);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("med-spa-occasion.vercel.app");
    await expect(strip.locator(".pg-url").nth(1)).toHaveText("med-spa-occasion.vercel.app/#date");
    await expect(strip.getByRole("img", { name: "Occasion: Book page" })).toHaveCount(1);
  });
});

test.describe("Work: Stay Put demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/stay-put");
    await expect(page).toHaveTitle(/Stay Put · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stay Put");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Stay Put live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://home-remodeler-stay-put.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://home-remodeler-stay-put.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^Visitors type their own number/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 26/26")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (On Foot) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/on-foot");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/stay-put");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(8);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("home-remodeler-stay-put.vercel.app");
    await expect(strip.locator(".pg-url").nth(1)).toHaveText("home-remodeler-stay-put.vercel.app/#stays");
    await expect(strip.getByRole("img", { name: "Stay Put: Book a porch visit page" })).toHaveCount(1);
  });
});

test.describe("Work: On Foot demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/on-foot");
    await expect(page).toHaveTitle(/On Foot · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("On Foot");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="On Foot live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://real-estate-on-foot.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://real-estate-on-foot.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^An orange walking line that follows the scroll/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 24/24")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next demo (Last One In) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/last-one-in");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/on-foot");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(8);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("real-estate-on-foot.vercel.app");
    await expect(strip.locator(".pg-url").nth(2)).toHaveText("real-estate-on-foot.vercel.app/homes/the-violet-one");
    await expect(strip.locator(".pg-url").nth(3)).toHaveText("real-estate-on-foot.vercel.app/neighborhoods");
    await expect(strip.getByRole("img", { name: "On Foot: Who walks with you page" })).toHaveCount(1);
  });
});

test.describe("Work: Last One In demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/last-one-in");
    await expect(page).toHaveTitle(/Last One In · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Last One In");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Last One In live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://home-services-last-one-in.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://home-services-last-one-in.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^“Can we swim yet\?”: visitors say how the pool looks/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 25/25")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next one (Brown Paper) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/brown-paper");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/last-one-in");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(8);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("home-services-last-one-in.vercel.app");
    await expect(strip.getByRole("img", { name: "Last One In: Green pools page" })).toHaveCount(1);
  });
});

test.describe("Work: Brown Paper demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/brown-paper");
    await expect(page).toHaveTitle(/Brown Paper · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Brown Paper");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Brown Paper live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://business-broker-brown-paper.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://business-broker-brown-paper.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^A front window that tears where you point/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 27/27")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next one (Any Light) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/any-light");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/brown-paper");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("business-broker-brown-paper.vercel.app");
    await expect(strip.getByRole("img", { name: "Brown Paper: Who knows page" })).toHaveCount(1);
  });
});

test.describe("Work: Any Light demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/any-light");
    await expect(page).toHaveTitle(/Any Light · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Any Light");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Any Light live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://med-spa-any-light.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://med-spa-any-light.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^Portraits lit live in the browser/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 27/27")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next one (Elbow Room) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/elbow-room");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/any-light");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("med-spa-any-light.vercel.app");
    await expect(strip.getByRole("img", { name: "Any Light: First look page" })).toHaveCount(1);
  });
});

test.describe("Work: Elbow Room demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/elbow-room");
    await expect(page).toHaveTitle(/Elbow Room · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Elbow Room");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Elbow Room live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://home-remodeler-elbow-room.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://home-remodeler-elbow-room.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^A kitchen wall visitors push back themselves/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 28/28")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next one (Window Seat) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/window-seat");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/elbow-room");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("home-remodeler-elbow-room.vercel.app");
    await expect(strip.getByRole("img", { name: "Elbow Room: What we do page" })).toHaveCount(1);
  });
});

test.describe("Work: Window Seat demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/window-seat");
    await expect(page).toHaveTitle(/Window Seat · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Window Seat");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Window Seat live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://real-estate-window-seat.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://real-estate-window-seat.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^Four markers to write on the photos with/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 27/27")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next one (Heavy Sleeper) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/heavy-sleeper");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/window-seat");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("real-estate-window-seat.vercel.app");
    await expect(strip.getByRole("img", { name: "Window Seat: Houses page" })).toHaveCount(1);
  });
});

test.describe("Work: Heavy Sleeper demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/heavy-sleeper");
    await expect(page).toHaveTitle(/Heavy Sleeper · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Heavy Sleeper");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Heavy Sleeper live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://home-services-heavy-sleeper.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://home-services-heavy-sleeper.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^A storm dial that runs the rain/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 24/24")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // The next one (Handover) is real, so the "Next website" link shows and goes to it
    await expect(page.getByRole("link", { name: /Next website/ })).toHaveAttribute("href", "/work/handover");
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/heavy-sleeper");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("home-services-heavy-sleeper.vercel.app");
    await expect(strip.getByRole("img", { name: "Heavy Sleeper: After a storm page" })).toHaveCount(1);
  });
});

test.describe("Work: Handover demo", () => {
  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/handover");
    await expect(page).toHaveTitle(/Handover · Premium website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Handover");
    await expect(page.getByText("Sample brand", { exact: true })).toBeVisible();

    const frame = page.locator('iframe[title="Handover live website"]');
    await frame.scrollIntoViewIfNeeded();
    await expect(frame).toHaveAttribute("src", "https://business-broker-handover.vercel.app");
    await expect(frame).not.toHaveAttribute("sandbox", /.*/);

    const open = page.getByRole("link", { name: "Open ↗" });
    await expect(open).toHaveAttribute("href", "https://business-broker-handover.vercel.app");
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("rel", "noopener");

    await page.getByRole("button", { name: "Mobile" }).click();
    await expect.poll(async () => (await frame.boundingBox())?.width).toBeLessThanOrEqual(400);

    await expect(page.getByText(/^A page for every business for sale/)).toBeVisible();
    await expect(page.getByText("WCAG 2.2 AA checks passed in Lighthouse: 29/29")).toBeVisible();
    await expect(page.getByText("Request a quote")).toBeVisible();
    // demo-16 is still a placeholder, so there is no "Next website" link
    await expect(page.getByText("Next website")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("[");
  });

  test("page strip shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/handover");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("business-broker-handover.vercel.app");
    await expect(strip.getByRole("img", { name: "Handover: Businesses for sale page" })).toHaveCount(1);
  });
});

test.describe("Work: depth scene slideshow", () => {
  const scene = (page: import("@playwright/test").Page) => {
    const region = page.getByRole("region", { name: "Website previews" });
    return {
      region,
      shots: region.locator(".ds-slide.is-on img"),
      caption: region.locator("a.ds-cap"),
      dot: (name: string) => region.getByRole("button", { name: `Show ${name}` }),
    };
  };

  test("shows the first listed demo, and its caption links to its page", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await expect(s.region).toHaveAttribute("aria-roledescription", "carousel");
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.shots).toHaveCount(2);
    await expect(s.shots.nth(0)).toHaveAttribute("src", /palmgate-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /palmgate-mobile/);
    await expect(s.shots.nth(0)).toHaveAttribute("alt", "Palmgate Business Advisors website on desktop");
    await expect(s.caption).toHaveText(/Palmgate Business Advisors\s*Business brokers/i);
    await expect(s.caption).toHaveAttribute("href", "/work/palmgate");
    await expect(s.dot("Palmgate Business Advisors")).toHaveAttribute("aria-current", "true");
  });

  test("clicking the second demo's dot swaps both images and the caption", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await s.dot("Breezeway Skin Clinic").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /breezeway-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /breezeway-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Breezeway Skin Clinic website on a phone");
    await expect(s.caption).toHaveText(/Breezeway Skin Clinic\s*Med spas/i);
    await expect(s.caption).toHaveAttribute("href", "/work/breezeway");
    await expect(s.dot("Breezeway Skin Clinic")).toHaveAttribute("aria-current", "true");
    await expect(s.dot("Palmgate Business Advisors")).not.toHaveAttribute("aria-current", /.*/);
    // Only the active slide's images carry alt text
    await expect(s.region.locator('.ds-slide:not(.is-on) img:not([alt=""])')).toHaveCount(0);
  });

  test("includes Freeboard, one dot per listed demo", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot")).toHaveCount(15);
    await s.dot("Freeboard").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /freeboard-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /freeboard-mobile/);
    await expect(s.caption).toHaveText(/Freeboard\s*Real estate/i);
    await expect(s.caption).toHaveAttribute("href", "/work/freeboard");
  });

  test("includes Seventy-four, right after Freeboard", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(3)).toHaveAttribute("aria-label", "Show Freeboard");
    await expect(s.region.locator(".ds-dot").nth(4)).toHaveAttribute("aria-label", "Show Seventy-four");
    await s.dot("Seventy-four").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /seventy-four-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /seventy-four-mobile/);
    await expect(s.shots.nth(0)).toHaveAttribute("alt", "Seventy-four website on desktop");
    await expect(s.caption).toHaveText(/Seventy-four\s*Home services/i);
    await expect(s.caption).toHaveAttribute("href", "/work/seventy-four");
  });

  test("includes On Foot, right after Stay Put", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(6)).toHaveAttribute("aria-label", "Show Stay Put");
    await expect(s.region.locator(".ds-dot").nth(7)).toHaveAttribute("aria-label", "Show On Foot");
    await s.dot("On Foot").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /on-foot-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /on-foot-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "On Foot website on a phone");
    await expect(s.caption).toHaveText(/On Foot\s*Real estate/i);
    await expect(s.caption).toHaveAttribute("href", "/work/on-foot");
  });

  test("includes Last One In, right after On Foot", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(8)).toHaveAttribute("aria-label", "Show Last One In");
    await s.dot("Last One In").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /last-one-in-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /last-one-in-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Last One In website on a phone");
    await expect(s.caption).toHaveText(/Last One In\s*Home services/i);
    await expect(s.caption).toHaveAttribute("href", "/work/last-one-in");
  });

  test("includes Brown Paper, right after Last One In", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(9)).toHaveAttribute("aria-label", "Show Brown Paper");
    await s.dot("Brown Paper").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /brown-paper-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /brown-paper-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Brown Paper website on a phone");
    await expect(s.caption).toHaveText(/Brown Paper\s*Business brokers/i);
    await expect(s.caption).toHaveAttribute("href", "/work/brown-paper");
  });

  test("includes Any Light, right after Brown Paper", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(10)).toHaveAttribute("aria-label", "Show Any Light");
    await s.dot("Any Light").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /any-light-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /any-light-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Any Light website on a phone");
    await expect(s.caption).toHaveText(/Any Light\s*Med spas/i);
    await expect(s.caption).toHaveAttribute("href", "/work/any-light");
  });

  test("includes Elbow Room, right after Any Light", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(11)).toHaveAttribute("aria-label", "Show Elbow Room");
    await s.dot("Elbow Room").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /elbow-room-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /elbow-room-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Elbow Room website on a phone");
    await expect(s.caption).toHaveText(/Elbow Room\s*Builders & remodelers/i);
    await expect(s.caption).toHaveAttribute("href", "/work/elbow-room");
  });

  test("includes Window Seat, right after Elbow Room", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(12)).toHaveAttribute("aria-label", "Show Window Seat");
    await s.dot("Window Seat").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /window-seat-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /window-seat-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Window Seat website on a phone");
    await expect(s.caption).toHaveText(/Window Seat\s*Real estate/i);
    await expect(s.caption).toHaveAttribute("href", "/work/window-seat");
  });

  test("includes Heavy Sleeper, right after Window Seat", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(13)).toHaveAttribute("aria-label", "Show Heavy Sleeper");
    await s.dot("Heavy Sleeper").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /heavy-sleeper-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /heavy-sleeper-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Heavy Sleeper website on a phone");
    await expect(s.caption).toHaveText(/Heavy Sleeper\s*Home services/i);
    await expect(s.caption).toHaveAttribute("href", "/work/heavy-sleeper");
  });

  test("includes Handover, right after Heavy Sleeper", async ({ page }) => {
    await page.goto("/work");
    const s = scene(page);
    await s.caption.scrollIntoViewIfNeeded();
    await expect(s.region.locator(".ds-dot").nth(14)).toHaveAttribute("aria-label", "Show Handover");
    await s.dot("Handover").click();
    await expect(s.shots.nth(0)).toHaveAttribute("src", /handover-desktop/);
    await expect(s.shots.nth(1)).toHaveAttribute("src", /handover-mobile/);
    await expect(s.shots.nth(1)).toHaveAttribute("alt", "Handover website on a phone");
    await expect(s.caption).toHaveText(/Handover\s*Business brokers/i);
    await expect(s.caption).toHaveAttribute("href", "/work/handover");
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });
    test("nothing advances by itself", async ({ page }) => {
      await page.goto("/work");
      const s = scene(page);
      await s.caption.scrollIntoViewIfNeeded();
      await page.mouse.move(0, 0);
      await page.waitForTimeout(6000);
      await expect(s.shots.nth(0)).toHaveAttribute("src", /palmgate-desktop/);
      await expect(s.caption).toHaveAttribute("href", "/work/palmgate");
    });
  });
});

test.describe("Work: Palmgate page strip", () => {
  test("shows every captured page in order, with real addresses", async ({ page }) => {
    await page.goto("/work/palmgate");
    const strip = page.locator(".pg-strip");
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator("figure")).toHaveCount(9);
    await expect(strip.locator(".pg-phone")).toHaveCount(1);
    await expect(strip.locator(".pg-url").first()).toHaveText("business-broker-two.vercel.app");
    await expect(strip.locator(".pg-url").nth(2)).toHaveText("business-broker-two.vercel.app/sell-a-business");
    await expect(strip.getByRole("img", { name: "Palmgate Business Advisors: Contact page" })).toHaveCount(1);
  });

  test("other demos keep the strip placeholder", async ({ page }) => {
    await page.goto("/work/demo-16");
    await expect(page.locator(".pg-strip")).toHaveCount(0);
    await expect(page.getByText("[YOUR PRICE]")).toBeVisible();
    await expect(page.getByText("Next website")).toBeVisible();
    await expect(page.getByText("Site strip · every page of this website laid out side by side")).toBeVisible();
  });
});

test.describe("Brand language: ready-made websites, never demos", () => {
  // Visitor-facing copy only: page text, headings, buttons, labels, alt text, titles and meta descriptions.
  // Links (hrefs), slugs and code names are free to keep "demo".
  const BANNED = /\bdemos?\b|concept|fictional|made[- ]up|not a client/i;
  for (const path of ["/", "/work", "/work/palmgate", "/work/last-one-in", "/work/brown-paper", "/work/any-light", "/work/elbow-room", "/work/window-seat", "/work/heavy-sleeper", "/work/handover", "/services", "/services/web-design", "/about", "/contact", "/terms", "/privacy"]) {
    test(`${path} has no demo/concept wording`, async ({ page }) => {
      await page.goto(path);
      const copy = await page.evaluate(() => {
        const attrs = [...document.querySelectorAll("[alt],[aria-label],[title],[placeholder]")].flatMap((el) =>
          ["alt", "aria-label", "title", "placeholder"].map((a) => el.getAttribute(a) ?? ""),
        );
        const meta = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
        const body = document.body.cloneNode(true) as HTMLElement;
        body.querySelectorAll("script, style, noscript, template").forEach((el) => el.remove());
        return [document.title, meta, body.textContent ?? "", ...attrs].join("\n");
      });
      const hits = copy.split("\n").filter((l) => BANNED.test(l)).map((l) => l.trim().slice(0, 160));
      expect(hits).toEqual([]);
    });
  }

  test("each billboard slide, Work card and detail page carries one Sample brand tag", async ({ page }) => {
    await page.goto("/work");
    const slides = page.locator(".ws-feat");
    for (let i = 0; i < (await slides.count()); i++) await expect(slides.nth(i).getByText("Sample brand", { exact: true })).toHaveCount(1);
    const cards = page.locator(".ws-card");
    for (let i = 0; i < (await cards.count()); i++) await expect(cards.nth(i).getByText("Sample brand", { exact: true })).toHaveCount(1);
    await page.goto("/work/on-foot");
    await expect(page.locator("main").getByText("Sample brand", { exact: true })).toHaveCount(1);
    await expect(page.getByText("Shown with a sample brand and content. Your version uses your name, content and domain.")).toHaveCount(1);
  });
});
