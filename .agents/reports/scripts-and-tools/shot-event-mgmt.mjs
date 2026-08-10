import { chromium } from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";

const browser = await chromium.launch();
for (const scheme of ["light", "dark"]) {
  const page = await browser.newPage({
    viewport: { width: 1360, height: 900 },
    colorScheme: scheme,
  });
  await page.goto("http://localhost:4505/", { waitUntil: "networkidle" });
  await page.waitForSelector(".list-card", { timeout: 10000 });
  await page.screenshot({ path: `${import.meta.dirname}/event-mgmt-${scheme}.png` });
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const badge = await page.evaluate(() => {
    const b = document.querySelector(".badge[data-tone]");
    return b ? { tone: b.dataset.tone, color: getComputedStyle(b).color } : null;
  });
  console.log(scheme, "body bg:", bg, "| first toned badge:", JSON.stringify(badge));
  await page.close();
}
await browser.close();
console.log("screenshots written");
