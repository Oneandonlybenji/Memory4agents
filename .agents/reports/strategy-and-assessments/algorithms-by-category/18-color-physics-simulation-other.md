# Algorithm Hardening — color / physics / simulation / other

**Generated:** 2026-07-10 · **Category 18/19** · **16 algorithms · 113 checklist items**
**Source of truth:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) · **Combined report:** [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md)
Regenerate: `bun scripts/tools/algorithm-report.mjs --category color-physics-simulation-other`. Definition of "complete" = tested, edge-cased, documented (RISK: items = row-specific defects — do these first).

> **Hardening strategy.** Numeric/simulation code needs determinism (seeded RNG, fixed timestep) and NaN/Inf guards. Color math needs pinned reference values; physics needs stability (no energy blow-up) tests.

---

### Replenishment / reorder-point planner (MRP)

- **Location:** `services/product/.../product/ProductPlanningRepository.kt:512` · **Layer:** svc
- **Strategy:** Bring **Replenishment / reorder-point planner (MRP)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Replenishment / reorder-point planner (MRP)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Replenishment / reorder-point planner (MRP)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Telephony CIDR + number matching

- **Location:** `services/crm/.../telephony/TelephonyPolicy.kt:248` · **Layer:** svc
- **Strategy:** Bring **Telephony CIDR + number matching** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Telephony CIDR + number matching** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Telephony CIDR + number matching**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Deterministic LCG RNG + weighted choice

- **Location:** `services/game/.../game/GameGameplayRuntime.kt:95` · **Layer:** svc
- **Strategy:** Bring **Deterministic LCG RNG + weighted choice** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Deterministic LCG RNG + weighted choice** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Pin determinism with a seeded golden-sequence test (same seed → same stream) so replays/netcode stay reproducible
  - [ ] Locate or create the test that covers **Deterministic LCG RNG + weighted choice**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Game command runtime (forces/clamps)

- **Location:** `services/game/.../game/GameGameplayRuntime.kt:151` · **Layer:** svc
- **Strategy:** Bring **Game command runtime (forces/clamps)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Game command runtime (forces/clamps)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Game command runtime (forces/clamps)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Voice waveform / speech capture

- **Location:** `apps/chat-app/chat_components/VoiceMessagePanel.tsx` · **Layer:** app
- **Strategy:** Bring **Voice waveform / speech capture** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Voice waveform / speech capture** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Voice waveform / speech capture**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### 1D/N-pose animation blend (circular mean)

- **Location:** `libraries/game/client-engine/src/animation/blend-tree.ts:59` · **Layer:** lib
- **Strategy:** Bring **1D/N-pose animation blend (circular mean)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **1D/N-pose animation blend (circular mean)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **1D/N-pose animation blend (circular mean)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Keyframe skeletal sampler (binary search)

- **Location:** `libraries/game/client-engine/src/animation/skeletal-animation.ts:77` · **Layer:** lib
- **Strategy:** Bring **Keyframe skeletal sampler (binary search)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Keyframe skeletal sampler (binary search)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Keyframe skeletal sampler (binary search)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Particle system (semi-implicit Euler)

- **Location:** `libraries/game/client-engine/src/particles/particle-system.ts:81` · **Layer:** lib
- **Strategy:** Bring **Particle system (semi-implicit Euler)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Particle system (semi-implicit Euler)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Particle system (semi-implicit Euler)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Tile frustum culling

- **Location:** `libraries/game/client-engine/src/tilemap/tilemap.ts:39` · **Layer:** lib
- **Strategy:** Bring **Tile frustum culling** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Tile frustum culling** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Tile frustum culling**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Camera world↔screen transform + inverse

- **Location:** `libraries/game/client-engine/src/camera/camera.ts:43` · **Layer:** lib
- **Strategy:** Bring **Camera world↔screen transform + inverse** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Camera world↔screen transform + inverse** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Camera world↔screen transform + inverse**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Networked body interpolation (shortest-arc)

- **Location:** `libraries/game/client-engine/src/binding/body-view.ts:56` · **Layer:** lib
- **Strategy:** Bring **Networked body interpolation (shortest-arc)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Networked body interpolation (shortest-arc)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Networked body interpolation (shortest-arc)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Spatial audio pan/attenuation

- **Location:** `libraries/game/client-engine/src/audio/audio-engine.ts:35` · **Layer:** lib
- **Strategy:** Bring **Spatial audio pan/attenuation** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Spatial audio pan/attenuation** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Spatial audio pan/attenuation**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### A1 spreadsheet address algebra (bijective base-26)

- **Location:** `libraries/pipeline-runtime/src/index.js:302` · **Layer:** lib
- **Strategy:** Bring **A1 spreadsheet address algebra (bijective base-26)** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **A1 spreadsheet address algebra (bijective base-26)** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **A1 spreadsheet address algebra (bijective base-26)**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### WCAG contrast + OKLCH→sRGB conversion

- **Location:** `design_system/scripts/check-token-contrast.mjs:97` · **Layer:** site
- **Strategy:** Bring **WCAG contrast + OKLCH→sRGB conversion** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **WCAG contrast + OKLCH→sRGB conversion** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **WCAG contrast + OKLCH→sRGB conversion**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### JSON-LD @graph structured-data builder

- **Location:** `sites/yourhvacinfo/src/lib/site.mjs:331` · **Layer:** site
- **Strategy:** Bring **JSON-LD @graph structured-data builder** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **JSON-LD @graph structured-data builder** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **JSON-LD @graph structured-data builder**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change

### Booking slot-grid grouping

- **Location:** `sites/bookwithbenji/public/booking-engine.js:123` · **Layer:** site
- **Strategy:** Bring **Booking slot-grid grouping** to the physics / simulation / color / other hardening bar below.
- **Checklist:**
  - [ ] Add NaN/Inf guards and a test that **Booking slot-grid grouping** never emits non-finite output
  - [ ] If it uses RNG or a timestep, make it seeded/fixed and pin a golden-sequence test
  - [ ] Pin reference outputs (color: known hex→ratio; physics: known state→next state) to catch drift
  - [ ] Test the degenerate input (zero-length vector, empty scene, identical colors)
  - [ ] Locate or create the test that covers **Booking slot-grid grouping**; confirm it runs in the owning package's test suite
  - [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
  - [ ] Pin current behavior with a regression test **before** any change
