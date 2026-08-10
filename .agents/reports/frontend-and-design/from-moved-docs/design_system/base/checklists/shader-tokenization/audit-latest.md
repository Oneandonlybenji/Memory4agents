# Shader Tokenization Audit

Generated: 2026-06-15T15:54:15.565Z

| Status | Scope | Source | Production | Uniforms | Visual Tokens | Runtime | Exceptions | Raw vec3 | Raw vec4 | Raw Buckets | Notes |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| [x] | Shared App Shell | [libraries/platform/app-shell/src/components/workspace-loader-bar.tsx](<../../../../libraries/platform/app-shell/src/components/workspace-loader-bar.tsx>) | yes | 11 | 9 | 2 | 0 | 0 | 0 | none | token markers and uniform descriptors present |
| [x] | App Shell Launchpad | [apps/app-shell-app/src/app/components/LaunchpadShader.tsx](<../../../../apps/app-shell-app/src/app/components/LaunchpadShader.tsx>) | yes | 14 | 11 | 4 | 0 | 0 | 0 | none | token markers and uniform descriptors present |
| [x] | CRM Loader | [apps/crm-app/src/app/index.html](<../../../../apps/crm-app/src/app/index.html>) | yes | 6 | 3 | 2 | 2 | 50 | 46 | intentional-app-local-default: The standalone CRM ember background preset matrix is documented as a shader-token exception until it becomes product-editable. | token markers and uniform descriptors present |
| [x] | App Shell Animated 404 | [apps/app-shell-app/shell_pages/AnimatedNotFoundPage.tsx](<../../../../apps/app-shell-app/shell_pages/AnimatedNotFoundPage.tsx>) | yes | 11 | 8 | 3 | 0 | 0 | 0 | none | token markers and uniform descriptors present |
| [x] | Sandbox Animated 404 | [apps/app-shell-app/src/sandbox/src/pages/core/AnimatedNotFoundPage.tsx](<../../../../apps/app-shell-app/src/sandbox/src/pages/core/AnimatedNotFoundPage.tsx>) | no | 11 | 8 | 3 | 0 | 0 | 0 | none | token markers and uniform descriptors present |
| [x] | Grainy Gradient | [apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/GrainyGradient.tsx](<../../../../apps/creative-app/roadmap/editor-workbench/Animated Gradient Video Generator (Community)/src/app/components/GrainyGradient.tsx>) | no | 16 | 9 | 7 | 0 | 9 | 5 | algorithmic-constant: Simplex-noise/hash vectors and loop constants define the noise algorithm, not reusable design choices. | token markers and uniform descriptors present |
| [x] | ASCII and Dither | [apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/shaders.ts](<../../../../apps/creative-app/roadmap/editor-workbench/Razi's 3D ASCII & Dither Lab (Community)/src/app/utils/shaders.ts>) | no | 17 | 10 | 7 | 1 | 0 | 0 | none | token markers and uniform descriptors present |
| [x] | Flag Scene | [apps/game-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/FlagScene.tsx](<../../../../apps/game-app/game/game-interactive/Kibar_ Realistic Flag Simulation (Community)/src/app/components/FlagScene.tsx>) | no | 4 | 0 | 4 | 0 | 0 | 0 | none | token markers and uniform descriptors present |
| [x] | Rotor Marquee Material | [apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/webgl/materials/MeshMarqueeMaterial.js](<../../../../apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/webgl/materials/MeshMarqueeMaterial.js>) | no | 2 | 1 | 1 | 0 | 1 | 0 | algorithmic-constant: Remaining raw vectors are shader patch math and neutral grayscale helpers around tokenized material values. | token markers and uniform descriptors present |
| [x] | Rotor Display Material | [apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/webgl/materials/MeshDisplayMaterial.js](<../../../../apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/webgl/materials/MeshDisplayMaterial.js>) | no | 0 | 0 | 0 | 0 | 2 | 0 | algorithmic-constant: Remaining raw vectors are shader patch math and neutral grayscale helpers around tokenized material values. | token markers and uniform descriptors present |
| [x] | Rotor Marquee Strip | [apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/webgl/MarqueeStrip.jsx](<../../../../apps/game-app/game/game-interactive/Rotor_ Kinetic Cylindrical Gallery (Community)/src/app/components/webgl/MarqueeStrip.jsx>) | no | 0 | 0 | 0 | 0 | 0 | 0 | none | token markers and uniform descriptors present |

## Policy

- Production/shared shaders must expose token/config markers and cannot keep known raw brand-color symbols.
- Production/shared shader uniforms must be classified as visual token, runtime data, or documented exception.
- Shader token fallback values must remain inside their descriptor ranges.
- Production color uniforms must declare whether values are `srgb-normalized` or `linear`.
- Raw `vec3(...)` and `vec4(...)` counts are audit signals, not automatic failures; algorithmic constants and documented preset matrices are handled through the exception table.
- Sandbox/community shaders are warning-only until their token config patterns stabilize.
- Machine-readable output: [audit-latest.json](<audit-latest.json>)
