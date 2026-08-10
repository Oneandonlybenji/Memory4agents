// Targeted single-combo capture: board route @ mobile viewport (390x844) —
// the one combo that failed in the main run due to a waitText substring
// collision ("Board" matched hidden "Dashboard" sidebar label). Fixed here to
// "Table" (a tab label, not a nav-label substring).
import playwright from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";

const OUT_DIR =
  "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27";

const browser = await playwright.chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();

const navStart = Date.now();
await page.goto("http://127.0.0.1:3003/projects/project/personal-clickup-organize", {
  waitUntil: "domcontentloaded",
  timeout: 120_000,
});
await page.waitForSelector('[data-loader-slot="stable-fallback"]', { state: "detached", timeout: 120_000 }).catch(() => {});
await page.getByText("Table", { exact: false }).first().waitFor({ state: "visible", timeout: 120_000 });
await page.waitForSelector(".projects-board-shell", { state: "visible", timeout: 60_000 });
await page.waitForTimeout(1500);
const hydrationMs = Date.now() - navStart;

const overflow = await page.evaluate(() => ({
  documentScrollWidth: document.documentElement.scrollWidth,
  viewportWidth: window.innerWidth,
  horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
}));

await page.screenshot({ path: `${OUT_DIR}/board-mobile-viewport.png`, fullPage: false });
await page.screenshot({ path: `${OUT_DIR}/board-mobile-full.png`, fullPage: true });

// Interactivity/hydration proof: switch to List view.
const boardVisibleBefore = await page.locator(".projects-board-shell").isVisible();
let switched = false;
try {
  await page.getByRole("button", { name: /^List$/i }).first().click({ timeout: 5000 });
  await page.waitForSelector(".projects-board-shell", { state: "hidden", timeout: 5000 });
  switched = true;
} catch {
  switched = false;
}

console.log(
  JSON.stringify(
    { hydrationMs, overflow, boardVisibleBefore, switchedToListView: switched },
    null,
    2,
  ),
);

await browser.close();
