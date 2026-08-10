<!-- burn-phase: 3 (Mid book) — set 2026-07-23 by checklist:phases --apply -->
# Game Spawn And Launch Checklist

Last audited: 2026-06-11

Current checkout refresh 2026-06-11: `apps/game/src/app/package.json` now exists with Next build/start scripts and `services/game/game-service` is listed as an MVP backend module, but root build planning is currently broken for this unit. `bun run build -- --dry-run` fails with `Scope all resolved to unknown workspace filter(s): game, sandbox` because the dev/start stack includes `game` and `sandbox` while the build inventory does not resolve those filters; `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.mjs` still hard-excludes `apps/game` from build inventory. Decide whether `game` is part of root `all` now; if yes, prove `game#build` and remove/adjust the hard exclusion, and if no, remove `game` from aggregate filters until ready. Track the separate `sandbox` build-scope mismatch in the Sandbox/root-script checklists.

## Purpose

Use this checklist when building a script or workflow that can spawn a game from a few prompts and carry it toward a real public launch. A generated game is not launchable just because it has a playable loop. Launch readiness also requires platform accounts, store metadata, age ratings, privacy disclosures, accessibility, QA, monetization compliance, online safety, support, and post-launch operations.

Recommended script names:

```bash
bun services/App-Shell/platform-ops/scripts/scaffold/spawn-game.mjs
bun services/sandbox/game-spawner/spawn-game.mjs
```

Use the App Shell path when the game is a WA-AAS workspace/web app. Use the sandbox path when the game generator is platform-agnostic and can output web, desktop, or mobile projects.

## Research Baseline

Official sources checked:

- [Steamworks release process](https://partner.steamgames.com/doc/store/releasing?language=english): store presence and game build checklists must be completed, reviewed, and approved before release; Steam store pages should be submitted at least 7 days before going live, and approved coming-soon pages must be live for at least 2 weeks before release.
- [Steamworks review process](https://partner.steamgames.com/doc/store/review_process?language=english): Valve reviews both store presence and product builds, typically 3-5 business days, with 7 business days recommended for schedule buffer.
- [Steam graphical asset rules](https://partner.steamgames.com/doc/store/assets/rules?l=english): capsule/store artwork has strict text and localization rules.
- [Steam Direct fee](https://partner.steamgames.com/doc/gettingstarted/appfee?l=english): Steamworks onboarding includes digital paperwork and app credit/payment requirements.
- [Epic Games Store requirements](https://dev.epicgames.com/docs/epic-games-store/requirements-guidelines/distribution-requirements/requirements-overview): Epic confirms distribution requirements during product review.
- [Epic before-you-begin requirements](https://dev.epicgames.com/docs/epic-games-store/get-started/get-started-steps/before-you-begin): multiplayer PC titles need crossplay across PC storefronts, achievement parity is required when achievements exist on other PC storefronts, IAP must be disclosed, and ratings are required in some regions.
- [Epic cross-platform multiplayer guidelines](https://dev.epicgames.com/docs/epic-games-store/requirements-guidelines/distribution-requirements/multiplayer-reqs): crossplay-enabled builds should be provided at least 4 weeks before public launch for testing.
- [IARC how it works](https://globalratings.com/how-iarc-works/): developers complete the IARC questionnaire once, then storefronts map ratings for their regions using the certificate ID.
- [ESRB ratings process](https://www.esrb.org/ratings/ratings-process/): digital games use the IARC questionnaire process to assign rating category, descriptors, and interactive elements.
- [Google Play release guide](https://play.google.com/console/about/guides/releasewithconfidence/?linkId=11874699): new apps use Android App Bundle; large assets use Play Asset Delivery or Feature Delivery; supported Android versions and screens must be specified.
- [Google Play content rating requirements](https://support.google.com/googleplay/android-developer/answer/9859655?hl=en-GB): rating questionnaires are required for new games, updates that affect rating answers, target audience declarations, privacy policy, ads declaration, and app access instructions.
- [Google Play Families policy](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en): child-targeted or mixed-audience games have strict ads, monetization, SDK, and deceptive-design constraints.
- [Apple App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/): apps are responsible for third-party SDK behavior, privacy, age-appropriate ads, clear ad dismissal, anti-scam behavior, and UGC safety features.
- [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions): game subject matter, visual content, animated characters, child-oriented activities, music/audio, language, advertising, and audience evidence can all affect whether a game is child-directed.
- [FTC Epic/Fortnite dark-pattern order](https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making): purchase flows must avoid dark patterns and unauthorized charges.
- [European Commission child data safeguards](https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/legal-grounds-processing-data/are-there-any-specific-safeguards-data-about-children_en): child data processing based on consent may require parent/guardian consent and age verification depending on EU member state.
- [Digital Services Act overview](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act): online platforms have proportional obligations around illegal content reporting, appeals, transparency, and protection of minors.
- [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/gaming/accessibility/guidelines): accessibility criteria include player impact and supporting resources/tools.
- [Xbox developer programs](https://www.xbox.com/en-us/games/publish) and [ID@Xbox registration](https://learn.microsoft.com/en-us/gaming/gdk/docs/gdk-dev/pc-dev/tutorials/pc-e2e-guide/e2e-register-id-at-xbox?view=gdk-2604): publishing in the Xbox ecosystem requires ID@Xbox registration and concept approval.
- [Nintendo Developer Portal](https://developer.nintendo.com/): individuals and companies can register, and completed games can self-publish on Nintendo eShop.
- [PlayStation Partners](https://partners.playstation.net/): PlayStation publishing starts through the partner portal and supports self-publishing on PlayStation Store.

## Spawn Prompt Contract

The spawner should collect these answers, normalize them, then print a dry-run plan before writing files.

| Prompt | Required output | Validation |
| --- | --- | --- |
| Game title | Product name, package name, store title | no collision, no trademark conflict noted |
| Internal game ID | folder name, package id, save key, analytics prefix | kebab-case or platform-safe identifier |
| Target platforms | web, Windows, macOS, Linux, iOS, Android, Steam, Epic, Xbox, PlayStation, Nintendo | at least one platform |
| Engine/runtime | Three.js, Phaser, Godot, Unity, Unreal, custom canvas, native | template must exist |
| Genre and camera | platformer, puzzle, shooter, sim, RPG, strategy, card, board, idle, etc. | drives template and QA matrix |
| Core loop | 30-second verb loop and win/fail state | required before asset generation |
| Session length | seconds/minutes expected per run | drives save/checkpoint/analytics |
| Input model | keyboard, mouse, controller, touch, motion, accessibility remap | must match platform |
| Player count | single-player, local multiplayer, online multiplayer, MMO | online mode adds safety/backend gates |
| Content rating target | expected rating and sensitive content flags | must map to IARC/ESRB/store questionnaires |
| Audience | adults, teens, all ages, children, mixed audience | children/mixed adds COPPA/Families/GDPR gates |
| Monetization | free, paid, demo, DLC, IAP, subscription, ads, battle pass, loot boxes | must trigger platform policy checks |
| UGC/chat/social | none, curated UGC, freeform UGC, voice/text chat | adds moderation/report/block gates |
| Save model | local, cloud, server, offline capable | drives persistence and privacy |
| Art direction | 2D/3D style, palette, asset classes | generates asset manifest and licensing TODOs |
| Audio scope | music, SFX, voice, spatial audio | requires rights and settings controls |
| Accessibility target | baseline, enhanced, certification-focused | drives settings and test coverage |
| Store plan | Steam/Epic/mobile/console/web direct | drives metadata and review lead times |
| Launch date | desired release, demo, playtest, early access | must respect review buffers |

## Generated Project Files

For a web-first game, generate at minimum:

```text
games/<game-id>/
  package.json
  README.md
  src/
    main.ts
    game/
      Game.ts
      scenes/
      systems/
      entities/
      input/
      save/
      audio/
      ui/
      accessibility/
    assets/
      asset-manifest.json
      licenses.md
    telemetry/
      events.ts
    platform/
      steam.todo.md
      epic.todo.md
      mobile.todo.md
      console.todo.md
  public/
    index.html
    icons/
    store/
      screenshots.todo.md
      trailer.todo.md
      capsules.todo.md
  tests/
    smoke.test.ts
    input.test.ts
    save.test.ts
    accessibility.test.ts
  docs/
    design-brief.md
    launch-plan.md
    rating-questionnaire-notes.md
    privacy-data-map.md
    moderation-policy.md
    support-runbook.md
    post-launch-plan.md
  game-spawn.report.json
```

For App Shell games, also generate or patch:

- `apps/<game-app>/src/app` if the game is a shell app
- `libraries/platform/app-shell/src/manifest/subapps.json`
- App Shell registry YAML, permissions, feature flags, and navigation
- app style bundle with semantic and asset variables
- route and quality gates from the app-spawn requirements

## P0 Launch Blockers

- [ ] The game has a playable core loop with a start state, gameplay state, pause state, fail state, win/completion state, and restart path.
- [ ] The generated project includes deterministic build, test, lint, type-check, and preview commands.
- [ ] All prompted platforms have a build target or are explicitly marked out of scope.
- [ ] Platform account prerequisites are known: Steamworks, Epic Developer Portal, Apple Developer, Google Play Console, Xbox/ID@Xbox, Nintendo Developer Portal, PlayStation Partners, or web hosting.
- [ ] Store/review lead times are in the launch calendar, including Steam store/build review and Epic crossplay testing lead time where applicable.
- [ ] The game has an age-rating plan before marketing copy, screenshots, trailers, ads, or store pages are finalized.
- [ ] The game has a privacy/data map that matches analytics, crash reporting, ads, purchases, accounts, cloud saves, multiplayer, chat, and SDK behavior.
- [ ] The game has a monetization policy review for ads, IAP, subscriptions, DLC, loot boxes/random rewards, battle passes, refunds, regional pricing, and consumer disclosures.
- [ ] The game has a rights ledger for code, engine, middleware, fonts, music, SFX, textures, models, icons, screenshots, AI-generated assets, trademarks, and third-party licenses.
- [ ] The game has accessibility settings and QA coverage for the selected input devices and platforms.
- [ ] Online games have moderation, reporting, blocking, abuse response, uptime monitoring, and account/session security.
- [ ] Child-targeted or mixed-audience games have COPPA, Google Play Families, Apple kids/privacy, EU child-consent, ad SDK, and age-gating decisions documented.
- [ ] The launch owner can roll back builds, hotfix, communicate issues, and answer support tickets after release.

## Game Design And Product Checklist

- [ ] One-page design brief exists with genre, audience, platform, promise, content rating target, and launch target.
- [ ] Core loop is documented in one paragraph and one flow diagram.
- [ ] Minimum viable content list is defined: levels, modes, enemies, cards, puzzles, items, narrative beats, or procedural rules.
- [ ] Win/loss/progression rules are deterministic and testable.
- [ ] Difficulty curve is documented for first-time, average, and expert players.
- [ ] Tutorial/onboarding does not block replay and can be skipped or replayed.
- [ ] Save/checkpoint rules are defined before content production.
- [ ] The game can be paused or safely suspended where platform expectations require it.
- [ ] Failure and restart paths are fast enough for the intended genre.
- [ ] Build includes a credits screen and licenses/attributions where required.

## Technical Spawn Checklist

- [ ] Engine/runtime template exists and is selected from prompts.
- [ ] Build target names map to platform outputs.
- [ ] Package scripts include `dev`, `build`, `test`, `check-types`, `lint`, and `preview` or platform equivalent.
- [ ] Asset pipeline supports import, compression, resolution variants, and license metadata.
- [ ] Input layer supports prompted devices and remapping where required.
- [ ] Audio layer supports master/music/SFX/voice volume controls and mute.
- [ ] Save system supports versioning, migration, corruption handling, and reset.
- [ ] Scene/state manager handles boot, preload, menu, gameplay, pause, settings, credits, and error states.
- [ ] Crash/error reporting is integrated only after privacy disclosures are updated.
- [ ] Analytics events are declared centrally and can be disabled or consent-gated where required.
- [ ] Build exposes version, build id, git commit, and environment in a debug-safe way.
- [ ] Generated TODOs clearly split engine work, content work, platform work, and legal review work.

## Store And Platform Checklist

- [ ] Steamworks onboarding paperwork and app credit/fee path are completed before Steam launch work is scheduled.
- [ ] Steam store presence checklist is completed before the build checklist is submitted.
- [ ] Steam store page review is submitted at least 7 business days before planned page publish.
- [ ] Steam coming-soon page is live for at least 2 weeks before final release.
- [ ] Steam build default branch contains a mostly final build matching store-page claims.
- [ ] Steam capsules, library hero, library logo, screenshots, trailers, and text follow graphical asset rules.
- [ ] Epic Developer Portal product is created with Dev, Stage, and Live sandbox expectations documented.
- [ ] Epic multiplayer builds support PC crossplay across all PC storefronts where the game ships.
- [ ] Epic crossplay-enabled build is ready at least 4 weeks before public launch when online multiplayer applies.
- [ ] Epic achievements are implemented if achievements exist on other PC storefronts.
- [ ] Epic product page discloses in-app purchases if present.
- [ ] Google Play game uses Android App Bundle for new Android apps.
- [ ] Google Play large assets use Play Asset Delivery or Feature Delivery where required.
- [ ] Google Play app content page includes content rating, target audience, ads declaration, privacy policy, and access instructions.
- [ ] Google Play pre-launch/open testing is run before production release.
- [ ] Apple App Store metadata, privacy answers, age rating, screenshots, review notes, and test credentials are prepared.
- [ ] Apple App Store ads, subscriptions, IAP, SDKs, privacy, and UGC features comply with review guidelines.
- [ ] Xbox path includes ID@Xbox registration, concept approval, licensing/GDK agreements, and certification planning.
- [ ] Nintendo path includes developer portal registration, platform build access, eShop metadata, and lotcheck/certification planning.
- [ ] PlayStation path includes partner portal onboarding, platform build access, Store metadata, and certification planning.
- [ ] Web direct launch includes domain, hosting, CDN/cache policy, privacy policy, terms, support contact, analytics consent, and takedown/abuse contact.

## Rating, Legal, And Policy Checklist

- [ ] IARC questionnaire notes are prepared from the actual content, not desired marketing positioning.
- [ ] ESRB/IARC content descriptors and interactive elements are reflected in the store page and marketing.
- [ ] Mature, violent, sexual, gambling-like, drug/alcohol, user-generated, online interaction, and purchase features are explicitly listed.
- [ ] Regional restrictions are documented for territories that require ratings or content blocking.
- [ ] Privacy policy covers every data path: account, analytics, crash logs, ads, purchases, cloud saves, multiplayer, chat, support, newsletters, and third-party SDKs.
- [ ] Data safety/App Privacy answers match actual SDK behavior.
- [ ] Child-directed and mixed-audience determinations are documented with reasoning.
- [ ] COPPA parental notice/consent, data minimization, and deletion flow are implemented when applicable.
- [ ] EU child-consent and age-verification requirements are reviewed for target countries when children are in scope.
- [ ] Ads/IAP flows do not use dark patterns, disguised buttons, confusing currency, hidden fees, or unauthorized charging paths.
- [ ] Loot boxes/random rewards are disclosed and regionally reviewed.
- [ ] EULA/Terms, privacy policy, refund/support policy, community rules, and moderation policy are published before launch.
- [ ] Third-party licenses and open-source notices are bundled where required.

## Accessibility Checklist

- [ ] Text is legible at target resolutions and supports scaling where practical.
- [ ] Controls are remappable for keyboard/controller where the platform supports it.
- [ ] Keyboard-only navigation covers menus and game-critical actions where keyboard is a supported input.
- [ ] Color is not the only cue for gameplay-critical information.
- [ ] Subtitles/captions exist for spoken content and important non-speech audio cues where needed.
- [ ] Motion, screen shake, flashing, camera sway, and post-processing have reduction toggles.
- [ ] Difficulty/access assists are separated from competitive integrity concerns.
- [ ] UI has focus states, contrast checks, and readable pause/settings screens.
- [ ] Accessibility features are documented on store pages and support docs.

## Multiplayer, UGC, And Online Safety Checklist

- [ ] Online feature list is explicit: matchmaking, lobbies, invites, chat, voice, UGC, leaderboards, clans, trading, cloud saves, or live events.
- [ ] Authentication and account linking are tested across every storefront/platform.
- [ ] Crossplay requirements are met where a store requires them.
- [ ] Matchmaking/server browser includes cross-store compatibility tests.
- [ ] Server capacity and autoscaling are load-tested for launch concurrency.
- [ ] Anti-cheat, exploit detection, rate limits, and abuse monitoring are implemented where needed.
- [ ] Player report, block, mute, and appeal flows exist for chat/UGC/social features.
- [ ] Moderation queues, SLA, escalation, and ban policy are documented.
- [ ] UGC upload filters and takedown process exist before UGC is public.
- [ ] Online status, incident response, and maintenance windows are published.

## QA And Certification Checklist

- [ ] Smoke tests cover boot, menu, first action, gameplay loop, pause, settings, save/load, fail/win, and quit.
- [ ] Platform QA matrix covers OS/device/browser/console, CPU/GPU tiers, screen sizes, controllers, keyboard/mouse, touch, and offline/online states.
- [ ] Performance budgets are defined: load time, frame rate, memory, bundle size, battery/mobile thermal behavior.
- [ ] Save migration and corrupted-save recovery are tested.
- [ ] Audio, fullscreen/windowed mode, resolution changes, controller hotplug, and focus loss are tested.
- [ ] Store build matches store screenshots, trailers, feature claims, language claims, and rating disclosures.
- [ ] Localization QA covers all languages listed on store pages and any text included in artwork.
- [ ] Achievements/trophies are unlockable and sync correctly.
- [ ] Cloud saves, leaderboards, multiplayer, and online services fail gracefully when unavailable.
- [ ] Crash-free/session telemetry and error logs are reviewed from beta/open testing.
- [ ] Release candidate is signed/notarized/certified where the platform requires it.

## Store Assets And Marketing Checklist

- [ ] Store title, short description, long description, tags/categories, supported languages, features, and system requirements are drafted.
- [ ] Screenshots show real gameplay and match current build.
- [ ] Trailer includes real gameplay and rating/legal slates where required.
- [ ] Capsule/key art/logo assets are source-controlled or archived with export sizes.
- [ ] Press kit includes logo, screenshots, trailer, fact sheet, studio contact, rating info, and embargo/release date.
- [ ] Demo/playtest/early-access positioning is honest about current content and missing features.
- [ ] Wishlist/community plan exists before store page publish.
- [ ] Launch calendar includes store review, rating review, trailer delivery, announcement beats, embargo, release, and first patch.
- [ ] Support contact, Discord/community rules, website, and status page are ready before launch.

## Post-Launch Operations Checklist

- [ ] Patch pipeline can ship hotfixes without rebuilding unrelated targets.
- [ ] Rollback or previous-build branch is available where platform supports it.
- [ ] Crash, support, refund, review, moderation, and server dashboards are monitored on launch day.
- [ ] Known issues list and player-facing patch notes are ready.
- [ ] Support triage labels exist for crash, purchase, progression blocker, save loss, account, matchmaking, harassment, and accessibility.
- [ ] First 24-hour, 72-hour, 7-day, and 30-day review checkpoints are scheduled.
- [ ] Player feedback is routed into a backlog with severity and evidence.
- [ ] Post-launch content, DLC, events, and discounts do not violate platform asset/text rules.

## Spawn Script Quality Gates

- [ ] `spawn-game --dry-run` prints prompts, generated files, platform assumptions, unresolved launch blockers, and validation commands.
- [ ] `spawn-game --yes` refuses to overwrite existing files unless `--force` is passed.
- [ ] Generated output includes `game-spawn.report.json`.
- [ ] Generated report includes source prompts, template version, target platforms, unresolved store/legal/rating TODOs, and commands run.
- [ ] Script validates identifier, package, route, save-key, analytics-prefix, and asset-folder collisions.
- [ ] Script validates that online/multiplayer prompts add backend, moderation, support, and crossplay TODOs.
- [ ] Script validates that child/mixed-audience prompts add COPPA, Families, Apple kids/privacy, and EU child-consent TODOs.
- [ ] Script validates that monetization prompts add store billing, ad/IAP, refund, disclosure, and dark-pattern checks.
- [ ] Script validates that selected platforms add platform-specific review/certification tasks.
- [ ] Script has a no-launchable-status rule: generated games start as prototype/pre-alpha until P0 blockers are checked off.

## Recommended Validation Commands

For web games:

```bash
bun run --cwd games/<game-id> check-types
bun run --cwd games/<game-id> lint
bun run --cwd games/<game-id> test
bun run --cwd games/<game-id> build
bun run --cwd games/<game-id> preview
```

For App Shell games:

```bash
bun run --cwd apps/<game-app>/src/app check-types
bun run --cwd apps/<game-app>/src/app test
bun run --cwd apps/<game-app>/src/app build:ci
bun run quality:app-style-contracts
bun run quality:shell-css
bun run quality:shell-manifest
bun run quality:shell-routes
```

For launch candidates:

```bash
# Replace with the platform-specific smoke/certification command once the platform is selected.
bun run --cwd games/<game-id> test:smoke
bun run --cwd games/<game-id> test:accessibility
bun run --cwd games/<game-id> test:performance
```

## Done Definition

A game spawned by this workflow is only launch-ready when:

- the generated game builds and runs on every target platform
- platform-specific store/review/certification work is complete
- age rating, privacy, ads/IAP, legal, and rights checks are complete
- accessibility, QA, performance, save, and crash checks pass
- online safety and support operations are live if online features exist
- launch calendar, rollback, support, and first-patch plan are ready
