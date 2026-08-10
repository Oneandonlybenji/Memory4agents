import playwright from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";

const OUT_DIR =
  "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27";

const browser = await playwright.chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();

await page.goto("http://127.0.0.1:3003/projects/project/personal-clickup-organize", {
  waitUntil: "domcontentloaded",
  timeout: 120_000,
});
await page.waitForSelector('[data-loader-slot="stable-fallback"]', { state: "detached", timeout: 120_000 }).catch(() => {});
await page.getByText("Table", { exact: false }).first().waitFor({ state: "visible", timeout: 120_000 });
await page.waitForSelector(".projects-board-shell", { state: "visible", timeout: 60_000 });
await page.waitForTimeout(1500);

const info = await page.evaluate(() => {
  let best = null;
  let bestScrollable = 0;
  document.querySelectorAll("body *").forEach((el) => {
    const style = window.getComputedStyle(el);
    const canScrollY = style.overflowY === "auto" || style.overflowY === "scroll";
    if (!canScrollY) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable > bestScrollable) {
      bestScrollable = scrollable;
      best = el;
    }
  });
  if (!best) return null;
  best.setAttribute("data-scroll-probe", "1");
  return { scrollable: bestScrollable, scrollHeight: best.scrollHeight, clientHeight: best.clientHeight };
});
console.log("scroll container info:", JSON.stringify(info));

if (info && info.scrollable > 40) {
  const locator = page.locator('[data-scroll-probe="1"]');
  const positions = [0, Math.round(info.scrollable * 0.4), Math.round(info.scrollable * 0.7), info.scrollable];
  for (const [i, top] of positions.entries()) {
    await locator.evaluate((el, t) => {
      el.scrollTop = t;
    }, top);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT_DIR}/board-mobile-scroll${i}.png` });
  }
}

// Also scroll the board's own horizontal shell to check the last column isn't cut off.
const boardOverflow = await page.evaluate(() => {
  const shell = document.querySelector(".projects-board-shell");
  if (!shell) return null;
  return { scrollWidth: shell.scrollWidth, clientWidth: shell.clientWidth };
});
console.log("board shell horizontal:", JSON.stringify(boardOverflow));

await browser.close();
