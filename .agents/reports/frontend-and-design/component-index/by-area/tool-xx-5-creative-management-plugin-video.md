# Component index — `tool/XX.&5. Creative Management - Plugin - Video`

_12 source files across 1 bucket(s); 12 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0120 -->

#### tool/XX.&5. Creative Management - Plugin - Video/app

### RootLayout
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Next.js root HTML layout for the DaVinci Resolve Asset Manager tool app; sets the page metadata title and imports global CSS.
- **Props:** `{ children: React.ReactNode }`
- **Variants/State:** —
- **Uses:** `../src/style/index.css`

### Page
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/app/page.tsx`
- **Kind:** page-level
- **Purpose:** Next.js route entry that force-dynamically renders the `NextApp` client wrapper.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `NextApp`

#### tool/XX.&5. Creative Management - Plugin - Video/src/app

### App
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/App.tsx`
- **Kind:** react
- **Purpose:** Top-level application shell for a "DaVinci Resolve Asset Manager" companion tool; manages projects, assets, swap configs, and naming conventions in localStorage, and renders a tabbed UI (Projects/Assets/Swap Configs/Resolve/Naming Rules/Help) that composes the feature components below.
- **Props:** `none` (default export function `App`)
- **Variants/State:** local state via `useLocalStorage` for `projects`, `selectedProjectId`, `namingConvention`; also exports TS interfaces `Project`, `Asset`, `SwapConfig`, `AssetSwap`, `NamingConvention`.
- **Uses:** `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent` (`@wa-aas/ui-kit/primitives`), lucide-react icons, `ProjectList`, `AssetLibrary`, `SwapConfigurator`, `NamingConventions`, `HelpInstructions`, `ResolveIntegration`, `useLocalStorage` hook.

### NextApp
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/NextApp.tsx`
- **Kind:** react
- **Purpose:** Client-boundary wrapper ("use client") that renders the plain `App` component inside Next.js.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** `App`

#### tool/XX.&5. Creative Management - Plugin - Video/src/app/components

### AssetLibrary
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/AssetLibrary.tsx`
- **Kind:** react
- **Purpose:** Manages and displays a project's creative assets (video/audio/graphics/text) in a searchable/filterable table, with an add-asset dialog that auto-generates file names from the naming convention.
- **Props:** `{ project: Project; namingConvention: NamingConvention; onAddAsset: (asset) => void; onUpdateAsset: (id, updates) => void; onDeleteAsset: (id) => void }`
- **Variants/State:** `isDialogOpen`, `searchTerm`, `filterType`, `newAsset` local state; per-asset-type icon/color maps.
- **Uses:** `Button`, `Card*`, `Dialog*`, `Input`, `Label`, `Select*`, `Badge`, `Table*` (`@wa-aas/ui-kit/primitives`), lucide-react icons, `buildExportNameFromAsset` from `../lib/asset-naming`.

### DataManagement
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/DataManagement.tsx`
- **Kind:** react
- **Purpose:** Provides export/import/reset controls for all app data (JSON backup export, per-project export, DaVinci Resolve swap-script export) plus a reset-confirmation dialog.
- **Props:** `{ projects: Project[] }`
- **Variants/State:** `importStatus` ('idle'|'success'|'error'), `resolveExportStatus`, `isResetDialogOpen`, file input ref.
- **Uses:** `Button`, `Card*`, `Dialog*`, `Alert`/`AlertDescription` (`@wa-aas/ui-kit/primitives`), lucide-react icons, `exportAllData`/`importAllData`/`clearAllStorage` from `../hooks/useLocalStorage`, `generateResolveSwapScript` from `../lib/resolveScript`.

### HelpInstructions
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/HelpInstructions.tsx`
- **Kind:** react
- **Purpose:** Renders an in-app help/documentation panel (workflow guide, features, data management tab) explaining how to use the tool alongside DaVinci Resolve.
- **Props:** `none`
- **Variants/State:** tabbed content via `Tabs` (`workflow` | `features` | `data`); reads `projects` from `useLocalStorage`.
- **Uses:** `Card*`, `Tabs*`, `Alert*`, `Badge` (`@wa-aas/ui-kit/primitives`), lucide-react icons, `DataManagement`, `useLocalStorage`.

### NamingConventions
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/NamingConventions.tsx`
- **Kind:** react
- **Purpose:** UI for viewing/editing the file-naming convention pattern/separator and showing best-practice examples for asset naming.
- **Props:** `{ convention: NamingConvention; onUpdateConvention: (convention) => void }`
- **Variants/State:** local editable form state derived from `convention`; static `bestPractices` list.
- **Uses:** `Button`, `Card*`, `Input`, `Label`, `Badge` (`@wa-aas/ui-kit/primitives`), lucide-react icons.

### ProjectList
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/ProjectList.tsx`
- **Kind:** react
- **Purpose:** Lists projects as cards, supports creating a new project (dialog form) and importing a project from JSON, with selection/delete actions.
- **Props:** `{ projects: Project[]; selectedProjectId: string | null; onSelectProject: (id) => void; onAddProject: (project) => void; onUpdateProject: (id, updates) => void; onDeleteProject: (id) => void }`
- **Variants/State:** `isDialogOpen`, `isImportDialogOpen`, `newProject`, `importError`.
- **Uses:** `Button`, `Card*`, `Dialog*`, `Input`, `Label`, `Textarea`, `Badge`, `Alert*` (`@wa-aas/ui-kit/primitives`), lucide-react icons.

### ResolveIntegration
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/ResolveIntegration.tsx`
- **Kind:** react
- **Purpose:** Largest feature panel; generates/copies DaVinci Resolve Python scripts (swap, dump, rename), parses/merges Resolve media dumps, and summarizes project swap status/duplicates.
- **Props:** `{ project: Project; onApplyAssets: (assets) => void }` (per `ResolveIntegrationProps`, truncated read)
- **Variants/State:** collapsible sections (`ChevronDown`/`Up`), copy-confirmation state, uses `useMemo`/`useRef`/`useState` extensively; `ResolveSwapStrategy` variants.
- **Uses:** `Button`, `Card*`, `Alert*`, `Badge` (`@wa-aas/ui-kit/primitives`), lucide-react icons, `generateResolveSwapScript`, `generateResolveDumpScript`, `generateResolveRenameScript`, `summarizeProjectSwaps`, `buildRenameEntries`, `findDuplicateFileNames`, `parseResolveDump`, `mergeResolveDump` from `../lib/resolveScript`.

### SwapConfigurator
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/SwapConfigurator.tsx`
- **Kind:** react
- **Purpose:** Lets users define and manage asset "swap configs" (original→replacement asset pairs) per project via an accordion list and a creation dialog.
- **Props:** `{ project: Project; onAddSwapConfig: (config) => void; onUpdateSwapConfig: (id, updates) => void; onDeleteSwapConfig: (id) => void }`
- **Variants/State:** `isDialogOpen`, `newConfig`, `currentSwap` local state.
- **Uses:** `Button`, `Card*`, `Dialog*`, `Input`, `Label`, `Textarea`, `Select*`, `Badge`, `Accordion*` (`@wa-aas/ui-kit/primitives`), lucide-react icons.

### ImageWithFallback
- **Path:** `tool/XX.&5. Creative Management - Plugin - Video/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Renders an `<img>` that falls back to an inline base64 placeholder SVG when the source fails to load.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` boolean state toggled on `onError`.
- **Uses:** —
