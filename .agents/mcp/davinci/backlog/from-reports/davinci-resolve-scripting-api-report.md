# DaVinci Resolve Scripting API — Media Pool, Clip Rename & Timeline Swap

**Date:** 2026-06-21
**Scope:** Can the DaVinci Resolve scripting API (a) read the Media Pool, (b) rename clips, and (c) swap timeline items programmatically — and how. Written to scope a possible real integration for the *DaVinci Resolve Asset Manager* companion tool at `apps/creative-app/XX.&5. Creative Management - Plugin - Video/`, which today only emits CSV/JSON the editor follows by hand.
**Verification:** API signatures below are quoted from Blackmagic's official scripting README (v20.3) and cross-checked against community mirrors. Sources at the end.

---

## TL;DR

| Capability | Supported? | How |
|---|---|---|
| **Read the Media Pool** | ✅ Yes, fully | Walk `MediaPool → Folder.GetSubFolderList()/GetClipList() → MediaPoolItem` |
| **Rename clips** | ✅ Yes | `MediaPoolItem.SetName(name)` (or legacy `SetClipProperty("Clip Name", …)`) |
| **Swap timeline items** | ⚠️ Yes, indirectly | **No native "replace/swap" call.** Capture the item's position + in/out, `Timeline.DeleteClips([item])`, then `AppendToTimeline({clipInfo})` with the replacement at the same `recordFrame`/`trackIndex` |

**Bottom line:** All three are achievable, but only **read** and **rename** are clean one-call operations. Swapping is a documented *delete-and-re-append* workaround, and it does **not** preserve clip-level grades/Fusion comps/retime on the swapped item (see Caveats). This is enough to generate a working "apply swap config" script from the Asset Manager, with eyes-open limitations.

---

## 1. Platform facts

- **Languages:** Python 2.7, Python 3.6+, and Lua 5.1.
- **Edition:** Most scripting works in the free DaVinci Resolve; some API surface is **Studio-only**. Confirm against your target edition.
- **Run modes:**
  - **Internal** — drop a script in the Fusion `Scripts/` folder and run it from the **Workspace → Scripts** menu (auto-enumerated).
  - **External** — run a standalone Python process that connects to a *running* Resolve instance (Resolve must be open). This is the mode a web tool would shell out to.
- **Script install paths (internal mode):**
  - Windows: `C:\ProgramData\Blackmagic Design\DaVinci Resolve\Fusion\Scripts\`
  - macOS: `/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Scripts/`
  - Linux: `/opt/resolve/Fusion/Scripts/` (or the per-distro equivalent)

### Bootstrap (external Python)

Set these env vars before importing, then connect:

```bash
# macOS
export RESOLVE_SCRIPT_API="/Library/Application Support/Blackmagic Design/DaVinci Resolve/Developer/Scripting"
export RESOLVE_SCRIPT_LIB="/Applications/DaVinci Resolve/DaVinci Resolve.app/Contents/Libraries/Fusion/fusionscript.so"
export PYTHONPATH="$PYTHONPATH:$RESOLVE_SCRIPT_API/Modules/"

# Linux
export RESOLVE_SCRIPT_API="/opt/resolve/Developer/Scripting"
export RESOLVE_SCRIPT_LIB="/opt/resolve/libs/Fusion/fusionscript.so"
export PYTHONPATH="$PYTHONPATH:$RESOLVE_SCRIPT_API/Modules/"

# Windows (paths)
#   RESOLVE_SCRIPT_API = %PROGRAMDATA%\Blackmagic Design\DaVinci Resolve\Support\Developer\Scripting
#   RESOLVE_SCRIPT_LIB = C:\Program Files\Blackmagic Design\DaVinci Resolve\fusionscript.dll
#   PYTHONPATH        += %RESOLVE_SCRIPT_API%\Modules\
```

```python
import DaVinciResolveScript as dvr_script

resolve = dvr_script.scriptapp("Resolve")           # connect to running Resolve
pm      = resolve.GetProjectManager()
project = pm.GetCurrentProject()
mp      = project.GetMediaPool()
```

The object hierarchy is:
`Resolve → ProjectManager → Project → MediaPool → Folder → MediaPoolItem`, and
`Project → Timeline → TimelineItem` (each `TimelineItem` points back to a `MediaPoolItem`).

---

## 2. Reading the Media Pool ✅

**Methods (verbatim signatures):**

```
MediaPool.GetRootFolder()            --> Folder
MediaPool.GetCurrentFolder()         --> Folder
MediaPool.SetCurrentFolder(Folder)   --> Bool

Folder.GetName()                     --> string
Folder.GetSubFolderList()            --> [Folder, ...]
Folder.GetClipList()                 --> [MediaPoolItem, ...]

MediaPoolItem.GetName()                          --> string
MediaPoolItem.GetMediaId()                       --> string
MediaPoolItem.GetClipProperty(propertyName=None) --> string | dict
MediaPoolItem.GetMetadata(metadataType=None)     --> string | dict
```

`GetClipProperty()` with no argument returns the full property dict (File Path, Resolution, FPS, Duration, etc.); pass a key for a single value.

**Recursive walk — build a name → clip index (used by rename and swap below):**

```python
def walk(folder, out):
    for clip in folder.GetClipList():
        out[clip.GetName()] = clip
    for sub in folder.GetSubFolderList():
        walk(sub, out)
    return out

clips_by_name = walk(mp.GetRootFolder(), {})
for name, clip in clips_by_name.items():
    print(name, clip.GetClipProperty("File Path"))
```

---

## 3. Renaming clips ✅

**Preferred:**

```
MediaPoolItem.SetName(name)                       --> Bool
```

**Legacy / property-based (still works):**

```
MediaPoolItem.SetClipProperty("Clip Name", value) --> Bool
MediaPoolItem.SetClipColor(colorName)             --> Bool   # bonus: flag swapped clips visually
```

**Apply a naming convention across the pool:**

```python
for old_name, clip in clips_by_name.items():
    new_name = build_name(clip)          # e.g. Project_AssetType_Variant_Version_Description
    if new_name != old_name:
        clip.SetName(new_name)
```

> Note: this renames the **Media Pool item's display name**, not the file on disk. Timeline items referencing the clip update to the new name automatically.

---

## 4. Swapping timeline items ⚠️ (no native swap — delete + re-append)

**The key limitation:** the API has **no `ReplaceClip` / `MoveItem` / `SwapItem`** call. The UI's "Replace Clip" (drag from Source viewer) is **not exposed** to scripting. Blackmagic's own forum guidance: you cannot move an item, but you can delete items and append new ones at any track/timecode/duration.

**Relevant methods (verbatim):**

```
Project.GetCurrentTimeline()                 --> Timeline

Timeline.GetTrackCount(trackType)            --> int      # trackType: "video"|"audio"|"subtitle"
Timeline.GetItemListInTrack(trackType, idx)  --> [TimelineItem, ...]   # idx is 1-based
Timeline.DeleteClips([TimelineItem], Bool)   --> Bool     # 2nd arg: ripple delete?
Timeline.AppendToTimeline([{clipInfo}, ...]) --> [TimelineItem]
MediaPool.AppendToTimeline([{clipInfo}, ...])--> [TimelineItem]   # same clipInfo shape

TimelineItem.GetName()           --> string
TimelineItem.GetMediaPoolItem()  --> MediaPoolItem
TimelineItem.GetStart(sub=False) --> int     # record position on the timeline (frames)
TimelineItem.GetEnd(sub=False)   --> int
TimelineItem.GetDuration(sub=False)   --> int
TimelineItem.GetLeftOffset(sub=False) --> int     # source in-point offset
```

**`clipInfo` dict accepted by `AppendToTimeline`:**

| Key | Meaning |
|---|---|
| `mediaPoolItem` | the replacement `MediaPoolItem` |
| `startFrame` | source **in** point (frame) |
| `endFrame` | source **out** point (frame) |
| `recordFrame` | **where on the timeline** the clip lands (frame) |
| `trackIndex` | 1-based target track |
| `mediaType` | `1` = video only, `2` = audio only, omit = both |

**Swap pattern — replace every timeline item whose source clip is `original` with `replacement`, preserving position and duration:**

```python
def swap_on_track(timeline, track_type, idx, original_name, replacement_clip):
    for item in timeline.GetItemListInTrack(track_type, idx):
        src = item.GetMediaPoolItem()
        if src and src.GetName() == original_name:
            record = item.GetStart()              # timeline position to preserve
            left   = item.GetLeftOffset()          # source in-point
            dur    = item.GetDuration()
            mtype  = 1 if track_type == "video" else 2
            timeline.DeleteClips([item], False)
            timeline.AppendToTimeline([{
                "mediaPoolItem": replacement_clip,
                "startFrame":    left,
                "endFrame":      left + dur,
                "recordFrame":   record,
                "trackIndex":    idx,
                "mediaType":     mtype,
            }])

tl = project.GetCurrentTimeline()
for ttype in ("video", "audio"):
    for i in range(1, tl.GetTrackCount(ttype) + 1):
        swap_on_track(tl, ttype, i, "Summer_Video_Control_v001_Hero",
                      clips_by_name["Summer_Video_VariantA_v001_Hero"])
```

### Caveats (be honest about these)
- **Grades/effects are lost on swapped items.** Delete-and-append produces a *fresh* timeline item — any clip-level color grade, Fusion comp, retime, transform, or attached transition on the original is **not** carried over. Track-level and adjustment-clip effects survive; per-clip ones don't.
- **Transitions at the cut** may be dropped when the item is deleted.
- **Ripple vs. overwrite:** pass `False` as the second `DeleteClips` arg and supply an explicit `recordFrame` so neighbors don't shift. Test on a duplicated timeline first.
- **Frame rates / resolution:** if the replacement differs from the original, the appended item keeps the timeline's frame rate but may letterbox/scale differently.
- **Edition gaps:** a few timeline methods are Studio-only across versions — verify on the target build.
- **Safer alternative for grade preservation:** instead of swapping in-place, script the creation of a **duplicate timeline per variant** (`MediaPool.DuplicateTimeline` / `CreateEmptyTimeline` + append) so the original stays intact — closer to the manual workflow the tool's Help tab already describes.

---

## 5. How this maps back to the Asset Manager tool

Today the tool (`apps/creative-app/XX.&5. Creative Management - Plugin - Video/`) stores **projects → assets → swap configs** and a **naming convention**, and exports CSV/JSON the editor consults by hand. The pieces line up with the API one-to-one:

| Tool concept | Resolve API target |
|---|---|
| Asset `fileName` (naming convention) | `MediaPoolItem.SetName()` — auto-apply the convention to the pool |
| `AssetSwap { originalAssetId → replacementAssetId }` | the `swap_on_track` pattern above, matched by clip name |
| "Export reference CSV" step | instead, **generate a Resolve Python script** the user runs from Workspace → Scripts |
| Variant testing | one duplicate timeline per `SwapConfig` (grade-safe) |

**Suggested integration shape (if pursued):** add an **"Export Resolve Script"** action next to the existing CSV export in `DataManagement.tsx`. It would template a self-contained `.py` (the bootstrap + the two functions above, with the project's swap configs inlined as data). The user drops it in their Fusion `Scripts/` folder and runs it against the open project — no live connection from the browser required, which keeps the tool's "companion, not plugin" model intact while making the swaps one-click instead of manual.

**Effort estimate:** Moderate. The script template is ~120 lines and the React export button is small; the real cost is QA against an actual Resolve install across editions/versions and handling the grade-loss caveat (likely by defaulting to the duplicate-timeline strategy).

---

## 6. What was built (2026-06-21)

The integration shipped, plus a dedicated UI:

- **`src/app/lib/resolveScript.ts`** — pure generator. `generateResolveSwapScript(project, { strategy })` emits the script; `summarizeProjectSwaps(project)` returns the per-config resolved/unresolved breakdown the UI renders. Strategy is `'duplicate'` (default, grade-safe) or `'inPlace'` (destructive), threaded into the script as `DUPLICATE_TIMELINE`.
- **`src/app/components/ResolveIntegration.tsx`** — a new **"Resolve"** tab: intro/bridge explainer, timeline-strategy selector (with a hard destructive warning on in-place), per-config swap breakdown with skipped-swap badges, collapsed-by-default script preview, copy-to-clipboard + download, and run-in-Resolve instructions.
- **`src/app/components/DataManagement.tsx`** — kept a quick per-project "Resolve Script" export button as a shortcut.
- **Verification done:** `check-types` green; both strategy branches runtime-generated and pass `python3 -m py_compile`. **Not done:** `next build` (deps not installed in this env + repo `frozenLockfile`) and the **live-Resolve smoke test** — still pending and required before calling this production-ready.

## 7. Round-trip + robustness pass (2026-06-21, shipped)

Items 1–5 from the original improvements list are now implemented (item 6, grade preservation, remains aspirational). All logic lives in `src/app/lib/resolveScript.ts`, surfaced in the **Resolve** tab.

1. **Import from Resolve (round-trip)** — `generateResolveDumpScript()` emits a Python script that writes the Media Pool + current timeline to `~/resolve_media_dump.json` (name, `GetMediaId()`, file path, type). `parseResolveDump()` validates it and `mergeResolveDump()` links it into the project's assets (match by MediaId → current name → create). UI: "Import from Resolve" card with export-script + upload, showing a `linked/total` count.
2. **Match by MediaId, not name** — `Asset` gained optional `mediaId` / `resolveName`. The swap script indexes the pool by both name and MediaId and matches timeline items by MediaId first, name as fallback. Per-config "by MediaId" / "by name" badges; an amber nudge when any pair is name-only.
3. **Naming-convention rename pass** — `generateResolveRenameScript()` emits a `SetName()` pass for assets whose `resolveName` (current) differs from `fileName` (target), matched by MediaId or current name. UI: "Apply naming convention" card.
4. **Dry-run / report mode** — `{ dryRun }` adds a `DRY_RUN` constant; the script prints `would swap …` and mutates nothing. UI checkbox, plus a `_dryrun` filename suffix.
5. **Per-variant export + dup-name validation + tests** — `{ configId }` emits a single-config script (per-config Download buttons); `findDuplicateFileNames()` drives a UI warning; **16 generator unit tests** via `bun:test` (`bun run test`).

**Verification done:** `check-types` green; `bun run test` → 20 pass; all generated script variants (swap × {dup, in-place, dry-run, per-config, **preserve**, preserve+dry}, dump, rename) pass `python3 -m py_compile`. Tests excluded from `tsc` via tsconfig (run by bun). **Still not done:** `next build` (deps not installed + repo `frozenLockfile`) and the **live-Resolve smoke test** — required before production.

## 8. Grade + Fusion-comp preservation (2026-06-21, best-effort)

The swap's biggest limitation — losing per-clip color + Fusion on the replacement — now has an **opt-in `preserveGrades`** path (UI: "Preserve color grades & Fusion comps", marked *experimental*).

**The obstacle:** `TimelineItem.CopyGrades([targets])` copies FROM a live item, but freeing the timeline slot needs the original **deleted**, and there is no `MoveItem` in the API.

**The approach (verified signatures):** for each video item, add a temp video track as a **grade carrier** — append the replacement to it, `CopyGrades(old → carrier)`, and `ExportFusionComp(old → /tmp/*.comp)` while the original is still alive; then `DeleteClips(old)`, re-append the replacement to the original slot, `CopyGrades(carrier → final)` + `ImportFusionComp`, and delete the carrier + temp track. Each item is wrapped in `try/except` → falls back to a plain swap, and every step logs to the Console.

**Hardening:** `preserveGrades` **forces the duplicate-timeline strategy** (the UI disables in-place), so a botched transfer can only damage a throwaway copy. Dry-run reports `(+grade/fusion)` per item.

**Honest limits (stated in UI + script header):** copies the **primary grade only** (CopyGrades is per-layer; the carrier hop compounds any loss); retime and transitions are still not carried; audio items are plain-swapped. **Written against verified API signatures (`CopyGrades`, `Export/ImportFusionComp`, `AddTrack`/`DeleteTrack`) but UNVERIFIED on a live Resolve** — runtime behaviors (multi-layer grade fidelity, frame-accurate re-append, `AddTrack` indexing) can only be confirmed on a real install. py_compile + generator tests verify syntax and code-gen, not Resolve runtime.

---

## Sources

- [DaVinci Resolve Scripting API README v20.3 (X-Raym gist, mirror of the official README)](https://gist.github.com/X-Raym/2f2bf453fc481b9cca624d7ca0e19de8)
- [Unofficial DaVinci Resolve Scripting Documentation (electron-rotoscope mirror)](https://electron-rotoscope.github.io/DaVinciResolve-API-Docs/)
- [ResolveDevDoc — Basic Resolve API](https://resolvedevdoc.readthedocs.io/en/latest/API_basic.html)
- [Blackmagic Forum — Managing Timeline Elements (no native move/replace; delete + append)](https://forum.blackmagicdesign.com/viewtopic.php?f=12&t=197481)
- [ResolveCafe scripting docs (CommandPost)](https://github.com/CommandPost/ResolveCafe/blob/main/docs/developers/scripting.md)
