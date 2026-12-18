import { expect, test } from "@playwright/test";

test.describe("Work: Palmgate demo", () => {
  test("card shows the real demo and links to its page", async ({ page }) => {
    await page.goto("/work");
    const card = page.locator("article.wk").first();
    await expect(card.locator(".wk-url")).toHaveText("business-broker-two.vercel.app");
    await expect(card.getByText("Concept demo · fictional firm")).toBeVisible();
    await expect(card.locator(".wk-shot-img img")).toHaveAttribute("src", /palmgate-full/);
    await expect(card.getByRole("heading", { name: "Palmgate Business Advisors" })).toBeVisible();
    await expect(card.getByText("Business website · Business brokers and M&A advisors")).toBeVisible();
    await expect(card.getByText("Request a quote")).toBeVisible();
    await expect(card.getByRole("link", { name: "View website" })).toHaveAttribute("href", "/work/palmgate");
  });

  test("grid lists only demos with real content, and filters with results", async ({ page }) => {
    await page.goto("/work");
    await expect(page.locator("article.wk")).toHaveCount(1);
    await expect(page.getByText("[Demo name 02]")).toHaveCount(0);
    await expect(page.getByText("Showing 1 website", { exact: true })).toBeAttached();
    const filters = page.getByRole("group", { name: "Filter websites" }).getByRole("button");
    await expect(filters).toHaveText([/All\s*1/, /Business websites\s*1/]);
  });

  test("cards actually fade in, on load, after scrolling and after every filter", async ({ page }) => {
    // toBeVisible() ignores opacity, so check the computed value
    const shown = async () => {
      const card = page.locator("article.wk").first();
      await card.scrollIntoViewIfNeeded();
      await expect.poll(() => card.evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 }).toBe("1");
    };
    await page.goto("/work");
    await shown();
    for (const name of [/Business websites/, /^All/]) {
      await page.getByRole("button", { name }).click();
      await shown();
    }
  });

  test("detail page embeds the live site and resizes it", async ({ page }) => {
    await page.goto("/work/palmgate");
    await expect(page).toHaveTitle(/Palmgate Business Advisors · Demo website/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Palmgate Business Advisors");
    await expect(page.getByText("Concept demo · fictional firm")).toBeVisible();

    const frame = page.locator('iframe[title="Palmgate Business Advisors live demo"]');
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
    await expect(page.getByText("Concept demo · fictional firm").first()).toBeVisible();
    // demo-02 is still a placeholder, so there is no "Next website" link
    await expect(page.getByText("Next website")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText("[");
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
    await page.goto("/work/demo-02");
    await expect(page.locator(".pg-strip")).toHaveCount(0);
    await expect(page.getByText("[YOUR PRICE]")).toBeVisible();
    await expect(page.getByText("Next website")).toBeVisible();
    await expect(page.getByText("Site strip · every page of this demo laid out side by side")).toBeVisible();
  });
});
