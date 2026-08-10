# Game Engine Assets, Titles, And Catalog Checklist

Status: active
Created: 2026-08-02
Feature lane: asset pipeline, title catalog, manifests, import validation, and catalog-to-runtime rendering
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns the content pipeline that makes games authorable and replayable: title records, asset manifests, GLB/sprite import validation, catalog registration, versioning, and runtime load proof.

## Checklist

### P0 - Title Catalog

- [ ] Confirm `game_titles` has a seed/code path for the canonical sample title.
- [ ] Verify `apps/game-app` can list, select, and load title catalog entries.
- [ ] Add an empty-state guard so an empty catalog is treated as a launch blocker, not a successful shell.
- [ ] Add version metadata to title manifests.
- [ ] Add compatibility checks between title version and session/replay version.

### P0 - Asset Manifest

- [ ] Define a manifest shape for sprites, GLB scenes, materials, collision metadata, audio, VFX, and tags.
- [ ] Validate asset references before title publish.
- [ ] Confirm asset manifests resolve through `GET /asset-bundles/{key}/manifest`.
- [ ] Confirm authenticated asset download paths are exercised by the client.
- [ ] Record ownership for generated/large asset artifacts and exclude secrets.

### P1 - Import And Catalog Registration

- [ ] Wire producer output from `libraries/game/asset-pipeline` into catalog registration.
- [ ] Validate GLB files for scene nodes, transforms, materials, bounds, collision metadata, and missing textures.
- [ ] Validate sprite sheets for frame metadata, dimensions, tags, and animation names.
- [ ] Add failure states for invalid imports in the Game Editor.
- [ ] Add catalog rollback or deprecation behavior for broken assets.

### P1 - Runtime Load Proof

- [ ] Load a cataloged sprite/tilemap asset into Canvas2D runtime.
- [ ] Load a cataloged GLB scene into the future 3D runtime once renderer support exists.
- [ ] Prove the asset path through authenticated browser runtime, not only source tests.
- [ ] Capture a screenshot or trace showing catalog asset rendered in the Game app.
- [ ] Record exact title id, asset bundle key, route, and host used for proof.

## Exit Gate

- [ ] One title can be selected, loaded, played, replayed, and version-checked.
- [ ] Asset import validation blocks broken content.
- [ ] Catalog registration is code/CI-backed, not manual-only.
- [ ] Runtime proof shows catalog assets rendering in the browser.
