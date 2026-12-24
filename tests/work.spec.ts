import { expect, test } from "@playwright/test";

// Every test starts as a visitor who already chose cookies, so the cookie banner (bottom of the screen on phones)
// doesn't sit over the filter buttons and catch taps meant for them.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("gx-consent", JSON.stringify({ v: 1, analytics: false, at: "2026-12-22T00:00:00.000Z" })));
});

test.describe("Work: Palmgate demo", () => {
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").first();
    await expect(card.locator(".wk-url")).toHaveText("business-broker-two.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /palmgate-full/);
    await expect(card.getByRole("heading", { name: "Palmgate Business Advisors" })).toBeVisible();
    await expect(card.getByText("Business website · Business brokers and M&A advisors")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/palmgate");
  });

  test("grid lists only demos with real content; every niche filter shows, with counts", async ({ page }) => {
    await page.goto("/work");
    await expect(page.locator("article.wk")).toHaveCount(9);
    await expect(page.getByText("[Website name 10]")).toHaveCount(0);
    await expect(page.getByText("Showing 9 websites", { exact: true })).toBeAttached();
    const filters = page.getByRole("group", { name: "Filter websites" }).getByRole("button");
    await expect(filters).toHaveText([
      /^All\s*9$/,
      /^Med spas\s*2$/,
      /^Real estate\s*2$/,
      /^Builders & remodelers\s*2$/,
      /^Home services\s*2$/,
      /^Business brokers\s*1$/,
    ]);
    await expect(filters.first()).toHaveAttribute("aria-pressed", "true");
  });

  test("cards actually fade in, on load, after scrolling and after every filter", async ({ page }) => {
    // toBeVisible() ignores opacity, so check the computed value. An empty niche fades its empty state in instead.
    // Wait for the swap (item count and first item's text) before reading opacity, so the old cards fading out don't count.
    const shown = async (count: number, first: string) => {
      const items = page.locator(".wk-grid > .wk:visible");
      await expect(items).toHaveCount(count);
      await expect(items.first()).toContainText(first);
      await expect
        .poll(() => items.first().evaluate((el) => (el.scrollIntoView({ block: "center" }), getComputedStyle(el).opacity)), { timeout: 5000 })
        .toBe("1");
    };
    await page.goto("/work");
    await shown(9, "Palmgate Business Advisors");
    const group = page.getByRole("group", { name: "Filter websites" });
    const steps: [string, number, string][] = [
      ["Med spas", 2, "Breezeway Skin Clinic"],
      ["Real estate", 2, "Freeboard"],
      ["Builders & remodelers", 2, "Chalkline"],
      ["Home services", 2, "Seventy-four"],
      ["Business brokers", 1, "Palmgate Business Advisors"],
      ["All", 9, "Palmgate Business Advisors"],
    ];
    for (const [name, count, first] of steps) {
      await group.getByRole("button", { name: new RegExp(`^${name}`) }).click();
      await expect(group.getByRole("button", { name: new RegExp(`^${name}`) })).toHaveAttribute("aria-pressed", "true");
      await shown(count, first);
    }
  });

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

test.describe("Work: niche filters", () => {
  const filter = (page: import("@playwright/test").Page, name: string) =>
    page.getByRole("group", { name: "Filter websites" }).getByRole("button", { name: new RegExp(`^${name}`) });

  test("Business brokers shows only Palmgate, and writes ?niche= to the address", async ({ page }) => {
    await page.goto("/work");
    await filter(page, "Business brokers").click();
    await expect(filter(page, "Business brokers")).toHaveAttribute("aria-pressed", "true");
    await expect(filter(page, "All")).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("article.wk")).toHaveCount(1);
    await expect(page.locator("article.wk").getByRole("heading", { name: "Palmgate Business Advisors" })).toBeVisible();
    await expect(page.getByText("Showing 1 website", { exact: true })).toBeAttached();
    await expect(page).toHaveURL(/\/work\?niche=business-brokers$/);
    // Back to All removes the parameter
    await filter(page, "All").click();
    await expect(page.locator("article.wk")).toHaveCount(9);
    await expect(page).toHaveURL(/\/work$/);
  });

  // Every niche has a demo now, so the empty state ("No … website yet.") can't be reached with the real data.
  test("Home services shows Seventy-four, then Last One In, with no empty state", async ({ page }) => {
    await page.goto("/work");
    await filter(page, "Home services").click();
    await expect(page.locator("article.wk")).toHaveCount(2);
    await expect(page.locator("article.wk").nth(0).getByRole("heading", { name: "Seventy-four" })).toBeVisible();
    await expect(page.locator("article.wk").nth(1).getByRole("heading", { name: "Last One In" })).toBeVisible();
    await expect(page.getByText("No home services website yet.")).toHaveCount(0);
    await expect(page.getByText("Showing 2 websites", { exact: true })).toBeAttached();
    await expect(page).toHaveURL(/\?niche=home-services$/);
  });

  test("/work?niche=business-brokers opens with that filter active", async ({ page }) => {
    await page.goto("/work?niche=business-brokers");
    await expect(filter(page, "Business brokers")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article.wk")).toHaveCount(1);
    await expect(page.locator("article.wk").getByRole("heading", { name: "Palmgate Business Advisors" })).toBeVisible();
    await expect(page.getByText("Showing 1 website", { exact: true })).toBeAttached();
  });

  test("/work?niche=builders opens with both builder demos, Chalkline first", async ({ page }) => {
    await page.goto("/work?niche=builders");
    await expect(filter(page, "Builders & remodelers")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article.wk")).toHaveCount(2);
    await expect(page.locator("article.wk").nth(0).getByRole("heading", { name: "Chalkline" })).toBeVisible();
    await expect(page.locator("article.wk").nth(1).getByRole("heading", { name: "Stay Put" })).toBeVisible();
    await expect(page.getByText("No builder or remodeler website yet.")).toHaveCount(0);
    await expect(page.getByText("Showing 2 websites", { exact: true })).toBeAttached();
  });

  test("/work?niche=real-estate opens with both real estate demos, Freeboard first", async ({ page }) => {
    await page.goto("/work?niche=real-estate");
    await expect(filter(page, "Real estate")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article.wk")).toHaveCount(2);
    await expect(page.locator("article.wk").nth(0).getByRole("heading", { name: "Freeboard" })).toBeVisible();
    await expect(page.locator("article.wk").nth(1).getByRole("heading", { name: "On Foot" })).toBeVisible();
    await expect(page.getByText("No real estate website yet.")).toHaveCount(0);
    await expect(page.getByText("Showing 2 websites", { exact: true })).toBeAttached();
  });

  test("an unknown ?niche falls back to All", async ({ page }) => {
    await page.goto("/work?niche=space-tourism");
    await expect(filter(page, "All")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article.wk")).toHaveCount(9);
    await expect(page).toHaveURL(/\/work$/);
  });

  test("filters work from the keyboard", async ({ page }) => {
    await page.goto("/work");
    await filter(page, "All").focus();
    await page.keyboard.press("Tab");
    await expect(filter(page, "Med spas")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(filter(page, "Med spas")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article.wk").getByRole("heading", { name: "Breezeway Skin Clinic" })).toBeVisible();
  });
});

test.describe("Work: Breezeway demo", () => {
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(1);
    await expect(card.locator(".wk-url")).toHaveText("med-spa-sigma.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /breezeway-full/);
    await expect(card.getByRole("heading", { name: "Breezeway Skin Clinic" })).toBeVisible();
    await expect(card.getByText("Business website · Med spas and aesthetic clinics")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/breezeway");
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(2);
    await expect(card.locator(".wk-url")).toHaveText("home-builder-ten.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /chalkline-full/);
    await expect(card.getByRole("heading", { name: "Chalkline" })).toBeVisible();
    await expect(card.getByText("Business website · Home builders and remodelers")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/chalkline");
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(3);
    await expect(card.locator(".wk-url")).toHaveText("real-estate-xi-teal.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /freeboard-full/);
    await expect(card.getByRole("heading", { name: "Freeboard" })).toBeVisible();
    await expect(card.getByText("Business website · Real estate brokers and agents")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/freeboard");
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(4);
    await expect(card.locator(".wk-url")).toHaveText("home-services-sigma-five.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /seventy-four-full/);
    await expect(card.getByRole("heading", { name: "Seventy-four" })).toBeVisible();
    await expect(card.getByText("Business website · Air conditioning and home service companies")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/seventy-four");
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(5);
    await expect(card.locator(".wk-url")).toHaveText("med-spa-occasion.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /occasion-full/);
    await expect(card.getByRole("heading", { name: "Occasion" })).toBeVisible();
    await expect(card.getByText("Business website · Med spas with clients getting ready for an event")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/occasion");
  });

  test("Med spas lists both med spa demos, Breezeway first", async ({ page }) => {
    await page.goto("/work?niche=med-spas");
    await expect(page.locator("article.wk")).toHaveCount(2);
    await expect(page.locator("article.wk").nth(0).getByRole("heading", { name: "Breezeway Skin Clinic" })).toBeVisible();
    await expect(page.locator("article.wk").nth(1).getByRole("heading", { name: "Occasion" })).toBeVisible();
    await expect(page.getByText("Showing 2 websites", { exact: true })).toBeAttached();
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(6);
    await expect(card.locator(".wk-url")).toHaveText("home-remodeler-stay-put.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /stay-put-full/);
    await expect(card.getByRole("heading", { name: "Stay Put" })).toBeVisible();
    await expect(card.getByText("Business website · Remodelers who work in older, lived-in homes")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/stay-put");
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(7);
    await expect(card.locator(".wk-url")).toHaveText("real-estate-on-foot.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /on-foot-full/);
    await expect(card.getByRole("heading", { name: "On Foot" })).toBeVisible();
    await expect(card.getByText("Business website · Brokerages and agents in walkable neighborhoods")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/on-foot");
  });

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
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").nth(8);
    await expect(card.locator(".wk-url")).toHaveText("home-services-last-one-in.vercel.app");
    await expect(card.getByText("Sample brand", { exact: true })).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /last-one-in-full/);
    await expect(card.getByRole("heading", { name: "Last One In" })).toBeVisible();
    await expect(card.getByText("Business website · Pool care and other weekly home service companies")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/last-one-in");
  });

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
    // demo-10 is still a placeholder, so there is no "Next website" link
    await expect(page.getByText("Next website")).toHaveCount(0);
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
    await expect(s.region.locator(".ds-dot")).toHaveCount(9);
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
    await page.goto("/work/demo-10");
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
  for (const path of ["/", "/work", "/work/palmgate", "/work/last-one-in", "/services", "/services/web-design", "/about", "/case-studies", "/contact", "/terms", "/privacy"]) {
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

  test("each Work card and detail page carries one Sample brand tag", async ({ page }) => {
    await page.goto("/work");
    const cards = page.locator("article.wk");
    const n = await cards.count();
    for (let i = 0; i < n; i++) await expect(cards.nth(i).getByText("Sample brand", { exact: true })).toHaveCount(1);
    await page.goto("/work/on-foot");
    await expect(page.locator("main").getByText("Sample brand", { exact: true })).toHaveCount(1);
    await expect(page.getByText("Shown with a sample brand and content. Your version uses your name, content and domain.")).toHaveCount(1);
  });
});
