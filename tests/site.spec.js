import { test, expect } from "@playwright/test";
const names = {
  swasthi: "Swasthi",
  abhivruddhi: "Abhivruddhi",
  "shwet-elite": "Shwet Elite",
  "shreesha-residency": "Shreesha Residency",
  "vardhan-square": "Vardhan Square",
  "vinayaka-bliss": "Vinayaka Bliss",
};

test("homepage assets, project links and layout load cleanly", async ({
  page,
}) => {
  const errors = [],
    failures = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) failures.push(r.url());
  });
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Spaces for your next chapter.",
  );
  await expect(page.locator(".hero")).toContainText("next chapter.");
  await expect(page.locator(".project-grid .project-link")).toHaveCount(6);
  for (const img of await page
    .locator(".project-grid img, .story img, .social-photo img")
    .all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0))
      .toBe(true);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
  expect(failures).toEqual([]);
  await expect(
    page.locator('.footer-contact a[href="tel:+917588133334"]'),
  ).toBeVisible();
  await expect(page.locator(".social-inner a").first()).toHaveAttribute(
    "href",
    "https://www.instagram.com/rsbbuilders/reels/",
  );
});

test("hero uses RSB imagery and one motion control", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".hero video")).toHaveCount(0);
  await expect(page.locator(".hero-poster img")).toHaveAttribute(
    "src",
    /assets\/projects\/swasthi.webp$/,
  );
  await expect(page.locator(".hero-controls button:visible")).toHaveCount(1);
  await expect(page.locator(".hero")).toHaveClass(/hero-motion/);
  await page.getByRole("button", { name: "Pause hero animation" }).click();
  await expect(page.locator(".hero")).not.toHaveClass(/hero-motion/);
  await page.getByRole("button", { name: "Play hero animation" }).click();
  await expect(page.locator(".hero")).toHaveClass(/hero-motion/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hero")).not.toHaveClass(/hero-motion/);
  await expect(page.locator("#hero-motion-toggle")).toBeHidden();
});

test("project cards form compact aligned rows", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#projects");
  const boxes = await page
    .locator(".project-grid .project-card")
    .evaluateAll((cards) =>
      cards.map((card) => {
        const { x, y, height, width } = card.getBoundingClientRect();
        return { x, y, height, width };
      }),
    );
  expect(
    Math.max(...boxes.map((b) => b.height)) -
      Math.min(...boxes.map((b) => b.height)),
  ).toBeLessThan(2);
  if (testInfo.project.name === "desktop") {
    expect(boxes[0].y).toBe(boxes[1].y);
    expect(boxes[1].y).toBe(boxes[2].y);
    expect(boxes[0].width).toBeLessThan(450);
  }
  await expect(page.locator("body")).not.toContainText(
    "Architectural visualizations introduce",
  );
});

test("project filters show the correct collection", async ({ page }) => {
  await page.goto("./#projects");
  await page.getByRole("button", { name: "Commercial", exact: true }).click();
  await expect(page.locator(".project-grid .project-card:visible")).toHaveCount(
    2,
  );
  await page.getByRole("button", { name: "Residential", exact: true }).click();
  await expect(page.locator(".project-grid .project-card:visible")).toHaveCount(
    4,
  );
  await page.getByRole("button", { name: "All projects", exact: true }).click();
  await expect(page.locator(".project-grid .project-card:visible")).toHaveCount(
    6,
  );
});

test("all six projects have directly accessible, independently reloadable pages", async ({
  page,
}) => {
  for (const [slug, name] of Object.entries(names)) {
    await page.goto(`./projects/${slug}/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator("#enquiry-form")).toHaveAttribute(
      "data-project-name",
      name,
    );
    await expect(page.locator("#project")).toHaveValue(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://bpiyush.github.io/rsb/projects/${slug}/`,
    );
    await expect(page.locator(".gallery-open")).toHaveCount(
      ["swasthi", "abhivruddhi"].includes(slug) ? 2 : 1,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Vinayaka Bliss",
  );
});

test("project cards navigate to pages and historic shared links still resolve", async ({
  page,
}) => {
  await page.goto("./#projects");
  await page.locator('.project-link[href="./projects/swasthi/"]').click();
  await expect(page).toHaveURL(/\/projects\/swasthi\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Swasthi");
  await page.goto("./#project-abhivruddhi");
  await expect(page).toHaveURL(/\/projects\/abhivruddhi\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Abhivruddhi",
  );
});

test("full image viewer supports keyboard navigation, downloads and focus return", async ({
  page,
}) => {
  await page.goto("./projects/swasthi/#gallery");
  const trigger = page.getByRole("button", {
    name: "View full image: Swasthi front elevation with landscaped surroundings",
  });
  await trigger.click();
  await expect(page.locator("#image-dialog")).toBeVisible();
  await expect(page.locator("#viewer-count")).toHaveText("1 / 2");
  await page.getByRole("button", { name: "Next image", exact: true }).click();
  await expect(page.locator("#viewer-count")).toHaveText("2 / 2");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#viewer-count")).toHaveText("1 / 2");
  const promise = page.waitForEvent("download");
  await page.locator("#viewer-download").click();
  expect((await promise).suggestedFilename()).toBe("RSB-swasthi.webp");
  await page.keyboard.press("Escape");
  await expect(page.locator("#image-dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await page.goto("./projects/shwet-elite/#gallery");
  await page.locator(".gallery-open").click();
  await expect(
    page.getByRole("button", { name: "Next image", exact: true }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Close image viewer" }).click();
  await expect(page.locator("body")).not.toHaveClass("modal-open");
});

test("project enquiry validates and includes its project in WhatsApp and email", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.open = (...args) => {
      window.lastHandoff = args[0];
      return null;
    };
  });
  await page.goto("./projects/swasthi/#contact");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  expect(await page.evaluate(() => window.lastHandoff)).toBeUndefined();
  await page.getByLabel("Your name").fill("Asha & Raj");
  await page.getByLabel("Email or phone").fill("asha@example.com");
  await page
    .getByLabel("I’m interested in")
    .selectOption("Arrange a site visit");
  await page
    .getByLabel("Your message")
    .fill("We would like to visit on Saturday. Is 10:00 available?");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  const wa = new URL(await page.evaluate(() => window.lastHandoff));
  expect(wa.origin + wa.pathname).toBe("https://wa.me/917588133334");
  expect(wa.searchParams.get("text")).toContain("Project: Swasthi");
  expect(wa.searchParams.get("text")).toContain("Reason: Arrange a site visit");
  expect(wa.searchParams.get("text")).toContain("Asha & Raj");
  await expect(page.locator("#form-feedback")).toContainText(
    "Review and send it in WhatsApp",
  );
  await page.getByRole("button", { name: "Use email instead" }).click();
  const mail = new URL(await page.evaluate(() => window.lastHandoff));
  expect(mail.protocol).toBe("mailto:");
  expect(mail.pathname).toBe("piyushnbagad11@gmail.com");
  expect(mail.searchParams.get("subject")).toBe("RSB enquiry: Swasthi");
  expect(mail.searchParams.get("body")).toContain("Is 10:00 available?");
  await expect(page.locator("#name")).toHaveValue("Asha & Raj");
});

test("homepage enquiry supports selected projects and rejects whitespace", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.open = (...args) => {
      window.lastHandoff = args[0];
      return null;
    };
  });
  await page.goto("./#contact");
  await page.locator("#name").fill("   ");
  await page.locator("#reason").selectOption("Commercial property");
  await page.locator("#project").selectOption("Vardhan Square");
  await page
    .locator("#message")
    .fill("Please share information about commercial spaces.");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  expect(await page.locator("#name").evaluate((i) => i.validationMessage)).toBe(
    "Please enter your name.",
  );
  await page.locator("#name").fill("Raj");
  await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
  expect(
    new URL(await page.evaluate(() => window.lastHandoff)).searchParams.get(
      "text",
    ),
  ).toContain("Project: Vardhan Square");
});

test("service enquiry shortcuts, FAQ and privacy remain usable", async ({
  page,
}) => {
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

test("mobile navigation and persistent contact links work on project pages", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile-only controls");
  await page.goto("./projects/swasthi/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.locator("#main-nav")).toBeVisible();
  await page
    .locator("#main-nav")
    .getByRole("link", { name: "Our projects" })
    .click();
  await expect(page).toHaveURL(/\/rsb\/#projects$/);
  await expect(page.locator("#main-nav")).not.toBeVisible();
  await page.goto("./projects/swasthi/");
  await page.locator('.mobile-contact a[href="#enquiry-form"]').click();
  await expect(page).toHaveURL(/#enquiry-form$/);
  await expect(page.locator("#name")).toBeInViewport();
});

test("tagline erases, types the next phrase, pauses and respects reduced motion", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("./");
  await expect(page.locator("#tagline-second")).toHaveText("next chapter.");
  await page.clock.runFor(3600);
  expect(
    (await page.locator("#tagline-second").textContent()).length,
  ).toBeLessThan(13);
  await page.clock.runFor(4000);
  await expect(page.locator("#tagline-first")).toHaveText("A home for your");
  await expect(page.locator("#tagline-second")).toHaveText("new beginning.");
  await expect(page.locator(".hero-signature-name")).toHaveText(
    "Rupesh S Bagad",
  );
  await page.getByRole("button", { name: "Pause hero animation" }).click();
  const paused = await page.locator(".typed-headline").textContent();
  await page.clock.runFor(8000);
  expect(await page.locator(".typed-headline").textContent()).toBe(paused);
  await page.getByRole("button", { name: "Play hero animation" }).click();
  await page.clock.runFor(7800);
  await expect(page.locator("#tagline-second")).toHaveText("next ambition.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.runFor(10000);
  await expect(page.locator("#tagline-second")).toHaveText("next chapter.");
  await expect(page.locator("#hero-motion-toggle")).toBeHidden();
});

test("portrait galleries fit their images and enquiry shortcuts choose a topic", async ({
  page,
}) => {
  await page.goto("./projects/swasthi/#gallery");
  const portrait = page.locator(".gallery-open").last();
  await portrait.scrollIntoViewIfNeeded();
  await portrait.locator("img").evaluate((i) => i.decode());
  const shape = await portrait
    .locator("img")
    .evaluate((img) => ({
      display: img.clientWidth / img.clientHeight,
      natural: img.naturalWidth / img.naturalHeight,
    }));
  expect(Math.abs(shape.display - shape.natural)).toBeLessThan(0.01);
  await page
    .locator(
      '.project-enquiry-options a[data-reason="Plans and specifications"]',
    )
    .click();
  await expect(page.locator("#reason")).toHaveValue("Plans and specifications");
  await expect(page.locator("#name")).toBeInViewport();
});

test("mobile project navigation leaves room for content", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile navigation layout");
  await page.goto("./projects/swasthi/#gallery");
  expect(
    await page
      .locator(".project-subnav")
      .evaluate((el) => getComputedStyle(el).position),
  ).toBe("static");
  expect(
    (await page.locator(".site-header").boundingBox()).height,
  ).toBeLessThanOrEqual(70);
  await expect(page.locator(".gallery-open").first()).toBeInViewport();
});
