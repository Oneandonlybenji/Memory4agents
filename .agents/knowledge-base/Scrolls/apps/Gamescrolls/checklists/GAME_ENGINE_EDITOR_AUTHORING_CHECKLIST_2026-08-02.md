# Game Engine Editor And Authoring Checklist

Status: active
Created: 2026-08-02
Feature lane: Game Editor, scene authoring, visual logic graph, play-in-editor, and designer validation
Source strategy: `.agents/knowledge-base/Scrolls/strategies/game-engine-upgrade-strategy-2026-08-02.md`
Companion final checklist: `GAME_FINAL_CHECKLIST_2026-08-02.md`

## Scope

This checklist owns the editor-first product experience: scene hierarchy, inspector, visual logic authoring backed by Go, play-in-editor against Kotlin authority, and validation that prevents unsafe designer-authored logic from reaching live titles.

## Checklist

### P0 - Editor Shell

- [ ] Decide route placement for the Game Editor under `apps/game-app` and update route contracts/readiness as needed.
- [ ] Add scene hierarchy panel for entities/components.
- [ ] Add inspector panel for selected entity/component edits.
- [ ] Add play-in-editor control tied to a Kotlin authoritative session.
- [ ] Add replay timeline panel for deterministic run inspection.
- [ ] Keep keyboard/focus behavior accessible; do not trap gameplay controls outside the canvas/editor mode.

### P1 - Scene Editing

- [ ] Create/edit/delete entities through generated component schemas.
- [ ] Validate transforms, ownership, renderable references, collider references, and network interest settings.
- [ ] Persist editor changes through the title/catalog path, not local-only mock state.
- [ ] Add undo/redo or explicit discard/apply behavior for scene edits.
- [ ] Prove save/reload reproduces the same scene.

### P1 - Go Visual Logic Authoring

- [ ] Add a visual graph for rules, triggers, actions, score/outcome directives, and ability/state-tree primitives.
- [ ] Compile the graph into a Go logic program or generated plan artifact.
- [ ] Show compiled plan preview before publish.
- [ ] Block unbounded loops, nondeterministic calls, unauthorized economy writes, and missing resource budgets.
- [ ] Add tests for graph-to-plan validation and error states.

### P2 - Play-In-Editor Proof

- [ ] Pressing Play creates or attaches to a Kotlin authoritative session.
- [ ] Editor edits are reflected in the running session only through explicit publish/apply semantics.
- [ ] The replay timeline can scrub a saved run.
- [ ] The timeline displays Kotlin authoritative output, Go plan output, and Rust hash output.
- [ ] Browser proof captures create/edit/play/save/reload in one end-to-end path.

## Exit Gate

- [ ] A designer can create or edit a scene, attach logic, press Play, and save/reload.
- [ ] Invalid logic is blocked before publish.
- [ ] Play-in-editor is backed by a Kotlin session, not a local-only mock.
- [ ] Replay timeline exposes enough data to debug deterministic mismatches.
