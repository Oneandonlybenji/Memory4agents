# Lead Caravan Product Gallery — Strategy

Last updated: 2026-07-10
Scope: the `/products` gallery as an **offer & conversion surface** — what LC sells, how the offers ladder, and how a visitor moves from "browsing everything" to one next step. Deliberately **not** a whole-site plan; that is `.agents/knowledge-base/Scrolls/strategies/leadcaravan-site-completion-strategy-2026-07-01.md` (cross-linked, not re-derived here).
Source report: `.agents/knowledge-base/Scrolls/indexes/leadcaravan-product-gallery-index-2026-07-10.md`
Execution checklist: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-product-gallery-checklist-2026-07-10.md`

## The one thing this page is for

Give a visitor of **any** temperature a single place to self-select their next step — free tool if cold, $1 kit if warm, an engagement if hot — and route them there in one click. The catalog is already well-shaped for that: it's an intentional value ladder (Free → $1 → $1.5k → $4.5k → $12k). The gaps are all in *how cleanly a visitor can act on it*, not in *what's offered*.

## The strategic spine: confirm the primary motion — OWNER DECISION

> Correction (2026-07-10): an earlier draft framed this as a hard "dual-identity conflict."
> On reading ground truth it is softer. The README's "agency-only / no longer links to the
> booking flow" line refers to **bookwithbenji scheduling**, not checkout. The gallery
> already runs **Option A de-facto** — paid cards go to self-serve checkout, "Talk to us"
> is the fallback — and the checkout deep-link + prices are correct and in sync. So this is
> a *confirm the intended motion* decision, needing ≈ no code, not a contradiction to repair.

The gallery serves two motions at once, and that is a legitimate design choice — the question is only which one leads:

- **Commerce catalog:** 4 paid cards deep-link into **live Square self-serve checkout** ($1 → $12k), with the tier preselected from `?tier=` (verified working).
- **Agency lead surface:** the page's terminal CTA is "Talk to us"/"See pricing" → `/contact`.

Pick the primary. This is a positioning call for **Benjamin**, not something to resolve in code. Three coherent directions:

| Option | What the gallery becomes | Best when |
| --- | --- | --- |
| **A. Self-serve first (recommended)** | Products are the hero; every paid card is a clean one-click buy; "Talk to us" is the fallback for Scale/custom only. Lean into the live Square path already built. | The $1 kit + productized sprints are meant to sell without a call. |
| **B. Agency first** | Gallery is a *menu that leads to a conversation*; paid cards route to `/contact` or a qualifying step, not raw checkout; keep only the $1 kit as instant. | Positioning stays strictly agency-only per README. |
| **C. Explicit two-track** | Visibly split "Buy now" (kit + sprints) from "Work with us" (retainers), each with its own CTA language. | Both motions are real and you want to serve both without ambiguity. |

**Recommendation: Option A.** The live payment stack (Square + Auth.Net/NMI, finance mirroring) is already built and is LC's differentiator among the sites; the $1 kit and fixed-price sprints are designed to transact without a call. If A is chosen, the README's "agency-only / Send inquiry" line needs updating so docs and product agree. **Do not build past this decision** — items downstream of it are parked in the checklist behind the same owner gate (mirrors how the header-theming checklist parks the funnel-hue decision).

## Lanes

### Lane 1 — Catalog integrity (mostly already correct)
No live defects here — this lane is verify-and-harden:
- **`?tier=` deep-link: verified working**, no action. `renderTiers()` (leadcarvan-checkout.ts:370-388) preselects from `?tier=`/`?package=`; IDs `starter/growth/scale` match the cards and the Kotlin catalog.
- **Prices: in sync today**, harden against future drift. Card `meta` ($1,500/$4,500/$12,000) equals the catalog (`LeadCaravanPaymentCatalog.kt`). A static Astro build can't import Kotlin, so the fix is a **source-of-truth comment** in `products.astro`, not a dedup.

### Lane 2 — Make the ladder legible (small, high-leverage)
- Order/label so the free→paid ladder reads at a glance; the default "All" view interleaves categories.
- Differentiate the four service cards (they share one meta string) — one outcome phrase each.
- Add a shareable/deep-linkable filter state (URL hash or `?filter=`) so "Products" or "Lead magnets" views can be linked from campaigns.

### Lane 3 — Discoverability (marketing, not just code)
The gallery is only reachable from global nav. Route into it from the funnel: a "See everything" link from home, pricing, and services; consider it as the destination for a "not sure where to start" CTA. Pairs with the quiz lead-magnets, which are literally "which package fits you" — their results should hand off into the relevant gallery card.

### Lane 4 — "Gallery" earns its name + a11y (polish, last)
- Decide whether to add lightweight visuals/iconography per card (the surface is named "gallery" but is text-only), scoped to the existing `lead-site` tokens.
- Complete the WAI-ARIA tabs keyboard model (arrow-key roving tabindex) and confirm one `aria-controls` target is acceptable.

## Sequencing rationale

1. **The owner decision (spine) gates the most work** but blocks the least — Lanes 1–2 are defect/legibility fixes valid under any option, so they run in parallel now.
2. **Lane 1 before Lane 3:** don't drive more traffic into a gallery whose top-value cards leak at checkout.
3. **Lane 4 is optional and last** — it's polish, and the visual direction partly depends on the Option A/B/C outcome.

## Standing constraints

- **Live payments.** The paid cards touch real Square charges. Any checkout-link change must keep the charge path intact; test with the wallet/checkout on a real device, never by live-charging (see memory `square-golive-and-lc-deploy-mechanics`).
- **Site tree is gitignored & concurrent-agent risk.** `sites/leadcarvan` is local/gitignored and a concurrent Codex agent has previously run `git reset --hard`; commit protective work early (memory `game-app-routing-rename-fix`).
- **No invented proof.** Consistent with the site's proof ladder — do not add testimonials/logos/fake metrics to dress up cards.
- **Deploy is instant + human-gated externals.** `bun run --cwd sites/leadcarvan build` republishes (nginx serves bind-mounted `dist/`); domain/analytics externals stay human-gated.

## Definition of done

1. Benjamin has chosen Option A/B/C and the README positioning line agrees with the choice.
2. `?tier=` deep-links either preselect correctly or are removed — verified in a build.
3. Card prices reconcile with the payment catalog (no independent hardcoded drift).
4. The gallery is reachable from at least the home/pricing/services funnel, not only global nav.
5. A fresh `astro build` is green and the live `/products` renders the 14 cards + working filters (verified once origin is reachable).
