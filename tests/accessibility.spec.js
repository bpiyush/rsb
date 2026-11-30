import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home page and project dialog pass automated WCAG A/AA checks", async ({
  page,
}) => {
  await page.goto("./");
  const home = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(home.violations).toEqual([]);
  await page.getByRole("button", { name: "Explore this project" }).click();
  const gallery = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(gallery.violations).toEqual([]);
});
