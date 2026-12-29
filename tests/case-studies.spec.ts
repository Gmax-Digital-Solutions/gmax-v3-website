import { expect, test } from "@playwright/test";
import { SHOW_CASE_STUDIES } from "../lib/links";

// Case studies stay hidden until the first real client story exists (SHOW_CASE_STUDIES in lib/links.ts).
test.describe("Case studies hidden", () => {
  test.skip(SHOW_CASE_STUDIES, "Case studies are switched on");

  for (const path of ["/case-studies", "/case-studies/example-client-1", "/case-studies/anything"]) {
    test(`${path} returns 404`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(404);
      await expect(page).not.toHaveTitle(/case stud/i);
    });
  }

  for (const path of ["/", "/work", "/work/palmgate", "/services", "/services/web-design", "/about", "/contact", "/terms", "/privacy", "/cookies"]) {
    test(`${path} never links to or mentions Case studies`, async ({ page }) => {
      await page.goto(path);
      // The header nav, quick nav, mobile menu and footer are all in the page, shown or not.
      for (const part of [".gx-mn", ".gx-menu", "footer"]) await expect(page.locator(part).first()).toBeAttached();
      await expect(page.locator('a[href*="/case-studies"]')).toHaveCount(0);
      expect(await page.locator("body").evaluate((b) => (b as HTMLElement).innerText)).not.toMatch(/case stud/i);
    });
  }

  test("mobile menu lists five links, numbered 01 to 05, with the 55ms stagger", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator(".gx-nav").getByRole("button", { name: /menu/i }).click();
    const links = page.locator(".gx-menu.open .gx-menu-links a");
    await expect(links).toHaveCount(5);
    await expect(links.locator("b")).toHaveText(["01", "02", "03", "04", "05"]);
    await expect(links.locator("span")).toHaveText(["Work", "Services", "Process", "About", "Contact"]);
    const delays = await links.evaluateAll((els) => els.map((el) => Math.round(parseFloat(getComputedStyle(el).transitionDelay) * 1000)));
    expect(delays).toEqual([260, 315, 370, 425, 480]);
    await expect(links.first()).toBeFocused();
  });
});
