import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const audit = async (page) => {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        message: n.failureSummary,
      })),
    })),
  ).toEqual([]);
};
test("home, standalone project and image viewer pass automated accessibility checks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await audit(page);
  await page.goto("./projects/swasthi/");
  await audit(page);
  await page.locator(".gallery-open").first().click();
  await audit(page);
});
