import playwright from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";

const browser = await playwright.chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto("http://127.0.0.1:3003/projects/", { waitUntil: "domcontentloaded", timeout: 120_000 });
await page
  .waitForSelector('[data-loader-slot="stable-fallback"]', { state: "detached", timeout: 120_000 })
  .catch(() => {});
await page.getByText("Dashboard", { exact: false }).first().waitFor({ state: "visible", timeout: 120_000 });
await page.waitForTimeout(1000);

// Expand the "Projects" nav group in the sidebar and grab the first project link href.
const projectsToggle = page.getByText(/^Projects\s*39$/).first();
try {
  await projectsToggle.click({ timeout: 5000 });
} catch {
  // fall back: try text "Projects" only
  await page.getByRole("button", { name: /Projects/i }).first().click({ timeout: 5000 }).catch(() => {});
}
await page.waitForTimeout(500);

const hrefs = await page.evaluate(() =>
  Array.from(document.querySelectorAll('a[href*="/projects/project/"]')).map((a) => a.getAttribute("href")),
);

console.log(JSON.stringify(hrefs.slice(0, 10), null, 2));

await browser.close();
