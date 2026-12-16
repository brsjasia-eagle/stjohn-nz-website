import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";

const routes = [
  "/", "/our-life", "/vocations", "/in-new-zealand", "/our-story", "/contact",
  "/our-story/our-founder", "/safeguarding", "/in-new-zealand/meet-the-brothers",
  "/in-new-zealand/pray-with-us", "/vocations/come-and-see", "/donate", "/privacy",
];

test("every approved route renders one main heading and remains unindexed", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    await expect(page.locator("main h1")).toHaveCount(1);
    expect(await response?.headerValue("x-robots-tag")).toContain("noindex");
  }
});

test("primary navigation order and excluded patterns are correct", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name.includes("mobile")) await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav.getByRole("link")).toHaveText(["Our Life", "Vocations", "In New Zealand", "Our Story", "Contact"]);
  await expect(page.getByText(/events calendar|join now|apply now/i)).toHaveCount(0);
});

test("official Christchurch logos render in the correct light and dark contexts", async ({ page }) => {
  await page.goto("/");

  const homeLink = page.getByRole("link", { name: "Community of St. John New Zealand — home" }).first();
  await expect(homeLink).toBeVisible();

  const headerLogo = page.locator('.site-header img[data-logo="grey-horizontal"]');
  const footerLogo = page.locator('.site-footer img[data-logo="white-horizontal"]');

  await expect(headerLogo).toBeVisible();
  await expect(footerLogo).toBeVisible();

  for (const logo of [headerLogo, footerLogo]) {
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(
      () => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0),
    ).toBe(true);
  }
  await expect(page.locator(".hero-photograph img")).toHaveAttribute("alt", "Brothers speaking together outside a doorway.");
  await page.goto("/our-life");
  await expect(page.locator('.hero-field img[data-logo="white-vertical"]')).toBeVisible();
});

test("official metadata images and app icons are wired", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\.png$/);
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", "Community of St. John New Zealand");
  expect(await page.locator('link[rel="icon"]').count()).toBeGreaterThan(0);
  expect(await page.locator('link[rel="apple-touch-icon"]').count()).toBeGreaterThan(0);
});

test("priority routes have no serious accessibility violations", async ({ page }) => {
  for (const route of ["/", "/our-life", "/vocations", "/vocations/come-and-see", "/in-new-zealand/meet-the-brothers", "/our-story", "/contact", "/safeguarding"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.filter((item) => ["serious", "critical"].includes(item.impact ?? "")), route).toEqual([]);
  }
});

test("vocation form validates in test mode without claiming delivery", async ({ page }) => {
  await page.goto("/vocations#start-a-conversation");
  await page.getByLabel("Name").fill("Test Visitor");
  await page.getByLabel("Email").fill("visitor@example.nz");
  await page.getByLabel("Location").fill("Wellington");
  await page.getByLabel("Short message").fill("I would like to begin an honest conversation.");
  await page.waitForTimeout(1_600);
  await page.getByRole("button", { name: "Test this form" }).click();
  await expect(page.getByText("The form passed validation in test mode. No email was sent.")).toBeVisible();
});

test("general form validates in test mode without claiming delivery", async ({ page }) => {
  await page.goto("/contact#general-enquiry");
  await page.getByLabel("Name").fill("Test Visitor");
  await page.getByLabel("Email").fill("visitor@example.nz");
  await page.getByLabel("Subject").fill("General enquiry");
  await page.getByLabel("Short message").fill("I would like to ask a general question.");
  await page.waitForTimeout(1_600);
  await page.getByRole("button", { name: "Test this form" }).click();
  await expect(page.getByText("The form passed validation in test mode. No email was sent.")).toBeVisible();
});

test("safeguarding critical actions remain direct and usable", async ({ page }) => {
  await page.goto("/safeguarding");
  await expect(page.locator('a[href="tel:111"]').first()).toBeVisible();
  await expect(page.locator('a[href="tel:105"]').first()).toBeVisible();
  await expect(page.locator('a[href="tel:0800114622"]').first()).toBeVisible();
  await expect(page.locator('a[href="mailto:prof.standards@nzcbc.org.nz"]').first()).toBeVisible();
  await expect(page.locator('a[href="mailto:sos.abus@stjean.com"]')).toBeVisible();
  await expect(page.getByText(/national Catholic reporting route/)).toBeVisible();
  await expect(page.getByText("For this website, NOPS is the primary Catholic reporting pathway in New Zealand.")).toHaveCount(0);
  await expect(page.getByText(/appropriate diocesan complaints process/)).toBeVisible();
  await expect(page.getByText(/No approved current diocesan safeguarding or complaints destination/)).toBeVisible();
  await expect(page.getByText("Vianney Makalio")).toHaveCount(0);
});

test("mobile pages do not overflow horizontally", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"));
  for (const route of routes) {
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, route).toBeLessThanOrEqual(1);
  }
});

test("keyboard operation reaches navigation and toggles an accordion", async ({ page }, testInfo) => {
  await page.goto("/vocations");
  if (testInfo.project.name.includes("mobile")) {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Enter");
  }
  const firstCta = page.getByRole("link", { name: "Start a conversation", exact: true }).first();
  await firstCta.focus();
  await expect(firstCta).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "How discernment works" })).toBeFocused();

  const question = page.getByText("How do I know if God is calling me to religious life?");
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText(/You do not need to know immediately/)).toBeVisible();

  const name = page.getByLabel("Name");
  await name.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Email")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Location")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Short message")).toBeFocused();
});

test("confirmed Fr John identity and profile remain correctly scoped", async ({ page }) => {
  await page.goto("/vocations");
  await expect(page.getByText("Fr John de Pontac, Vocation Director", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "fr.john@holyfamily.nz" })).toHaveAttribute("href", "mailto:fr.john@holyfamily.nz");
  await expect(page.getByText("appropriate spiritual accompaniment outside the Community", { exact: false }).first()).toBeVisible();

  await page.goto("/in-new-zealand/meet-the-brothers");
  await expect(page.getByRole("heading", { name: "Fr John", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Prior · Assistant Parish Priest" })).toBeVisible();
  await expect(page.getByText(/I often say that I always wanted to be a priest/)).toBeVisible();
  await expect(page.getByText(/At the age of 20, I joined the Community of Saint John/)).toBeVisible();
  await expect(page.getByText(/What I love most about religious life is silent prayer/)).toBeVisible();
  await expect(page.getByText("Favourite Scripture", { exact: true })).toBeVisible();
  await expect(page.getByText("“If you knew the gift of God...”", { exact: true })).toBeVisible();
  await expect(page.getByText("John 4:10", { exact: true })).toBeVisible();
  await expect(page.getByText(/I come from the Bordeaux region of France/)).toHaveCount(0);
  await expect(page.locator(".brother-profile-grid [role='img']")).toHaveAttribute("aria-label", /Documentary photography has not yet been approved/);
  await expect(page.locator(".brother-profile-grid img")).toHaveCount(0);

  for (const route of ["/", "/vocations", "/contact", "/in-new-zealand"]) {
    await page.goto(route);
    await expect(page.getByText(/I come from the Bordeaux region of France/)).toHaveCount(0);
  }

  await page.goto("/our-story");
  await expect(page.getByText(/rich spiritual heritage that has helped many people grow in their faith/)).toBeVisible();
  await expect(page.getByText("We acknowledge the suffering of victims and the lasting impact of that harm.", { exact: true })).toBeVisible();
  await expect(page.getByText(/Victims came forward with courage and perseverance/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "2025" })).toBeVisible();
  await expect(page.getByText(/launched a renewal of the Community’s Constitutions/)).toBeVisible();
  await expect(page.getByText(/direct, prominent route here rather than being hidden/)).toHaveCount(0);
});

test("protected copy, form boundaries and content exclusions remain intact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("We are a Catholic religious community of brothers. Some are ordained as priests; others are not. Together we live a life of prayer, fraternity, study and mission in New Zealand.", { exact: true })).toBeVisible();

  await page.goto("/vocations");
  await expect(page.getByText("A non-ordained brother is fully a Brother of Saint John. He is not an unfinished priest.")).toBeVisible();
  await expect(page.getByText(/Our ordinary pastoral intention is to foster New Zealand vocations that take root and serve in New Zealand/)).toBeVisible();
  await expect(page.getByText(/Religious obedience, the Community’s needs and a possible call to mission elsewhere/)).toBeVisible();
  await expect(page.locator(".form-field label")).toHaveText(["Name", "Email", "Location", "Short message"]);
  await expect(page.locator('input[name="age"]')).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "From information to encounter" })).toHaveCount(0);
  const contactJourney = page.getByRole("heading", { name: "Begin with an informal conversation" }).locator("xpath=ancestor::section");
  await expect(contactJourney.locator("ol.timeline > li")).toHaveCount(5);
  await expect(page.getByText(/In this Preview, the form validates entries but sends no email/)).toBeVisible();

  await page.goto("/contact");
  await expect(page.locator(".form-field label")).toHaveText(["Name", "Email", "Subject", "Short message"]);

  await page.goto("/vocations/come-and-see");
  await expect(page.getByText("A Come and See is an opportunity to spend time with the brothers and experience something of the ordinary rhythm of our life.")).toBeVisible();
  await expect(page.getByText("It is not an application weekend, and it does not presume that you will continue towards the Community.")).toBeVisible();
  await expect(page.getByText(/approximately once each year/)).toBeVisible();
  await expect(page.getByText("Dates have not yet been fixed.")).toBeVisible();

  const prohibited = [
    "021 222 9544", "18–35", "18-35", "religious priest", "Jesus is the boss",
    "outside the normal set of mind", "wrong place", "spaces remaining", "November Come and See",
    "Angelicum", "Philippines", "future Oceania house", "NOPS is the primary Catholic reporting pathway",
    "I come from the Bordeaux region of France",
  ];
  for (const route of routes) {
    await page.goto(route);
    const html = await page.content();
    for (const value of prohibited) expect(html, `${route}: ${value}`).not.toContain(value);
  }
});

test("editorial headings and controls reflow cleanly across the required viewport matrix", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("desktop"));
  const widths = [1440, 1280, 1024, 768, 430, 390, 320];
  const screenshotDirectory = "test-results/reconciliation-screenshots";
  mkdirSync(screenshotDirectory, { recursive: true });

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const layout = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const visible = (element: Element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
        };
        const selectors = "main h1, main h2, main h3, .button-link, button[type='submit'], .breadcrumbs";
        const clipped = Array.from(document.querySelectorAll(selectors))
          .filter(visible)
          .flatMap((element) => {
            const rect = element.getBoundingClientRect();
            const htmlElement = element as HTMLElement;
            const outsideViewport = rect.left < -1 || rect.right > viewportWidth + 1;
            const internallyClipped = htmlElement.scrollWidth > htmlElement.clientWidth + 1;
            return outsideViewport || internallyClipped
              ? [{ text: element.textContent?.trim().slice(0, 90), left: rect.left, right: rect.right, viewportWidth }]
              : [];
          });
        return {
          horizontalOverflow: document.documentElement.scrollWidth - viewportWidth,
          clipped,
        };
      });
      expect(layout.horizontalOverflow, `${route} at ${width}px`).toBeLessThanOrEqual(1);
      expect(layout.clipped, `${route} at ${width}px`).toEqual([]);

      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({ path: `${screenshotDirectory}/${slug}-${width}.png`, fullPage: false });
    }
  }
});

test("capture review screenshots", async ({ page }, testInfo) => {
  mkdirSync("artifacts/screenshots", { recursive: true });
  await page.goto("/");
  await page.locator(".community-photo img").evaluateAll(async (images) => {
    await Promise.all(images.map(async (element) => {
      const image = element as HTMLImageElement;
      image.loading = "eager";
      await image.decode();
    }));
  });
  await page.screenshot({ path: `artifacts/screenshots/home-${testInfo.project.name}.png`, fullPage: true });
  await page.goto("/safeguarding");
  await page.screenshot({ path: `artifacts/screenshots/safeguarding-${testInfo.project.name}.png`, fullPage: true });
  await page.goto("/vocations");
  await page.screenshot({ path: `artifacts/screenshots/vocations-${testInfo.project.name}.png`, fullPage: true });
  await page.goto("/in-new-zealand/meet-the-brothers");
  await page.screenshot({ path: `artifacts/screenshots/meet-the-brothers-${testInfo.project.name}.png`, fullPage: true });
});
