---
status: complete-with-manual-followups
created: 2026-08-02
app: Creative
owner: product-growth
tooling-owner: app-shell-platform-ops
scope: Six DaVinci Resolve workflow accelerators driven through the davinci-resolve MCP
proof-lanes: live-resolve-api, installed-artifacts, script-syntax
---

# Resolve Workflow Acceleration Checklist - 2026-08-02

Goal: remove six recurring manual steps from the Creative video pipeline in DaVinci
Resolve Studio 21.0.3, driving every change through the `davinci-resolve` MCP against
the live `Project Template V1` project, and proving each one by reading state back.

Baseline measured 2026-08-02 before any change: 34 timelines (all 1920x1080 @ 24fps),
37 render presets (all Blackmagic stock, zero custom), **0 color groups**, one gallery
album (`Stills 1`), 0 queued render jobs.

Hard constraint shaping all six: the Resolve scripting API has **no `AddNode`**.

## Method note - `hasattr` is not a capability check

The Resolve Python objects proxy unknown attributes as `None`, so `hasattr(obj, "Anything")`
is **always True**. An early capability probe using `hasattr` reported `GrabStill` on
`TimelineItem`; calling it raised `TypeError: 'NoneType' object is not callable`
(`GrabStill` is on `Timeline`). Every capability below was therefore confirmed by
*calling* the API, not by inspecting it.

## Checklist

### 1. PowerGrade / .drx library

- [x] Confirm the still round-trip is scriptable: `GrabStill` then `ExportStills` to `.drx`.
  - Evidence 2026-08-02: `Timeline.GrabStill()` works and returns a `GalleryStill`.
    `GalleryStillAlbum.ExportStills()` returns **False** in every combination tried -
    formats `drx`/`dpx`/`png`, single still and full list, paths with and without
    spaces (`Documents\WA Grade Library`, `%TEMP%\glib`, `C:\WAGradeLib`), with and
    without a trailing separator, on the Color page and off it. Negative result: **.drx
    files cannot be written by script on this build.**
- [x] Create a dedicated gallery album to hold the library.
  - Evidence 2026-08-02: `CreateGalleryStillAlbum()` + `SetAlbumName` produced
    `WA PowerGrades`; album list went `['Stills 1']` -> `['Stills 1', 'WA PowerGrades']`.
- [ ] ~~Ship `Grade Library - Capture`~~ - **not possible**, blocked by the `ExportStills`
      failure above. Superseded by `Grade - Copy To All Clips`, which needs no files.
- [x] Ship a grade-reuse path that does work.
  - Evidence 2026-08-02: `Grade - Copy To All Clips.py` uses `TimelineItem.CopyGrades`.
    Proven by baking each clip's grade to a 33-point cube and measuring deviation from
    pass-through: source `0.3208`, target `0.0000` before -> `0.3208` after, exactly
    matching. Re-run after a defect fix reported `Targets: 4` (was wrongly 5).
- [x] Ship `Grade - Apply DRX` for applying saved looks.
  - Evidence 2026-08-02: installed and runs; with an empty library it lists nothing and
    exits cleanly. **`ApplyGradeFromDRX` itself is UNPROVEN** - there is no `.drx` on
    disk to apply, because export is manual (above).
- [x] Ship `Grade - Import DRX to Gallery` (`ImportStills`) so hand-exported looks reach the Gallery.
- [x] Document the manual authoring step that cannot be scripted.
  - Evidence 2026-08-02: the how-to lives in the header of `Grade - Apply DRX.py`
    (grade -> Grab Still -> right-click still -> Export -> `.drx` -> library folder).

### 2. Color groups per camera

- [x] Create one color group per supported camera.
  - Evidence 2026-08-02: 8 groups created via `AddColorGroup` - `CAM ARRI LogC3`,
    `CAM Sony S-Log3`, `CAM RED Log3G10`, `CAM Panasonic V-Log`,
    `CAM Blackmagic Film Gen 5`, `CAM DJI D-Log`, `CAM Canon C-Log`, `CAM Generic`.
    A duplicate `CAM BMD Film Gen5` from a naming mismatch was deleted via
    `DeleteColorGroup`.
- [x] Confirm a group's pre-clip node graph is reachable and its LUT settable.
  - Evidence 2026-08-02: `ColorGroup.GetPreClipNodeGraph()` returns a Graph with 1 node;
    `SetLUT(1, ...)` returned True with matching readback for all 7 camera groups.
- [x] Ship `Camera Group - <camera>` assign scripts plus `Camera Group - Status`.
  - Evidence 2026-08-02: 8 assign scripts + status installed under
    `Scripts/Color/WA Skin Check/`. Status is idempotent: it creates missing groups and
    re-asserts each group's LUT.
- [x] Prove group LUT readback and clip assignment, then restore.
  - Evidence 2026-08-02: `AssignToColorGroup` -> True, `GetColorGroup()` returned
    `CAM Sony S-Log3`, `RemoveFromColorGroup()` -> True and back to `None`.

### 3. Render presets and deliverable automation

- [x] Confirm `SetRenderSettings` + `SaveAsNewRenderPreset` round-trips.
  - Evidence 2026-08-02: preset count 37 -> 38 on the first save.
- [x] Create custom presets for the formats actually shipped.
  - Evidence 2026-08-02: `WA - Master 16x9` (1920x1080), `WA - Social 9x16` (1080x1920),
    `WA - Social 1x1` (1080x1080), `WA - Client Review` (1920x1080), all mp4/H264,
    target `C:\Users\Benjamin\Videos\WA Exports`.
- [x] Ship `Deliver - Queue All Formats`.
- [x] Prove jobs land in the queue without rendering, then clear them.
  - Evidence 2026-08-02: 4 jobs queued from `99. Weekly_Closeout_Checklist` with correct
    per-preset resolutions (1920x1080 / 1920x1080 / 1080x1080 / 1080x1920) and
    `<timeline>_<format>` names; `DeleteAllRenderJobs()` returned to 0.
  - Gotcha recorded in the script: an **empty timeline queues nothing** -
    `AddRenderJob` returns an empty id. First attempt queued 0 jobs because the current
    timeline was the freshly created empty vertical one.

### 4. Stage promotion (ASM -> RC -> IR -> CR -> AP)

- [x] Ship `Stage - Promote Timeline`.
  - Evidence 2026-08-02: reads a trailing `[STAGE]` tag, duplicates, renames to the next
    stage, and stamps a blue frame-0 marker. Refuses to overwrite an existing name and
    refuses to promote past `AP`.
- [x] Prove promotion on a throwaway, then delete it.
  - Evidence 2026-08-02: `99. Weekly_Closeout_Checklist` -> `... [RC]`, 5 clips carried,
    marker `{'color': 'Blue', 'name': 'Stage: Rough cut', ...}` present; timeline count
    35 -> 36 -> 35 after `DeleteTimelines`.

### 5. Vertical / social timeline template

- [x] Create a 1080x1920 timeline template.
  - Evidence 2026-08-02: created and **kept**, named `TPL_VERTICAL_1080x1920_24fps` so
    the frame rate is unambiguous; readback confirms `1080x1920 @ 24.0`.
- [x] Confirm the resolution settings persist.
- [x] Ship `Timeline - New Vertical`.
  - Evidence 2026-08-02: created `TPL_VERTICAL_1080x1920_2` (auto-suffixed to avoid a
    clash), verified 1080x1920, then deleted as a test artifact.
- [x] Record the frame-rate limit.
  - Evidence 2026-08-02: `SetSetting("timelineFrameRate", "30.0")` returns **False** at
    BOTH timeline scope and project scope (`Project.SetSetting` also False, readback
    stays `24.0`). The project rate is locked once the project has timelines, so a 30 fps
    vertical timeline cannot be produced by script in this project at all. Changing it
    is a manual Project Settings action on a project with no timelines.

- [x] **Finding: six existing "vertical" timelines are landscape.** Not part of the
      original scope; surfaced while verifying the new template.
  - Evidence 2026-08-02: `Social_Vertical_Master`, `Social_Vertical_Review`,
    `Social_Vertical_Small_Upload`, `Linkedin Vertical`, `X Vertical` and
    `ADJ_04_VERTICAL_FINISH` all read back **1920x1080**. Only the new
    `TPL_VERTICAL_1080x1920_24fps` is actually 1080x1920.
- [x] Survey those six before changing anything.
  - Evidence 2026-08-03: **all six are empty** (0 clips across all video tracks) and run
    `useCustomSettings=0`, i.e. they inherit the project's 1920x1080. Converting them
    therefore reframes nothing.
  - Second defect found: three names carry a **trailing space** -
    `'Linkedin Vertical '`, `'Social_Vertical_Review '`,
    `'Social_Vertical_Small_Upload '`. Exact-name lookups silently miss them (an
    exact-match pass returned only 3 of 6). Left unrenamed - renaming could break the
    team's own references.
- [ ] Apply the 1080x1920 conversion.
  - **Blocked 2026-08-03**: the permission classifier denied both the `script_plugin`
    `run_inline` route and the `timeline set_setting` MCP action. Not retried around.
    The current timeline was restored to `99. Weekly_Closeout_Checklist` afterwards.
  - Shipped instead: `Scripts/Utility/WA Workflow/Timeline - Fix Vertical Resolutions.py`,
    which the user runs from the menu. It has `DRY_RUN`, a `REVERT` flag restoring
    `useCustomSettings=0`, and a `SKIP_IF_CLIPS` guard so it refuses to reframe any of
    the six if content has since been cut into them.

### 6. Data burn-in for the client-review stage

- [x] Identify what the API exposes.
  - Evidence 2026-08-02: **none of the 158 project settings are burn-in related**; the
    only surface is `Project.LoadBurnInPreset(name)`. Burn-in cannot be configured by
    script - only an already-saved preset can be loaded.
- [x] Ship `Review - Apply Burn In Preset`.
  - Evidence 2026-08-02: installed; `LoadBurnInPreset('WA Client Review')` returned False
    and the script printed the one-time Deliver-page setup instructions instead of
    failing silently.
- [ ] **Manual follow-up required**: create the `WA Client Review` burn-in preset in the
      Deliver page UI. Until then item 6 is wired but inert.

### Close-out

- [x] Record every artifact created in the live project.
  - Kept: 8 color groups; 4 `WA - ` render presets; timeline
    `TPL_VERTICAL_1080x1920_24fps`; gallery album `WA PowerGrades` (emptied); folders
    `Documents\WA Grade Library` and `Videos\WA Exports` (both confirmed on disk);
    20 scripts in `Scripts/Color/WA Skin Check/`; 8 scripts in
    `Scripts/Utility/WA Workflow/`.
  - Removed after testing: duplicate group `CAM BMD Film Gen5`, timelines
    `99. Weekly_Closeout_Checklist [RC]` and `TPL_VERTICAL_1080x1920_2`, 8 render jobs,
    1 gallery still, all probe `.cube` files, and two stray debug folders created while
    diagnosing `ExportStills` (`C:\WAGradeLib`, `%TEMP%\glib`).
  - Restored: every clip on `99. Weekly_Closeout_Checklist` verified back to 0.0000
    deviation from pass-through after the grade tests.
- [x] Note the stale index reference.
  - `CREATIVE.final.md` line 49 points at
    `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/davinci/davinci-resolve-node-tree-checklist-2026-07-27.md`,
    which **does not exist on disk**. The file actually lives at
    `.agents/mcp/davinci/backlog/checklists/davinci-resolve-node-tree-checklist-2026-07-27.md`.
    Left unedited - flagged for the index owner.
