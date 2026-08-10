import playwright from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";

const OUT_DIR =
  "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27";

const browser = await playwright.chromium.launch();
// Note: this is NOT viewport-faithful evidence (390x844 is the real
// viewport); it's purely to see board content that a min-height/flex shell
// otherwise hides below an inner boundary at normal height, since the board
// route has no detectable overflow-y-auto inner scroller.
const context = await browser.newContext({ viewport: { width: 390, height: 2200 } });
const page = await context.newPage();

await page.goto("http://127.0.0.1:3003/projects/project/personal-clickup-organize", {
  waitUntil: "domcontentloaded",
  timeout: 120_000,
});
await page.waitForSelector('[data-loader-slot="stable-fallback"]', { state: "detached", timeout: 120_000 }).catch(() => {});
await page.getByText("Table", { exact: false }).first().waitFor({ state: "visible", timeout: 120_000 });
await page.waitForSelector(".projects-board-shell", { state: "visible", timeout: 60_000 });
await page.waitForTimeout(1500);

await page.screenshot({ path: `${OUT_DIR}/board-mobile-tall.png`, fullPage: false });

await browser.close();
