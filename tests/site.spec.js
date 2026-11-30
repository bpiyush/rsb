import { test, expect } from "@playwright/test";

test("page and local assets load cleanly, without horizontal overflow", async ({
  page,
}) => {
  const errors = [];
  const badResponses = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) badResponses.push(response.url());
  });
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Spaces for life.Built with purpose.",
  );
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img) => img.complete && img.naturalWidth > 0))
      .toBe(true);
  }
  await expect
    .poll(() =>
      page
        .locator("main img")
        .evaluateAll((images) =>
          images.every((img) => img.complete && img.naturalWidth > 0),
        ),
    )
    .toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
  expect(badResponses).toEqual([]);
  await expect(page.locator('a[href="tel:+917588133334"]')).toBeVisible();
});

test("project filters show the right collection", async ({ page }) => {
  await page.goto("./#projects");
  await expect(page.locator(".project-card:visible")).toHaveCount(6);
  await page.getByRole("button", { name: "Commercial", exact: true }).click();
  await expect(page.locator(".project-card:visible")).toHaveCount(2);
  await expect(
    page.getByRole("button", { name: "Explore Abhivruddhi", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Residential", exact: true }).click();
  await expect(page.locator(".project-card:visible")).toHaveCount(4);
  await page.getByRole("button", { name: "All projects" }).click();
  await expect(page.locator(".project-card:visible")).toHaveCount(6);
});

test("gallery navigation, downloads, deep links and project enquiry work", async ({
  page,
}) => {
  await page.goto("./#projects");
  await page
    .getByRole("button", { name: "Explore Swasthi", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Swasthi" });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/#project-swasthi$/);
  await expect(page.locator("#gallery-count")).toHaveText("1 / 2");
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.locator("#gallery-count")).toHaveText("2 / 2");
  await expect(page.locator("#gallery-image")).toHaveAttribute(
    "src",
    "./assets/projects/swasthi-side.webp",
  );
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#gallery-count")).toHaveText("1 / 2");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download elevation" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("RSB-swasthi-elevation.webp");
  await page
    .getByRole("button", { name: "Enquire about this project" })
    .click();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator("#project")).toHaveValue("Swasthi");
  await expect(page.locator("#reason")).toHaveValue("Finding a home");
  await expect(page).toHaveURL(/#contact$/);
  await page.goto("./#project-vinayaka-bliss");
  await expect(
    page.getByRole("dialog", { name: "Vinayaka Bliss" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Next image" })).toBeDisabled();
  await page.getByRole("button", { name: "Close project details" }).click();
  await expect(page.locator("body")).not.toHaveClass("modal-open");
});

test("gallery closes with Escape and back navigation", async ({ page }) => {
  await page.goto("./#projects");
  await page
    .getByRole("button", { name: "Explore Abhivruddhi", exact: true })
    .click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#project-dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: "Explore Abhivruddhi", exact: true }),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "Explore Abhivruddhi", exact: true })
    .click();
  await page.goBack();
  await expect(page.locator("#project-dialog")).not.toBeVisible();
});

test("enquiry validates inputs and encodes the selected reason and free text for both channels", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.open = (...args) => {
      window.lastHandoff = args[0];
      return null;
    };
  });
  await page.goto("./#contact");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  expect(await page.evaluate(() => window.lastHandoff)).toBeUndefined();
  await page.getByLabel("Your name").fill("Asha & Raj");
  await page.getByLabel("Email or phone").fill("asha@example.com");
  await page
    .getByLabel("I’m interested in")
    .selectOption("Arrange a site visit");
  await page
    .getByRole("combobox", { name: "Project (optional)", exact: true })
    .selectOption("Shwet Elite");
  await page
    .getByLabel("Your message")
    .fill("We would like to visit on Saturday. Is 10:00 available?");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  const whatsapp = new URL(await page.evaluate(() => window.lastHandoff));
  expect(whatsapp.origin + whatsapp.pathname).toBe(
    "https://wa.me/917588133334",
  );
  expect(whatsapp.searchParams.get("text")).toContain(
    "Reason: Arrange a site visit",
  );
  expect(whatsapp.searchParams.get("text")).toContain("Project: Shwet Elite");
  expect(whatsapp.searchParams.get("text")).toContain("Asha & Raj");
  await expect(page.locator("#form-feedback")).toContainText(
    "Review and send it in WhatsApp",
  );
  await page.getByRole("button", { name: "Use email instead" }).click();
  const email = new URL(await page.evaluate(() => window.lastHandoff));
  expect(email.protocol).toBe("mailto:");
  expect(email.pathname).toBe("piyushnbagad11@gmail.com");
  expect(email.searchParams.get("subject")).toBe("RSB enquiry: Shwet Elite");
  expect(email.searchParams.get("body")).toContain("Is 10:00 available?");
  await expect(page.locator("#name")).toHaveValue("Asha & Raj");
  await expect(page.locator("#form-feedback")).toContainText(
    "Review and send it in your email app",
  );
});

test("whitespace-only enquiries are rejected", async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => {
      window.opened = true;
    };
  });
  await page.goto("./#contact");
  await page.locator("#name").fill("   ");
  await page.locator("#reason").selectOption("General enquiry");
  await page.locator("#message").fill("This message is long enough.");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  expect(
    await page.locator("#name").evaluate((input) => input.validationMessage),
  ).toBe("Please enter your name.");
  expect(await page.evaluate(() => window.opened)).toBeUndefined();
});

test("services, FAQ and privacy are usable", async ({ page }) => {
  await page.goto("./#services");
  await page.getByText("Turnkey & construction", { exact: true }).click();
  await page
    .getByRole("link", { name: "Discuss a construction project" })
    .click();
  await expect(page.locator("#reason")).toHaveValue(
    "Construction or turnkey project",
  );
  await page
    .getByText("How can I arrange a site visit?", { exact: true })
    .click();
  await expect(page.locator(".faq details").first()).toHaveAttribute(
    "open",
    "",
  );
  await page.getByRole("button", { name: "Privacy", exact: true }).click();
  await expect(
    page.getByRole("dialog", { name: "Privacy, simply." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close privacy information" }).click();
  await expect(page.locator("#privacy-dialog")).not.toBeVisible();
});

test("mobile navigation opens, follows a section and closes", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile-specific navigation");
  await page.goto("./");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(page.locator("#main-nav")).toBeVisible();
  await page
    .locator("#main-nav")
    .getByRole("link", { name: "Our projects" })
    .click();
  await expect(page.locator("#main-nav")).not.toBeVisible();
  await expect(page).toHaveURL(/#projects$/);
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});
