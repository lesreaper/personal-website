import assert from "node:assert/strict";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import http from "node:http";
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const declarationPath = "/writing/declaration-of-terran-liberty";
const fieldNotesPath = "/research/when-writing-code-stops-being-the-bottleneck";
const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:4173";
const localChrome = "/tmp/uat-chrome/chrome-linux64/chrome";
const executablePath =
  process.env.CHROME_PATH ??
  (existsSync(localChrome) ? localChrome : undefined);
mkdirSync("outputs", { recursive: true });
const results = [],
  failures = [],
  pageErrors = [];
let reportResults = [];
const selectedChecks = process.env.BROWSER_CHECK_FILTER
  ? new RegExp(process.env.BROWSER_CHECK_FILTER)
  : null;
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
page.on("pageerror", (error) => pageErrors.push(String(error)));
// Video activation is tested without relying on third-party availability.
await context.route("https://www.youtube-nocookie.com/**", (route) =>
  route.fulfill({
    status: 200,
    contentType: "text/html",
    body: '<html lang="en"><title>Recording embed test</title><body>Recording embed loaded</body></html>',
  }),
);
async function check(name, action) {
  if (selectedChecks && !selectedChecks.test(name)) return;
  try {
    await action();
    results.push({ name, status: "passed" });
    console.log(`PASS ${name}`);
  } catch (error) {
    const message = error.stack ?? String(error);
    results.push({ name, status: "failed", message });
    failures.push({ name, message });
    console.error(`FAIL ${name}: ${error.message}`);
  }
}
async function visit(path) {
  const response = await page.goto(base + path, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200, `${path} should return 200`);
  await page.evaluate(() => document.fonts.ready);
}
async function noOverflow(path) {
  const dimensions = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  assert.ok(
    dimensions.document <= dimensions.viewport + 1 &&
      dimensions.body <= dimensions.viewport + 1,
    `${path} overflows: ${JSON.stringify(dimensions)}`,
  );
}
async function loadImages() {
  const size = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    viewport: innerHeight,
  }));
  for (let y = 0; y < size.height; y += size.viewport) {
    await page.evaluate((position) => scrollTo(0, position), y);
    await page.waitForTimeout(60);
  }
  await page
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode().catch(() => undefined))),
    );
  await page.evaluate(() => scrollTo(0, 0));
}
async function axe(path, suffix) {
  const report = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  const significant = report.violations.filter((item) =>
    ["critical", "serious"].includes(item.impact),
  );
  writeFileSync(`outputs/axe-${suffix}.json`, JSON.stringify(report, null, 2));
  assert.deepEqual(
    significant.map((item) => ({
      id: item.id,
      impact: item.impact,
      description: item.description,
      nodes: item.nodes.map((node) => ({
        target: node.target,
        summary: node.failureSummary,
      })),
    })),
    [],
    `${path} has serious accessibility issues`,
  );
}
function rawRequest(path, { method = "GET", host } = {}) {
  return new Promise((resolve, reject) => {
    const target = new URL(base);
    const request = http.request(
      {
        hostname: target.hostname,
        port: target.port,
        method,
        path,
        headers: host ? { Host: host } : {},
      },
      (response) => {
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () =>
          resolve({
            status: response.statusCode,
            headers: response.headers,
            body: Buffer.concat(chunks),
          }),
        );
      },
    );
    request.on("error", reject);
    request.end();
  });
}
try {
  await check(
    "desktop home renders identity, navigation, real imagery and local fonts",
    async () => {
      await visit("/");
      assert.equal(await page.locator("h1").count(), 1);
      assert.match(await page.locator("main").innerText(), /Richard\s+Everts/i);
      for (const label of [
        "Timeline",
        "World Models",
        "Research",
        "Writing",
        "About",
      ])
        assert.equal(
          await page
            .getByRole("navigation", { name: "Main navigation" })
            .getByRole("link", { name: label, exact: true })
            .count(),
          1,
        );
      await loadImages();
      const images = await page.locator("img").evaluateAll((items) =>
        items.map((item) => ({
          src: item.getAttribute("src"),
          complete: item.complete,
          width: item.naturalWidth,
        })),
      );
      assert.ok(images.length > 0, "Home should include real project images");
      assert.deepEqual(
        images.filter((item) => !item.complete || item.width === 0),
        [],
      );
      const fonts = await page.evaluate(() =>
        [...document.fonts].map((font) => ({
          family: font.family,
          status: font.status,
        })),
      );
      assert.ok(
        fonts.some(
          (font) => /Playfair/.test(font.family) && font.status === "loaded",
        ),
      );
      assert.ok(
        fonts.some(
          (font) => /SourceSans/.test(font.family) && font.status === "loaded",
        ),
      );
      await noOverflow("/");
      await page.screenshot({
        path: "outputs/home-desktop.png",
        fullPage: true,
        animations: "disabled",
      });
    },
  );
  await check("World Models navigation and research sources", async () => {
    const viewport = page.viewportSize();
    try {
      for (const width of [1440, 601, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await visit("/");
        await noOverflow("/");
        for (const region of ["main", "footer"])
          assert.ok(
            await page.locator(region + ' a[href="/world-models"]').isVisible(),
          );
        const menu = page.getByRole("button", { name: "Menu" });
        if (width === 390) await menu.click();
        const link = page.locator('#main-navigation a[href="/world-models"]');
        await link.press("Enter");
        await page.waitForURL(base + "/world-models");
        assert.equal(await link.getAttribute("aria-current"), "page");
        if (width === 390)
          assert.equal(await menu.getAttribute("aria-expanded"), "false");
        await noOverflow("/world-models");
        assert.equal(
          await page.locator('meta[property="og:url"]').getAttribute("content"),
          "https://richeverts.com/world-models",
        );
        assert.ok(
          await page
            .locator('main a[href="https://www.siml.life/world-models"]')
            .isVisible(),
        );
        assert.equal(
          await page.locator("h1").textContent(),
          "From World Models to Functional Intelligence",
        );
        assert.equal(
          await page
            .locator(
              '#scientific-convergence a[href^="https://arxiv.org/abs/"]',
            )
            .count(),
          5,
        );
        await page
          .locator('main nav a[href="#holographic-functional-intelligence"]')
          .click();
        assert.ok(page.url().endsWith("#holographic-functional-intelligence"));
      }
    } finally {
      await page.setViewportSize(viewport);
    }
  });
  await check("keyboard skip link reaches the main content", async () => {
    await visit("/");
    await page.keyboard.press("Tab");
    assert.equal(
      await page.evaluate(() => document.activeElement?.textContent),
      "Skip to content",
    );
    await page.keyboard.press("Enter");
    assert.ok(page.url().endsWith("#main"));
  });
  await check(
    "the homepage leads through the original declaration and its seven addressable articles",
    async () => {
      await visit("/");
      const headline = await page.locator("h1").innerText();
      assert.match(
        headline,
        /Engineering intelligence\.\s*Exploring life\.\s*Questioning the future\./,
      );
      await page.locator('main a[href="#declaration"]').click();
      assert.equal(new URL(page.url()).hash, "#declaration");
      const feature = page.locator("#declaration");
      assert.match(
        await feature.innerText(),
        /publicly released the Declaration of Terran Liberty at TerranLiberty.org/,
      );
      assert.doesNotMatch(await feature.innerText(), /Jung|synchronicity/i);
      const sections = page.locator(".long-arc > section");
      const order = await sections
        .locator("h2")
        .evaluateAll((headings) => headings.map((heading) => heading.id));
      assert.deepEqual(order.slice(0, 4), [
        "declaration-heading",
        "lab",
        "community-heading",
        "care-heading",
      ]);
      const community = page.getByRole("region", { name: "Lancaster AI" });
      assert.equal(
        await community
          .getByRole("link", { name: "Meet Lancaster AI" })
          .getAttribute("href"),
        "/work/lancaster-ai",
      );
      const photo = community.locator("figure");
      await photo.locator("img").evaluate((image) => {
        image.scrollIntoView();
        return image.decode();
      });
      assert.match(
        await photo.locator("figcaption").innerText(),
        /Pubforge, January 18, 2024/,
      );
      assert.match(
        await photo
          .getByRole("link", { name: /Connor Hollinger/ })
          .getAttribute("href"),
        /^https:\/\/lancasteronline\.com\//,
      );
      await feature
        .getByRole("link", { name: /original declaration/i })
        .click();
      await page.waitForURL(base + declarationPath);
      assert.equal(await page.locator('ol > li[id^="article-"]').count(), 7);
      for (let index = 1; index <= 7; index++) {
        await page
          .getByRole("link", { name: "Article " + index, exact: true })
          .click();
        assert.equal(new URL(page.url()).hash, "#article-" + index);
      }
      const social = page.locator('meta[property="og:image"]');
      assert.ok(
        (await social.getAttribute("content")).endsWith(
          "/declaration-social.png",
        ),
      );
    },
  );
  await check(
    "archive search, empty state, reset and topic filters",
    async () => {
      await visit("/research");
      const initial = await page.locator(".archive-grid .entry-card").count();
      assert.ok(initial > 3);
      const search = page.getByRole("searchbox");
      await search.fill("Stardate");
      assert.equal(await page.locator(".archive-grid .entry-card").count(), 1);
      await search.fill("zzzz-no-research-matches");
      assert.equal(await page.locator(".archive-grid .entry-card").count(), 0);
      await page.getByRole("button", { name: "Reset search" }).click();
      assert.equal(await search.inputValue(), "");
      assert.equal(
        await page.locator(".archive-grid .entry-card").count(),
        initial,
      );
      const buttons = page
        .getByRole("group", { name: "Filter by topic" })
        .getByRole("button");
      let topicIndex = 1;
      // Find a selective topic rather than assuming the editorial corpus never changes.
      for (let index = 1; index < (await buttons.count()); index++) {
        await buttons.nth(index).click();
        if (
          (await page.locator(".archive-grid .entry-card").count()) < initial
        ) {
          topicIndex = index;
          break;
        }
      }
      assert.equal(
        await buttons.nth(topicIndex).getAttribute("aria-pressed"),
        "true",
      );
      const filtered = await page.locator(".archive-grid .entry-card").count();
      assert.ok(filtered > 0 && filtered < initial);
      await buttons.getByText("All", { exact: true }).click();
      assert.equal(
        await page.locator(".archive-grid .entry-card").count(),
        initial,
      );
      await page.screenshot({
        path: "outputs/research-desktop.png",
        fullPage: true,
        animations: "disabled",
      });
    },
  );
  await check(
    "homepage, Research search, and Writing lead to the same field notes",
    async () => {
      await visit("/");
      await page
        .getByRole("link", { name: "Read the engineering field notes" })
        .click();
      await page.waitForURL(base + fieldNotesPath);
      const title = await page.locator("main h1").innerText();
      assert.match(title, /^When Writing Code Stops Being the Bottleneck:/);
      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      assert.equal(canonical, "https://richeverts.com" + fieldNotesPath);

      await visit("/research");
      await page.getByRole("searchbox").fill("writing code stops");
      await page
        .getByRole("button", { name: "Agent orchestration", exact: true })
        .click();
      assert.equal(await page.locator(".entry-card").count(), 1);
      await page.getByRole("link", { name: title, exact: true }).click();
      await page.waitForURL(base + fieldNotesPath);

      await visit("/writing");
      await page.locator(`main a[href="${fieldNotesPath}"]`).click();
      await page.waitForURL(base + fieldNotesPath);
    },
  );
  await check("recording loads only after a visitor requests it", async () => {
    const response = await context.request.get(base + "/sitemap.xml");
    const xml = await response.text();
    const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => new URL(match[1]).pathname,
    );
    const path = routes.find((route) => /speaking\/.*human/.test(route));
    assert.ok(path, "Expected known verified human-level AI talk");
    await visit(path);
    assert.equal(await page.locator("iframe").count(), 0);
    await page.getByRole("button", { name: /Watch the recording/ }).click();
    const frame = page.locator("iframe");
    assert.equal(await frame.count(), 1);
    assert.match(
      await frame.getAttribute("src"),
      /youtube-nocookie\.com\/embed\/SNIZbClZcF0/,
    );
    assert.ok(await frame.getAttribute("title"));
  });
  await check(
    "the SIML recording, full paper, and release are one action away",
    async () => {
      const pages = [
        ["/research", "k8kTcYPU7zQ"],
        ["/research/siml-demo", "BoZ53PlaL74"],
        ["/research/artificial-intelligence-is-for-amateurs", "BoZ53PlaL74"],
        ["/research/deep-siml-launch", "BoZ53PlaL74"],
      ];
      const originalViewport = page.viewportSize();
      try {
        for (const width of [1440, 390]) {
          await page.setViewportSize({ width, height: 900 });
          for (const [route, videoId] of pages) {
            const watch = `https://www.youtube.com/watch?v=${videoId}`;
            const embed = `iframe[src^="https://www.youtube-nocookie.com/embed/${videoId}"]`;
            await visit(route);
            assert.equal(await page.locator(embed).count(), 0, route);
            const feature = page.locator("main .entry-resources").first();
            assert.ok(
              await feature.locator(`a[href="${watch}"]`).isVisible(),
              route,
            );
            assert.ok(
              await feature
                .locator('a[href$="/SIML_Core_Paper.pdf"]')
                .isVisible(),
              route,
            );
            assert.ok(
              await feature
                .locator('a[href*="SIML-Life/siml-release/releases/"]')
                .isVisible(),
              route,
            );
            const play = feature.getByRole("button").first();
            await play.focus();
            await play.press("Enter");
            await page.locator(embed).waitFor();
            assert.equal(await page.locator(embed).count(), 1, route);
            await noOverflow(route);
          }
        }
      } finally {
        await page.setViewportSize(originalViewport);
      }
      const noJs = await browser.newContext({ javaScriptEnabled: false });
      try {
        const reader = await noJs.newPage();
        for (const [route, videoId] of pages) {
          const watch = `https://www.youtube.com/watch?v=${videoId}`;
          await reader.goto(base + route);
          assert.ok(
            await reader
              .locator("main .entry-resources")
              .first()
              .locator(`a[href="${watch}"]`)
              .isVisible(),
            route,
          );
        }
      } finally {
        await noJs.close();
      }
    },
  );
  await check(
    "builder projects connect to Psychic Unicorn and original sources",
    async () => {
      for (const path of ["/", "/about"]) {
        await visit(path);
        const projectLink = page
          .locator('main a[href="/work/psychic-unicorn"]')
          .first();
        await projectLink.click();
        await page.waitForURL(base + "/work/psychic-unicorn");
        assert.equal(
          await page
            .getByRole("link", { name: "Visit project website" })
            .getAttribute("href"),
          "https://psychicunicorn.com",
        );
      }
      const llms = await context.request.get(base + "/llms.txt");
      assert.equal(llms.status(), 200);
      const text = await llms.text();
      assert.match(text, /Richard Everts is The Operator/);
      assert.ok(
        text.includes(
          "https://github.com/SIML-Life/siml-codex/blob/main/README.md",
        ),
      );
      assert.ok(text.includes("Authored by: The Operator"));
      const profileResponse = await context.request.get(base + "/profile.json");
      assert.equal(profileResponse.status(), 200);
      const profile = await profileResponse.json();
      assert.ok(
        profile.authorship.some(
          (credit) =>
            credit.person === "Richard Everts" &&
            credit.name === "The Operator" &&
            credit.repository === "https://github.com/SIML-Life/siml-codex",
        ),
      );
      assert.ok(
        profile.works.some(
          (work) =>
            work.url === "https://richeverts.com/work/psychic-unicorn" &&
            work.externalUrl === "https://psychicunicorn.com",
        ),
      );
    },
  );
  await check(
    "the homepage connects both caregiving projects to their public records",
    async () => {
      for (const [slug, title] of [
        ["the-tommy-foundation", "The Tommy Foundation"],
        ["bestie-bot", "Bestie Bot"],
      ]) {
        await visit("/");
        const section = page.getByRole("region", {
          name: /autism advocacy and dementia care/i,
        });
        const path = `/work/${slug}`;
        await section.locator(`a[href="${path}"]`).click();
        await page.waitForURL(base + path);
        assert.equal(await page.locator("main h1").innerText(), title);
      }
    },
  );
  await check("resume page and every download are withdrawn", async () => {
    for (const path of [
      "/resume",
      "/resume/",
      "/resume.html",
      "/resume.md",
      "/Richard-Everts-Resume.pdf",
    ]) {
      const response = await context.request.get(base + path);
      assert.equal(response.status(), 410, path);
      assert.match(response.headers()["cache-control"], /no-store/);
    }
    await visit("/about");
    assert.equal(await page.locator('a[href*="resume" i]').count(), 0);
    for (const path of [
      "/llms.txt",
      "/sitemap.xml",
      "/profile.json",
      "/index.md",
      "/about.md",
    ]) {
      const response = await context.request.get(base + path);
      assert.equal(response.status(), 200);
      assert.ok(
        !/\/resume(?:[/.]|$)|Richard-Everts-Resume\.pdf/i.test(
          await response.text(),
        ),
        path,
      );
    }
  });
  await check(
    "desktop representative pages pass serious accessibility checks",
    async () => {
      for (const [path, name] of [
        ["/", "home-desktop"],
        ["/about", "about-desktop"],
        ["/research", "research-desktop"],
        ["/world-models", "world-models-desktop"],
        [fieldNotesPath, "field-notes-desktop"],
        ["/speaking", "speaking-desktop"],
        ["/work/the-united-states-of-autism", "film-desktop"],
        ["/writing/on-terran-liberty", "book-desktop"],
        ["/writing", "writing-desktop"],
        [declarationPath, "declaration-desktop"],
        ["/timeline", "timeline-desktop"],
        ["/archive", "archive-desktop"],
        ["/now", "now-desktop"],
        ["/film", "film-page-desktop"],
        ["/contact", "contact-desktop"],
      ]) {
        await visit(path);
        await axe(path, name);
      }
    },
  );
  await check("mobile menu opens, closes, and navigates", async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await visit("/");
    const menu = page.getByRole("button", { name: "Menu" });
    assert.ok(await menu.isVisible());
    await menu.click();
    assert.equal(
      await page
        .getByRole("button", { name: "Close" })
        .getAttribute("aria-expanded"),
      "true",
    );
    await page.getByRole("button", { name: "Close" }).click();
    assert.equal(
      await page
        .getByRole("button", { name: "Menu" })
        .getAttribute("aria-expanded"),
      "false",
    );
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Research", exact: true })
      .click();
    await page.waitForURL(base + "/research");
    assert.equal(
      await page
        .getByRole("button", { name: "Menu" })
        .getAttribute("aria-expanded"),
      "false",
    );
  });
  await check(
    "all sitemap routes render a single h1 without mobile horizontal overflow",
    async () => {
      const response = await context.request.get(base + "/sitemap.xml");
      const routes = [
        ...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
      ].map((match) => new URL(match[1]).pathname);
      assert.ok(
        routes.length >= 30,
        `Expected complete archive, got ${routes.length}`,
      );
      const problems = [];
      await page.setViewportSize({ width: 320, height: 780 });
      for (const path of routes) {
        try {
          await visit(path);
          assert.equal(
            await page.locator("h1").count(),
            1,
            `Expected one h1: ${path}`,
          );
          await noOverflow(path);
        } catch (error) {
          problems.push(`${path}: ${error.message}`);
        }
      }
      await page.setViewportSize({ width: 390, height: 844 });
      assert.deepEqual(problems, []);
      results.push({
        name: "sitemap route count",
        status: "passed",
        count: routes.length,
      });
    },
  );
  await check(
    "mobile biography, declaration, and collections remain accessible",
    async () => {
      for (const [path, name] of [
        ["/", "home-mobile"],
        ["/about", "about-mobile"],
        ["/research", "research-mobile"],
        ["/world-models", "world-models-mobile"],
        [fieldNotesPath, "field-notes-mobile"],
        [declarationPath, "declaration-mobile"],
        ["/timeline", "timeline-mobile"],
        ["/film", "film-mobile"],
        ["/archive", "archive-mobile"],
        ["/now", "now-mobile"],
        ["/contact", "contact-mobile"],
      ]) {
        await visit(path);
        await axe(path, name);
        await loadImages();
        await page.screenshot({
          path: `outputs/${name}.png`,
          fullPage: true,
          animations: "disabled",
        });
      }
    },
  );
  await check(
    "approved artwork retains its identity with reduced motion",
    async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await visit("/");
      assert.ok(await page.locator(".arc-sculpture").isVisible());
      assert.ok(
        await page
          .locator(".arc-sculpture")
          .evaluate((image) => image.complete && image.naturalWidth > 0),
      );
      assert.equal(await page.locator("canvas").count(), 0);
    },
  );
  await check(
    "core biography and archive links are readable without JavaScript",
    async () => {
      const noJs = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 1440, height: 1000 },
      });
      const staticPage = await noJs.newPage();
      await staticPage.goto(base);
      assert.match(
        await staticPage.locator("main").innerText(),
        /Richard\s+Everts/i,
      );
      await staticPage.goto(base + "/research");
      assert.ok((await staticPage.locator(".entry-card h3 a").count()) > 3);
      await staticPage.goto(base + "/world-models");
      assert.equal(
        await staticPage.locator("#research-chronology h3").count(),
        6,
      );
      assert.ok(
        await staticPage
          .locator('#research-chronology a[href*="US11388238B2"]')
          .isVisible(),
      );
      await staticPage.goto(base + declarationPath + "#article-7");
      assert.equal(
        await staticPage.locator(".document-transcription ol > li").count(),
        7,
      );
      assert.match(
        await staticPage.locator(".document-transcription").innerText(),
        /December 21st, 2012/,
      );
      await staticPage.goto(base + "/archive");
      assert.match(await staticPage.locator("main").innerText(), /Myth Audit/i);
      await noJs.close();
    },
  );
  await check(
    "HTTP status, private-file boundaries, methods and canonical redirects",
    async () => {
      const head = await rawRequest("/", { method: "HEAD" });
      assert.equal(head.status, 200);
      assert.equal(head.body.length, 0);
      for (const path of [
        "/does-not-exist",
        "/docs/Resume_April_2026.pdf",
        "/.env",
        "/.git/HEAD",
        "/%2e%2e%2fdocs%2fResume_April_2026.pdf",
      ])
        assert.equal((await rawRequest(path)).status, 404, path);
      const post = await rawRequest("/", { method: "POST" });
      assert.equal(post.status, 405);
      assert.equal(post.headers.allow, "GET, HEAD");
      const www = await rawRequest("/research?topic=SIML", {
        host: "www.richeverts.com",
      });
      assert.equal(www.status, 308);
      assert.equal(
        www.headers.location,
        "https://richeverts.com/research?topic=SIML",
      );
      const legacy = await rawRequest(
        "/february-and-march-lancaster-ai-meetup-fun/?from=old",
      );
      assert.equal(legacy.status, 308);
      assert.equal(legacy.headers.location, "/speaking?from=old");
      const talks = await rawRequest("/talks?from=book");
      assert.equal(talks.status, 308);
      assert.equal(talks.headers.location, "/speaking?from=book");
    },
  );
  await check("no browser JavaScript errors during visitor flows", async () =>
    assert.deepEqual(pageErrors, []),
  );
} finally {
  await browser.close();
  const previous =
    selectedChecks && existsSync("outputs/browser-check.json")
      ? JSON.parse(readFileSync("outputs/browser-check.json", "utf8")).results
      : [];
  const merged = [
    ...previous.filter(
      (item) => !results.some((current) => current.name === item.name),
    ),
    ...results,
  ];
  reportResults = merged;
  const remainingFailures = merged.filter((item) => item.status === "failed");
  writeFileSync(
    "outputs/browser-check.json",
    JSON.stringify(
      {
        base,
        results: merged,
        failures: remainingFailures,
        pageErrors,
        lastRunFilter: selectedChecks?.source ?? null,
      },
      null,
      2,
    ),
  );
}
const reportFailures = reportResults.filter((item) => item.status === "failed");
if (reportFailures.length) {
  console.error(
    `${reportFailures.length} browser checks failed. See outputs/browser-check.json.`,
  );
  process.exitCode = 1;
} else
  console.log(
    `All ${reportResults.length} browser checks passed (${results.length} checked this run).`,
  );
