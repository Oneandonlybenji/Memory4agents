# Shader Token Improvement Research

Created: 2026-06-04

This note crosswalks the repo's existing checklist rules with current primary documentation for design tokens, WebGL, Three.js shader materials, and WGSL/WebGPU shader constants. It is a companion to [Repo Shader Tokenization Checklist](<INDEX.md>).

## Checklist Crosswalk

Repo checklist scan from the workspace root:

```bash
rg --files . --glob '!node_modules/**' --glob '!.git/**' --glob '!dist/**' --glob '!build/**' --glob '!.next/**' --glob '!coverage/**' --glob '!out/**' --glob '!target/**' | rg -i '(^|/)(checklists?|.*checklist.*|.*quality.*|.*token.*)\.md$'
find design_system/base/checklists .agents/knowledge-base/Scrolls/checklists .agents/knowledge-base/Scrolls/app/checklists -type f -name '*.md'
rg -l -i 'shader|WebGL|WebGPU|GLSL|canvas|Three|token|design token|raw value|reduced-motion|forced-colors' design_system/base/checklists .agents/knowledge-base/Scrolls/checklists .agents/knowledge-base/Scrolls/app/checklists -g '*.md'
```

- Checklist-like Markdown outside generated/build folders: 54 files.
- Design-system plus Scrolls checklist Markdown: 261 files.
- Token/runtime/accessibility/canvas-adjacent checklist files: 138 files.
- Shader/WebGL/GLSL-specific checklist files: 11 files.

The shader token checklist should therefore inherit the broader token checklist contract rather than inventing a parallel process:

| Source checklist | Shader-token implication |
| --- | --- |
| [App Tokenization Checklists](<../app-tokenization/INDEX.md>) | CSS custom properties remain the preferred production token bridge; raw visual values must be tokenized or documented as exceptions. |
| [Design Tokenization Stylesheet Checklist](<../../../../.agents/knowledge-base/Scrolls/checklists/by-source/.agents/knowledge-base/Scrolls/app/report/design-tokenization-stylesheet-checklist.md>) | Shader work should keep reports in the owning docs/checklist location and rerun audits after each batch. |
| [Tech App Token Gap Audit](<../tech-token-gaps.md>) | Generated/staging token names are not production-quality names; shader tokens need readable semantic names and component-source scanning, not CSS-only coverage. |
| [Checklist Index](<../../../../.agents/knowledge-base/Scrolls/checklists/checklist-index.md>) | Search existing checklist areas before creating duplicates; source-owned shader artifacts stay under `design_system/base/checklists/shader-tokenization`. |
| [Runtime source App Shell audit](<../../../../.agents/knowledge-base/Scrolls/checklists/by-source/design_system/base/checklists/runtime-source/apps/app-shell-app.md>) | Shader token guards should stay tied to runtime source ownership so generated captures and reports are not treated as owned shader code. |

## Primary References

- W3C Design Tokens Format Module: https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/
- MDN `shaderSource()`: https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/shaderSource
- MDN `compileShader()`: https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/compileShader
- MDN `getShaderInfoLog()`: https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/getShaderInfoLog
- MDN `linkProgram()`: https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/linkProgram
- MDN WebGL uniforms: https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/uniform
- Three.js `ShaderMaterial`: https://threejs.org/docs/pages/ShaderMaterial.html
- WGSL specification: https://www.w3.org/TR/WGSL/

## Research-Backed Improvements

- [x] Add a typed shader-token schema. The machine-readable audit shape is documented in [shader-audit.schema.json](<shader-audit.schema.json>) and carries source, uniform, type, fallback validation, color-space, runtime, and exception metadata.
- [x] Validate shader compile and link logs in the optimization gate. `check:shader-optimization` runs the source audit and browser WebGL guard; the browser guard fails before pixel checks when compile or link diagnostics are present.
- [x] Add uniform coverage checks. The audit compares declared GLSL uniforms with visual-token, runtime-data, and exception descriptors so production uniforms cannot be added without classification.
- [x] Normalize color conversion. Production shader color uniforms now declare color-space metadata in the audit descriptors; current production colors are normalized `0..1` sRGB triplets.
- [x] Split constants into four buckets: `visual-token`, `runtime-data`, `algorithmic-constant`, and `pipeline-constant`. The audit now classifies raw vector buckets and fails if raw `vec3`/`vec4` counts have no bucket.
- [x] Keep Three.js shader materials tokenized through `uniforms`, `defines`, or `onBeforeCompile` patch descriptors. Current sandbox Three.js shader uniforms are classified as visual-token, runtime-data, or documented raw buckets.
- [x] Add WebGPU/WGSL readiness now. Audit buckets distinguish visual tokens, runtime data, algorithmic constants, pipeline constants, and app-local defaults so future WGSL values can map to uniforms, overrides, or module constants.
- [x] Expand accessibility tokens. Production browser guards assert shader-disabled fallback markers and nonblank static reduced-motion frames for continuously animated shader surfaces.
- [x] Keep sandbox/community shaders warning-only until they have app ownership. The audit now classifies current sandbox uniforms so `warnings: []` means there is no unknown sandbox shader debt in the current inventory.

## Recommended Token Shape

```json
{
  "$type": "color",
  "$value": "#e50914",
  "$extensions": {
    "waAas": {
      "shader": {
        "owner": "app-shell-next",
        "source": "apps/app-shell-app/src/app/components/LaunchpadShader.tsx",
        "cssVar": "--launchpad-shader-color-core",
        "uniform": "u_colorCore",
        "glslType": "vec3",
        "range": [0, 1],
        "colorSpace": "srgb-normalized",
        "accessibilityRole": "decorative-background"
      }
    }
  }
}
```

Use this as the target shape for a future generated `shader.tokens.json` or `shader-token-registry.json`. The current hand-authored token descriptors should be treated as the migration step toward this shape.

## Guard Roadmap

- [x] Source audit for owned shader files: `bun run --cwd design_system/base check:shader-tokenization`.
- [x] Browser compile/link/pixel sanity for production shader surfaces: `bun run --cwd design_system/base check:shader-canvas`.
- [x] Add uniform descriptor coverage: fail when a production GLSL `uniform` lacks a token descriptor or exception.
- [x] Add value-range validation: fail when production shader token fallbacks fall outside token-defined ranges.
- [x] Add color-space validation: fail when a production color uniform lacks `srgb-normalized` or `linear` metadata.
- [x] Emit a machine-readable shader audit JSON beside `audit-latest.md` for dashboards and checklist rollups.
- [x] Add reduced-motion/static-frame and shader-disabled assertions to the browser guard instead of relying only on source search.
- [x] Add one combined optimization gate: `bun run --cwd design_system/base check:shader-optimization`.

## Future Refactor Backlog

- [ ] Generate runtime descriptors from token data. CSS-driven production effects should still read CSS custom properties into uniforms, but the uniform names, fallback triplets, number ranges, and exception metadata should be generated from one descriptor instead of hand-maintained in both docs and code.
- [ ] Promote hand-authored production shader descriptors into a shared typed helper so Launchpad and Workspace Loader stop duplicating token-read logic.
- [ ] Convert the CRM background preset matrix from a broad exception into named preset tokens if those variants become product-editable.
- [ ] Extract the duplicated animated 404 shader tokens into one shared module or document the App Shell and Sandbox copies as intentional forks.
- [ ] Move sandbox shader token objects toward small colocated `*.shader-tokens.ts` modules so future examples follow a consistent pattern.
- [x] Teach `check-shader-tokenization.mjs` to classify raw `vec3`/`vec4` counts by exception bucket instead of reporting only totals.
