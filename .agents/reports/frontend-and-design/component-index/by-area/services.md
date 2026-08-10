# Component index — `services`

_2 source files across 1 bucket(s); 2 catalogued entries._

[← master index](../INDEX.md)

---

<!-- bucket 0071 -->

#### services/App-Shell/model-management/webApp/src/app

### RootLayout
- **Path:** `services/App-Shell/model-management/webApp/src/app/layout.tsx`
- **Kind:** layout
- **Purpose:** Next.js root layout for the Model Management Viewer app; sets page metadata (title/description) and wraps children in a minimal `<html>`/`<body>` shell.
- **Props:** `{ children: ReactNode }`
- **Variants/State:** —
- **Uses:** —

### ModelManagementWebAppPage
- **Path:** `services/App-Shell/model-management/webApp/src/app/page.tsx`
- **Kind:** page-level
- **Purpose:** Static-viewer landing page linking out to generated HTML analysis viewers (GraphViewer, SchemaInputCrmSchemaGraph, declared-schema-report); forces dynamic rendering to avoid a static-export React `useContext` bug.
- **Props:** `none`
- **Variants/State:** —
- **Uses:** —
