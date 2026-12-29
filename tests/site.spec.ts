import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/projects/", "/setup/", "/missing-page"];

for (const path of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} is accessible, fits the screen and logs no errors (${colorScheme})`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        // The browser reports the 404 status of the missing page itself.
        if (message.type() === "error" && !message.text().includes("404")) errors.push(message.text());
      });

      await page.emulateMedia({ colorScheme });
      await page.goto(path, { waitUntil: "networkidle" });

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test("home page introduces Luca and links to the projects", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Luca Di Bello");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Luca Di Bello");
  await expect(page.getByRole("region", { name: "Selected projects" }).getByRole("article")).toHaveCount(5);
  await expect(
    page.getByRole("region", { name: "Education" }).getByRole("link", { name: "Secure Differentially Private Stream Processing" }),
  ).toHaveAttribute("href", "https://thesis.bul.sbu.usi.ch/theses/2521-2526DiBello/pdf");
  await page.getByRole("link", { name: "See all projects" }).click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await expect(page.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("aria-current", "page");
});

test("text keeps its spaces around links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toContainText(/with a thesis on private stream processing\. Alongside/);
  await page.getByRole("link", { name: "See my setup" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Setup");
  await expect(page.getByRole("main")).toContainText(/and mouse\. See my layout/);
  await page.goto("/projects/");
  await expect(page.getByRole("main")).toContainText(/else is on GitHub\./);
});

test("project descriptions link each technology once", async ({ page }) => {
  await page.goto("/projects/");
  const project = page.getByRole("article").filter({ hasText: "Teaclave Java Benchmark" });
  await expect(project.getByRole("link", { name: "Apache Teaclave", exact: true })).toHaveAttribute(
    "href",
    "https://teaclave.apache.org",
  );
  await expect(project.getByRole("link")).toHaveText(["Teaclave Java Benchmark", "Apache Teaclave"]);
});

test("sections collapse to their title and reopen", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Contact" });
  const title = section.getByRole("heading", { name: "Contact" });
  const content = section.getByText("This is my email address");
  await expect(content).toBeVisible();

  await title.click();
  await expect(content).toBeHidden();
  await expect(title).toBeVisible();
  expect((await section.boundingBox())!.height).toBeLessThan(80);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);

  await page.getByRole("link", { name: "Email", exact: true }).click();
  await expect(content).toBeVisible();

  await section.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(content).toBeHidden();
});

test("projects show when they were created and updated", async ({ page }) => {
  for (const path of ["/", "/projects/"]) {
    await page.goto(path);
    for (const project of await page.getByRole("article").all()) {
      await expect(project).toContainText(/[A-Z][a-z]{2} \d{4}/);
    }
    await expect(page.getByRole("article").filter({ hasText: "ZeroTrust Your Home" })).toContainText(
      /May 2023 – [A-Z][a-z]{2} \d{4}/,
    );
  }
});

test("thesis details open on click, stay open, and close with Escape", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "About the MSc in Informatics thesis" });
  const details = page.getByText("A framework for analyzing live data streams");
  await expect(details).toBeHidden();
  await button.click();
  await expect(details).toBeVisible();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(500);
  await expect(details).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  const box = (await details.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  await button.click();
  await expect(details).toBeHidden();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(details).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(details).toBeHidden();
});

test("thesis details follow the mouse", async ({ page, isMobile }) => {
  test.skip(isMobile, "touch screens have no hover");
  await page.goto("/");
  const details = page.getByText("A practical method for improving the security");
  await page.getByRole("button", { name: "About the BSc in Computer Science Engineering thesis" }).hover();
  await expect(details).toBeVisible();
  await details.hover();
  await page.waitForTimeout(500);
  await expect(details).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(details).toBeHidden();
});

test("theme follows the system until the visitor chooses one", async ({ page }) => {
  const html = page.locator("html");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(html).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Switch theme" }).click();
  await expect(html).not.toHaveClass(/dark/);
  await page.goto("/projects/");
  await expect(html).not.toHaveClass(/dark/);
});

test("email address is only in the page after decoding it", async ({ page, request }) => {
  expect(await (await request.get("/")).text()).not.toContain("test@example.com");
  await page.goto("/");
  await page.getByRole("button", { name: "Decode address" }).click();
  const link = page.getByRole("link", { name: "test@example.com" });
  await expect(link).toHaveAttribute("href", "mailto:test@example.com");
  await expect(link).toHaveText("test@example.com");
  await expect(link).toBeFocused();
});

test("GitHub topics place projects in an area, unless they are hidden", async ({ page }) => {
  await page.goto("/projects/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Systems" }).click();
  // Not in projects.yaml: the title, description and area all come from GitHub.
  await expect(page.getByRole("heading", { name: "Bytecode Control Flow Graph" })).toBeVisible();
  await page.getByRole("button", { name: "Confidential computing" }).click();
  await expect(page.getByRole("heading", { name: "Teaclave Java Benchmark" })).toBeVisible();
  await expect(page.locator('a[href$="/openenclave-toy"]')).toHaveCount(0);
});

test("projects can be filtered and sorted", async ({ page }) => {
  await page.goto("/projects/", { waitUntil: "networkidle" });
  const titles = page.getByRole("article").getByRole("heading");
  const total = await titles.count();

  await page.getByRole("button", { name: "Most starred" }).click();
  await expect(titles.first()).toHaveText("ZeroTrust Your Home");

  const security = page.getByRole("button", { name: "Security" });
  await security.click();
  await expect(security).toHaveAttribute("aria-pressed", "true");
  await expect(titles.filter({ hasText: "Teaclave Java Benchmark" })).toHaveCount(0);
  await expect(titles.nth(0)).toHaveText("ZeroTrust Your Home");
  await expect(titles.nth(1)).toHaveText("Network Attack Detection");
  expect(await titles.count()).toBeLessThan(total);

  await security.click();
  await expect(security).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(titles).toHaveCount(total);
});

test("metadata points to the real domain", async ({ page, request }) => {
  await page.goto("/projects/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://lucadibello.ch/projects/");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://lucadibello.ch/projects/</loc>");
  expect((await request.get("/missing-page")).status()).toBe(404);
});
