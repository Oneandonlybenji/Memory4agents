---
status: active
source-report: .agents/reports/app-game/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md
source-basename: GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md
category: app-game
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026_07_20_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026_07_20 — execution checklist

Source report: `GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md` (`.agents/reports/app-game/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Game Device Type, User Estimate, And Location Report — sections: Executive Summary; Methodology Notes; Global Regional Baseline; Platform Baseline; Device Reports; Location Summary By Device; Key Takeaways; Sources.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-game/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Methodology Notes

- [ ] Assess & close: User estimates are rounded and directional.
- [ ] Assess & close: Device counts overlap. A player can be counted in mobile, PC, console, cloud, and browser categories.
- [ ] Assess & close: "Active user" definitions vary by source: monthly active users, past-six-month players, paying users, installed hardware, and addressable device reach are not equivalent.
- [ ] Assess & close: Mobile, PC, and console player numbers use Newzoo's 2025 platform forecast as the strongest baseline.
- [ ] Assess & close: Tablet, browser, VR, AR, smart TV, and cloud gaming estimates are less precise because public sources often track revenue, shipments, or addressable reach instead of active game users.

### Phase 3 — Device Reports

- [ ] Assess & close: Puzzle, match-3, word, trivia, card, board, casino, idle/clicker, endless runner, arcade.
- [ ] Assess & close: Strategy/base-building, tower defense, farming/life simulation, RPG/gacha, shooters, battle royale, MOBA, sports, racing.
- [ ] Assess & close: AR/location games such as Pokemon Go-style real-world exploration games.
- [ ] Assess & close: About 2.985B mobile players in 2025.
- [ ] Assess & close: Mobile is the dominant player-count platform, reaching about 83% of all players.
- [ ] Assess & close: Largest concentration: Asia-Pacific.
- [ ] Assess & close: Fastest regional growth: Middle East & Africa.
- [ ] Assess & close: Strong mobile-first engagement: Latin America, Southeast Asia, India, MENA, and other smartphone-first markets.

### Phase 4 — Key Takeaways

- [ ] Assess & close: Mobile is the default global gaming device because the hardware is already in users' pockets.
- [ ] Assess & close: PC is the deepest library and long-tail platform, with Asia driving growth.
- [ ] Assess & close: Console is smaller by users but commercially important because of spend, subscriptions, premium releases, and living-room use.
- [ ] Assess & close: Handheld gaming is growing because the boundary between console, mobile, and PC is blurring.
- [ ] Assess & close: Browser and cloud gaming reduce install and hardware friction but are harder to measure cleanly.
- [ ] Assess & close: VR and AR are real but still specialized compared with mobile, PC, and console.

### Phase 5 — Sources

- [ ] Assess & close: Newzoo, "Global games market to hit $189 billion in 2025 as growth shifts to console": https://newzoo.com/articles/global-games-market-189-billion-2025/
- [ ] Assess & close: Newzoo Free Global Games Market Report 2025 PDF: https://investgame.net/wp-content/uploads/2025/09/2025_Newzoo_Free_Global_Games_Market_Report.pdf
- [ ] Assess & close: IGDB genre list: https://www.igdb.com/genres
- [ ] Assess & close: Steam popular tags: https://store.steampowered.com/tag/browse/
- [ ] Assess & close: MDN, "Introduction to game development for the Web": https://developer.mozilla.org/en-US/docs/Games/Introduction
- [ ] Assess & close: Nintendo IR sales data: https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html
- [ ] Assess & close: Samsung Gaming Hub one-year update: https://news.samsung.com/us/playing-is-believing-one-year-later-samsung-gaming-hub-continues-to-wow-gamers-and-expand-access-worldwide
- [ ] Assess & close: Xbox on TVs: https://www.xbox.com/en-US/xbox-on-tvs

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-game/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
