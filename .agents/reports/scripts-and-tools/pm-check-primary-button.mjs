import playwright from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";

const browser = await playwright.chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await page.goto("http://127.0.0.1:3003/projects/tasks", { waitUntil: "domcontentloaded", timeout: 120_000 });
await page.waitForSelector('[data-loader-slot="stable-fallback"]', { state: "detached", timeout: 120_000 }).catch(() => {});
await page.getByText("active project tasks", { exact: false }).first().waitFor({ state: "visible", timeout: 120_000 });
await page.waitForTimeout(1500);

const info = await page.evaluate(() => {
  const btn = Array.from(document.querySelectorAll("button, a")).find((el) => /Add task/i.test(el.textContent || ""));
  if (!btn) return { found: false };
  const style = window.getComputedStyle(btn);
  const rootStyle = window.getComputedStyle(document.documentElement);
  return {
    found: true,
    tag: btn.tagName,
    className: btn.className,
    backgroundColor: style.backgroundColor,
    color: style.color,
    rootPrimaryVar: rootStyle.getPropertyValue("--primary"),
    computedPrimaryVar: getComputedStyle(btn).getPropertyValue("--primary"),
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
