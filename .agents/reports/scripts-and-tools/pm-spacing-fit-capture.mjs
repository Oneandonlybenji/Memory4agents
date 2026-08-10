// One-off evidence capture script for
// .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_SPACING_FIT_CHECKLIST.md
// Captures hydrated browser screenshots of the Projects app at the required
// viewports/routes. Not a permanent test; safe to delete after the checklist
// rows are resolved.
import playwright from "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/node_modules/.bun/playwright@1.59.1/node_modules/playwright/index.mjs";
import { mkdirSync } from "node:fs";

const BASE = "http://127.0.0.1:3003";
const OUT_DIR =
  "/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/44ea73db01058139d03114c2c973956f0331ab0d0328ce6bcc907b73c518c322/4d12bc5a02a9773fbb934971de7b343333bfb38581865b03e0074d49b36ed8f9/.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27";

mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

// Note: "Dashboard" also appears (hidden, in the collapsed mobile drawer) as
// a sidebar nav label at narrow widths, so we anchor on page-body content
// text instead of a word that also exists in the nav.
const ROUTES = [
  {
    name: "dashboard",
    path: "/projects/",
    waitText: "Projects command center",
    waitSelector: null,
  },
  {
    name: "tasks",
    path: "/projects/tasks",
    waitText: "active project tasks",
    waitSelector: null,
  },
  {
    // NOTE: waitText was "Board" in an earlier revision of this script, which
    // Playwright's case-insensitive substring getByText() also matched
    // against the *hidden* mobile-drawer sidebar nav label "Dashboard"
    // ("das-h-board" contains "board"), causing a false-negative timeout at
    // 390px. "Table" is a tab label that is not a substring of any sidebar
    // nav item.
    name: "board",
    path: "/projects/project/personal-clickup-organize",
    waitText: "Table",
    waitSelector: ".projects-board-shell",
  },
];

async function waitForHydration(page, waitText, waitSelector) {
  // 1. Wait for the shared shell's stable-loading-fallback gate to clear.
  //    This node only exists because a client component (StableLoadingFallback,
  //    "use client" + useStableLoadingGate) mounted; its detachment is itself
  //    evidence client JS ran, not just that HTML arrived.
  await page
    .waitForSelector('[data-loader-slot="stable-fallback"]', { state: "detached", timeout: 120_000 })
    .catch(() => {});
  // 2. Wait for real, non-skeleton body content to actually be visible.
  await page.getByText(waitText, { exact: false }).first().waitFor({ state: "visible", timeout: 120_000 });
  // 3. Route-specific hydrated content selector must actually appear — do not
  //    swallow this; a missing board shell is a real failure, not something to
  //    screenshot over silently.
  if (waitSelector) {
    await page.waitForSelector(waitSelector, { state: "visible", timeout: 60_000 });
  }
  // 4. Give client hydration/layout a short settle window (fonts, images, react-router paint).
  await page.waitForTimeout(1500);
}

async function proveInteractive(page, route) {
  // Prove this is post-hydration by triggering a REAL client-state change and
  // confirming the DOM actually changed as a result — not just that a DOM
  // node exists (SSR/static HTML would also have that).
  if (route.name === "board") {
    // Click the "List" view tab; confirm the board shell disappears and list
    // content mounts. Only a hydrated React tree can do this.
    const listTab = page.getByRole("button", { name: /^List$/i }).first();
    const boardShellVisibleBefore = await page.locator(".projects-board-shell").isVisible().catch(() => false);
    let switched = false;
    try {
      await listTab.click({ timeout: 5000 });
      await page.waitForSelector(".projects-board-shell", { state: "hidden", timeout: 5000 });
      switched = true;
    } catch {
      switched = false;
    }
    return { probe: "board->list tab switch", boardShellVisibleBefore, switchedToListView: switched };
  }

  // Tasks: click the "Filter" toggle button; TasksWorkspacePage flips
  // showFilters (React state) which changes the filter panel's className
  // from "hidden lg:flex" to "grid".
  if (route.name === "tasks") {
    const clickedAndChanged = await page.evaluate(() => {
      const filterBtn = Array.from(document.querySelectorAll("button")).find((b) =>
        /filter/i.test(b.textContent || ""),
      );
      if (!filterBtn) return { found: false };
      const beforeClass = filterBtn.className;
      filterBtn.click();
      const afterClass = filterBtn.className;
      return { found: true, changed: beforeClass !== afterClass };
    });
    return { probe: "filter button click class-change", clickedAndChanged };
  }

  // Dashboard: click a widget's "Hide" button (aria-label starts with
  // "Hide "); DashboardWidgetCard removal from the DOM only happens via
  // React state (visibleWidgetIds), so a post-click DOM diff is direct proof
  // of a hydrated, running React tree.
  const widgetCountBefore = await page.locator('button[aria-label^="Hide "]').count();
  let clickedAndRemoved = false;
  if (widgetCountBefore > 0) {
    await page.locator('button[aria-label^="Hide "]').first().click({ timeout: 5000 }).catch(() => {});
    const widgetCountAfter = await page.locator('button[aria-label^="Hide "]').count();
    clickedAndRemoved = widgetCountAfter < widgetCountBefore;
  }
  return { probe: "dashboard widget Hide button click", widgetCountBefore, clickedAndRemoved };
}

async function measureOverflow(page) {
  return page.evaluate(() => {
    const docWidth = document.documentElement.scrollWidth;
    const viewportWidth = window.innerWidth;
    const overflowingElements = [];
    document.querySelectorAll("body *").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.right > viewportWidth + 1) {
        overflowingElements.push({
          tag: el.tagName,
          className: typeof el.className === "string" ? el.className.slice(0, 120) : "",
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        });
      }
    });
    return {
      documentScrollWidth: docWidth,
      viewportWidth,
      horizontalOverflow: docWidth > viewportWidth + 1,
      overflowingElementSample: overflowingElements.slice(0, 5),
    };
  });
}

async function findScrollContainerSelector(page) {
  // This app-shell scrolls an inner "h-full overflow-y-auto" panel, not
  // document.body/html — so a plain fullPage screenshot (which uses
  // document scrollHeight) only ever captures one viewport's worth. Find the
  // actual scrollable content container so we can scroll+capture it instead.
  return page.evaluate(() => {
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
    // Tag it so Playwright can select it back reliably.
    best.setAttribute("data-scroll-probe", "1");
    return { scrollable: bestScrollable, scrollHeight: best.scrollHeight, clientHeight: best.clientHeight };
  });
}

async function captureScrollPositions(page, baseName) {
  const info = await findScrollContainerSelector(page);
  if (!info || info.scrollable < 40) {
    return { scrollContainerFound: false, info, files: [] };
  }

  const locator = page.locator('[data-scroll-probe="1"]');
  const positions = [0, Math.round(info.scrollable / 2), info.scrollable];
  const files = [];
  for (const [index, top] of positions.entries()) {
    await locator.evaluate((el, scrollTop) => {
      el.scrollTop = scrollTop;
    }, top);
    await page.waitForTimeout(300);
    const file = `${OUT_DIR}/${baseName}-scroll${index}.png`;
    await page.screenshot({ path: file });
    files.push({ file, scrollTop: top });
  }
  // Reset scroll + remove the marker attribute so it doesn't leak into later probes.
  await locator.evaluate((el) => {
    el.scrollTop = 0;
    el.removeAttribute("data-scroll-probe");
  });
  return { scrollContainerFound: true, info, files };
}

const results = [];

const browser = await playwright.chromium.launch();
try {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
    });
    const page = await context.newPage();
    for (const route of ROUTES) {
      const url = `${BASE}${route.path}`;
      const navStart = Date.now();
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120_000 });
        await waitForHydration(page, route.waitText, route.waitSelector);
        const hydrationMs = Date.now() - navStart;
        const overflow = await measureOverflow(page);

        // Screenshots FIRST, before any interactivity probe mutates state
        // (e.g. clicking a widget's Hide button would change what row 29's
        // density review sees).
        // Viewport-fit capture (what a user at this size actually sees) —
        // primary evidence for rows 38/59.
        const viewportFile = `${OUT_DIR}/${route.name}-${viewport.name}-viewport.png`;
        await page.screenshot({ path: viewportFile, fullPage: false });

        // Full-page capture attempt (document-level). In this app-shell the
        // real scroller is usually an inner div, so this often equals the
        // viewport capture — see scrollCapture below for the real below-the-
        // fold evidence.
        const fullFile = `${OUT_DIR}/${route.name}-${viewport.name}-full.png`;
        await page.screenshot({ path: fullFile, fullPage: true });

        // Scroll the actual internal scroll container (not document.body)
        // through top/mid/bottom and capture each — needed for row 29
        // (dashboard nested-card density runs well past one viewport) and
        // row 59 (below-the-fold clipping/overlap).
        const scrollCapture = await captureScrollPositions(page, `${route.name}-${viewport.name}`);

        // Hydration/interactivity probe AFTER screenshots — may mutate state.
        const interactive = await proveInteractive(page, route);

        results.push({
          route: route.path,
          viewport: `${viewport.width}x${viewport.height}`,
          viewportFile,
          fullFile,
          scrollCapture,
          hydrationMs,
          overflow,
          interactive,
        });
        console.log(
          `captured: ${route.path} @ ${viewport.width}x${viewport.height} -> ${viewportFile} | ${fullFile} | scroll=${JSON.stringify(scrollCapture)} ` +
            `(hydrationMs=${hydrationMs}, overflow=${JSON.stringify(overflow)}, interactive=${JSON.stringify(interactive)})`,
        );
      } catch (error) {
        console.error(
          `FAILED: ${route.path} @ ${viewport.width}x${viewport.height} -> ${error instanceof Error ? error.message : String(error)}`,
        );
        results.push({
          route: route.path,
          viewport: `${viewport.width}x${viewport.height}`,
          viewportFile: null,
          fullFile: null,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify(results, null, 2));
