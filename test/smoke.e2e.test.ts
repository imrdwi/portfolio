import { expect, test } from "@playwright/test";
import { pageCopy } from "../data/page-copy";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { resumeVersions, unlistedResumeVariants } from "../data/resume";
import { SITE_URL } from "../lib/site";

const staticRoutes = [
  { path: "/", title: profile.siteTitle, description: pageCopy.home.meta },
  { path: "/work", title: "Engineering Work | Rizki Kurniawan", description: pageCopy.work.meta },
  { path: "/experience", title: "Experience | Rizki Kurniawan", description: pageCopy.experience.meta },
  { path: "/stack", title: "Technical Stack | Rizki Kurniawan", description: pageCopy.stack.meta },
  { path: "/resume", title: "Resume | Rizki Kurniawan", description: pageCopy.resume.meta },
  { path: "/contact", title: "Contact | Rizki Kurniawan", description: pageCopy.contact.meta },
];

const routes = [
  ...staticRoutes,
  ...projects.map((project) => ({
    path: `/work/${project.slug}`,
    title: `${project.seoTitle} | Rizki Kurniawan`,
    description: project.seoDescription,
  })),
];

function canonicalUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

test.describe("public portfolio smoke checks", () => {
  test.setTimeout(120_000);

  test("every public route renders its canonical metadata without console errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      // Vercel serves /_vercel/* analytics scripts only on its own hosting; locally they 404.
      // With nosniff the refusal is reported against the page, so match the text too.
      const vercelScript = message.location().url.includes("/_vercel/") || message.text().includes("/_vercel/");
      if (message.type() === "error" && !vercelScript) {
        consoleErrors.push(`${message.text()} (${message.location().url})`);
      }
    });

    for (const route of routes) {
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      // Give client components time to hydrate; React warnings can otherwise
      // arrive after the metadata assertions have already passed.
      await page.waitForTimeout(200);
      await expect(page).toHaveTitle(route.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", route.description);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonicalUrl(route.path));
      await expect(page.locator("main")).toBeVisible();
    }

    expect(consoleErrors).toEqual([]);
  });

  test("a missing page is titled as missing and stays out of search", async ({ request, page }) => {
    const response = await request.get("/no-such-page");
    expect(response.status()).toBe(404);
    await page.goto("/no-such-page");
    await expect(page).toHaveTitle("Page not found | Rizki Kurniawan");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("each unlisted résumé version shares its own preview and stays out of search", async ({ page }) => {
    for (const variant of unlistedResumeVariants) {
      const version = resumeVersions[variant];
      await page.goto(`/resume/${variant}`);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", `Resume, ${version.title} | Rizki Kurniawan`);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", version.meta);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", `${SITE_URL}/resume/${variant}`);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/resume\/og\?v=/);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    }
  });

  test("every indexable page declares its locale for link previews", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      await expect(page.locator('meta[property="og:locale"]'), route.path).toHaveAttribute("content", "en_US");
    }
  });

  test("each case study's Article markup names its author, image and date, and the page shows the same date", async ({ page }) => {
    for (const project of projects) {
      await page.goto(`/work/${project.slug}`, { waitUntil: "domcontentloaded" });
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const graph = blocks.map((text) => JSON.parse(text)).flatMap((block) => block["@graph"] ?? [block]);
      const article = graph.find((node) => node["@type"] === "Article");
      const breadcrumbs = graph.find((node) => node["@type"] === "BreadcrumbList");
      expect(article.author.name, project.slug).toBe("Rizki Kurniawan");
      expect(article.image, project.slug).toMatch(new RegExp(`^${SITE_URL.replaceAll(".", "\\.")}/work/${project.slug}/og\\?v=`));
      expect(breadcrumbs.itemListElement.map((item: { name: string }) => item.name), project.slug).toEqual(["Home", "Work", project.title]);
      await expect(page.locator("header time"), project.slug).toHaveAttribute("datetime", article.dateModified);
    }
  });

  test("every social image returns a 1200 by 630 PNG", async ({ request }) => {
    for (const route of routes) {
      const path = route.path === "/" ? "/og" : `${route.path}/og`;
      const response = await request.get(path);
      expect(response.ok(), path).toBeTruthy();
      expect(response.headers()["content-type"], path).toContain("image/png");
      const png = await response.body();
      expect(png.subarray(0, 8).toString("hex"), path).toBe("89504e470d0a1a0a");
      expect(png.readUInt32BE(16), path).toBe(1200);
      expect(png.readUInt32BE(20), path).toBe(630);
    }
  });

  test("the résumé PDF is an A4 download without Type 3 fonts", async ({ page, request }) => {
    const response = await request.get("/resume.pdf");
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const pdf = (await response.body()).toString("latin1");
    expect(pdf.startsWith("%PDF-")).toBeTruthy();
    // A4 is 595 x 842 pt. Letter (612 x 792) means it was printed without the @page rule.
    for (const [, width, height] of pdf.matchAll(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g)) {
      expect(Math.round(Number(width))).toBe(595);
      expect(Math.round(Number(height))).toBe(842);
    }
    // Chrome prints variable fonts as Type 3, which older ATS parsers misread.
    expect(pdf).not.toContain("/Type3");

    await page.goto("/resume");
    await expect(page.getByRole("link", { name: /Download PDF/ })).toHaveAttribute("download", "Rizki-Kurniawan-Resume.pdf");
  });

  test("the résumé prints as a single column with ATS section headings", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/resume");
    await page.emulateMedia({ media: "print", colorScheme: "light" });
    for (const name of ["Experience", "Skills", "Education"]) {
      const heading = page.getByRole("heading", { name, exact: true });
      await expect(heading).toBeVisible();
      const columns = await heading.evaluate((node) => getComputedStyle(node.parentElement!).gridTemplateColumns);
      expect(columns.trim().split(/\s+/), name).toHaveLength(1);
    }
  });

  test("every public route fits a 320px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });

    for (const route of routes) {
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      await expect(page).toHaveURL(new RegExp(`${route.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`));
      const widths = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(widths.scrollWidth, route.path).toBeLessThanOrEqual(widths.clientWidth);
    }
  });

  test("the email address opens a mail draft from the header, footer and /contact", async ({ page }) => {
    const mailto = "mailto:hello@rizki.me";
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/contact");
    await expect(page.locator("main").getByRole("link", { name: /hello@rizki\.me/ })).toHaveAttribute("href", mailto);
    await expect(page.locator("footer").getByRole("link", { name: "hello@rizki.me", exact: true })).toHaveAttribute("href", mailto);
    await expect(page.locator("header").getByRole("link", { name: "hello@rizki.me", exact: true })).toHaveAttribute("href", mailto);
    await page.setViewportSize({ width: 375, height: 800 });
    await expect(page.locator("header").getByRole("link", { name: "Email", exact: true })).toBeVisible();
    await expect(page.locator("header").getByRole("link", { name: "Email", exact: true })).toHaveAttribute("href", mailto);
  });

  test("engineering diagrams enlarge without overflowing the mobile page", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    for (const [path, labels] of [
      ["/work/funraisin", ["Matched-giving concurrency", "Raffle-sale concurrency"]],
      ["/work/leadplus", ["Direct-to-R2 attachment uploads"]],
    ] as const) {
      await page.goto(path);
      for (const label of labels) {
        const toggle = page.getByRole("button", { name: `Enlarge diagram: ${label}`, exact: true });
        await toggle.focus();
        await page.keyboard.press("Enter");
        const region = page.getByRole("region", { name: label, exact: true });
        await expect(region.locator("svg")).toHaveCSS("width", "1100px");
        const widths = await page.evaluate(() => ({
          client: document.documentElement.clientWidth,
          scroll: document.documentElement.scrollWidth,
        }));
        expect(widths.scroll).toBeLessThanOrEqual(widths.client);
        // focus() alone starts a smooth page scroll (scroll-behavior: smooth), and
        // Chrome drops an arrow key pressed mid-animation. Arrive first, as a reader would.
        await region.scrollIntoViewIfNeeded();
        await expect(region).toBeInViewport();
        await region.focus();
        await page.keyboard.press("ArrowRight");
        await expect.poll(() => region.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
        await page.getByRole("button", { name: `Fit diagram: ${label}`, exact: true }).click();
        await expect(toggle).toHaveAttribute("aria-expanded", "false");
      }
    }
  });

  test("non-featured case studies lead with a summary and open the full story on demand", async ({ page }) => {
    for (const project of projects) {
      await page.goto(`/work/${project.slug}`);
      const disclosure = page.locator("details", { has: page.getByText("Read the full case study") });
      if (project.featured) {
        await expect(disclosure).toHaveCount(0);
        continue;
      }
      await expect(page.getByRole("heading", { name: "Summary", exact: true })).toBeVisible();
      await expect(disclosure).not.toHaveAttribute("open");
      const jump = page.getByRole("navigation", { name: "Engineering stories" }).getByRole("link").first();
      await jump.click();
      await expect(disclosure).toHaveAttribute("open");
      await expect(page.locator((await jump.getAttribute("href"))!)).toBeInViewport();
    }

    // A deep link straight to a collapsed story opens it on arrival.
    const deep = projects.find((project) => !project.featured)!;
    await page.goto(`/work/${deep.slug}`);
    const href = (await page.getByRole("navigation", { name: "Engineering stories" }).getByRole("link").first().getAttribute("href"))!;
    await page.goto(`/work/${deep.slug}${href}`);
    await expect(page.locator(href)).toBeInViewport();
  });

  test("the case-study contents bar returns focus on Escape and closes when focus leaves it", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/work/funraisin");
    const toggle = page.getByRole("button", { name: /On this page/ });
    await toggle.click();
    const list = page.locator("#toc-bar-list");
    await list.getByRole("link").first().focus();
    await page.keyboard.press("Escape");
    await expect(list).toHaveCount(0);
    await expect(toggle).toBeFocused();

    await toggle.click();
    await list.getByRole("link").last().focus();
    await page.keyboard.press("Tab");
    await expect(list).toHaveCount(0);
  });

  test("case studies link their organization to /experience and their stack to /stack", async ({ page }) => {
    for (const project of projects) {
      await page.goto(`/work/${project.slug}`, { waitUntil: "domcontentloaded" });
      const organization = page.locator("header dl").getByRole("link", { name: project.organization, exact: true });
      const href = (await organization.getAttribute("href"))!;
      expect(href, project.slug).toMatch(/^\/experience#/);
      const stackLinks = page.locator('a[href^="/stack#"]');
      expect(await stackLinks.count(), project.slug).toBeGreaterThan(0);
      await page.goto(href);
      await expect(page.locator(href.slice("/experience".length)), project.slug).toHaveCount(1);
    }
    await page.goto("/stack");
    for (const id of await page.locator("article[id]").evaluateAll((nodes) => nodes.map((node) => node.id))) {
      expect(id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  test("case-study jump links target stories and previous/next follow the archive", async ({ page }) => {
    for (const [index, project] of projects.entries()) {
      await page.goto(`/work/${project.slug}`);
      const jumps = page.getByRole("navigation", { name: "Engineering stories" }).getByRole("link");
      expect(await jumps.count()).toBeGreaterThan(0);
      for (const jump of await jumps.all()) {
        const target = page.locator((await jump.getAttribute("href"))!);
        await expect(target).toHaveCount(1);
        await expect(target).toHaveText((await jump.textContent())!);
      }
      const navigation = page.getByRole("navigation", { name: "Other case studies" });
      if (index > 0) {
        await expect(navigation.locator('a[rel="prev"]')).toHaveAttribute("href", `/work/${projects[index - 1].slug}`);
      } else {
        await expect(navigation.locator('a[rel="prev"]')).toHaveCount(0);
      }
      if (index < projects.length - 1) {
        await expect(navigation.locator('a[rel="next"]')).toHaveAttribute("href", `/work/${projects[index + 1].slug}`);
      } else {
        await expect(navigation.locator('a[rel="next"]')).toHaveCount(0);
      }
    }
  });
});
