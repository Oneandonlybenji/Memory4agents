# Workflow Builder Architecture Proposal

## Executive Summary

The current CRM workflow builder is already trending toward a schema-driven editor, but it is still a mixed system:

- domain metadata, editor config, analytics display rules, and layout constants are partly declarative
- interaction logic, rendering logic, and editor state are still heavily coupled inside one React component
- the DOM tree is carrying responsibilities that would be better handled by a graph scene model

My recommendation is:

1. Keep the workflow builder conceptually schema-driven.
2. Move state ownership to RxJS view models and services.
3. Separate domain, editor engine, and renderer.
4. Treat rendering as an adapter so the builder can be rendered by React DOM today, canvas/SVG later, or Solid if desired.
5. Prefer a canvas-first or graph-surface-first rendering model for the main builder surface.

If I had to pick one major direction, I would prioritize a canvas/graph-surface architecture over switching from React to Solid. Solid could help with fine-grained reactivity, but the bigger payoff comes from decoupling the graph engine from the DOM-heavy component architecture.

## What The Current Builder Is Telling Us

The current implementation already exposes the right seams:

- step and trigger catalogs are config-driven
- field options and default config are metadata-driven
- analytics labels and behavior are metadata-driven
- the builder has a meaningful domain model already

That is good. It means the builder is not fundamentally the wrong shape. It is just carrying too much responsibility in one place.

Today, `WorkflowBuilder/WorkflowBuilder.tsx` effectively owns:

- domain interpretation
- editor state
- graph layout
- drag/drop interaction
- zoom/pan state
- node rendering
- analytics rendering
- field editor rendering
- config lookup

That is the core problem.

## Recommended Architectural Direction

### Preferred Target

A layered architecture with:

- RxJS-owned application/editor state
- class-based view models and services
- configuration-driven editor schema
- renderer adapters
- dependency injection boundaries
- design tokens and theming
- a scene graph for the editable workflow surface

### Renderer Recommendation

For the graph surface itself:

- prefer a canvas or canvas/SVG hybrid renderer
- keep forms, popovers, inspectors, and menus in normal DOM

This gives you:

- cheaper pan/zoom/connector rendering
- clearer hit-testing model
- easier separation between scene state and UI chrome
- better scalability as workflows become larger

## Proposed Layering

```mermaid
flowchart TD
    A[Workflow Domain Models] --> B[Workflow Schema Registry]
    B --> C[Workflow Engine Services]
    C --> D[RxJS View Models]
    D --> E[Renderer Adapter]
    E --> F[Canvas Graph Surface]
    E --> G[Inspector / Panels / Toolbars]
    H[Theme Tokens] --> E
    I[Infrastructure Ports] --> C
```

## Layer Responsibilities

### 1. Domain Layer

Owns the backend-compatible models only.

Examples:

- workflow definition
- trigger definition
- node definition
- edge definition
- condition groups
- step payloads
- execution analytics

This layer should not know about:

- React
- canvas
- icons
- drag state
- layout coordinates used only by the UI

Suggested rule:

- if the backend could persist it, it belongs in the domain layer

### 2. Schema Layer

Owns declarative metadata that describes how domain objects are edited and displayed.

Examples:

- node type registry
- trigger registry
- inspector field schema
- label builders
- icon ids
- palette grouping
- analytics metric descriptors
- default step payload factories
- validation descriptors

This is where your current config approach should evolve.

Suggested interface:

```ts
export interface WorkflowNodeSchema {
  type: string;
  label: string;
  category: string;
  iconId: string;
  defaultFactory: () => Record<string, unknown>;
  inspector: InspectorFieldSchema[];
  analytics?: AnalyticsMetricSchema[];
  layout?: Partial<NodeLayoutHints>;
}
```

Important point:

- the schema should describe the UI
- the schema should not render the UI

### 3. Engine Layer

Owns domain behavior and graph logic.

Examples:

- add/remove/move node
- connect/disconnect nodes
- branch validation
- graph normalization
- undo/redo
- selection semantics
- clipboard behavior
- import/export
- layout calculation
- analytics shaping

This should be pure TypeScript plus injected services.

Suggested services:

- `WorkflowGraphService`
- `WorkflowLayoutService`
- `WorkflowValidationService`
- `WorkflowClipboardService`
- `WorkflowSerializationService`
- `WorkflowAnalyticsService`

### 4. RxJS View Model Layer

This is where your preferences fit best.

State should primarily live in view-model classes backed by `BehaviorSubject`, `Subject`, and derived observables.

Examples:

- `WorkflowBuilderViewModel`
- `CanvasViewportViewModel`
- `InspectorViewModel`
- `PaletteViewModel`
- `WorkflowSelectionViewModel`

Suggested shape:

```ts
export class WorkflowBuilderViewModel {
  readonly workflow$ = new BehaviorSubject<WorkflowDefinition>(initialWorkflow);
  readonly selection$ = new BehaviorSubject<SelectionState>({ kind: "none" });
  readonly viewport$ = new BehaviorSubject<ViewportState>(DEFAULT_VIEWPORT);
  readonly graphState$: Observable<GraphState>;
  readonly inspectorState$: Observable<InspectorState>;
  readonly commands$: Subject<WorkflowCommand>;

  constructor(
    private readonly graphService: WorkflowGraphService,
    private readonly layoutService: WorkflowLayoutService,
    private readonly validationService: WorkflowValidationService,
  ) {
    this.graphState$ = combineLatest([
      this.workflow$,
      this.selection$,
      this.viewport$,
    ]).pipe(
      map(([workflow, selection, viewport]) =>
        this.layoutService.buildGraphState(workflow, selection, viewport),
      ),
      shareReplay({ bufferSize: 1, refCount: true }),
    );
  }
}
```

Why this fits your preferences:

- state is RxJS-owned
- React becomes a subscriber, not the state container
- derived state is explicit and testable
- internals can be reused by another renderer

## Rendering Strategy

### Strong Recommendation

Split rendering into two different surfaces:

1. Graph surface
2. Editor chrome

Graph surface:

- nodes
- connectors
- add buttons
- branch lanes
- selection outlines
- hover affordances
- drag previews

Editor chrome:

- toolbars
- breadcrumbs
- side inspector
- configuration forms
- model pickers
- analytics drawers
- command palette

### Renderer Adapter

Introduce a renderer adapter boundary:

```ts
export interface WorkflowRendererAdapter {
  mountGraphSurface(container: HTMLElement, vm: WorkflowBuilderViewModel): RendererHandle;
}
```

Possible implementations:

- `ReactDomWorkflowRenderer`
- `CanvasWorkflowRenderer`
- `SvgWorkflowRenderer`
- later: `SolidWorkflowRenderer`

This is the key to making the view swappable.

## Why Canvas Wins Over Solid As The First Move

Solid would help with:

- finer-grained subscriptions
- less component churn
- simpler derived UI state in some places

But it would not solve:

- graph rendering cost
- connector redraw complexity
- hit-testing complexity
- zoom/pan composition issues
- too much DOM in the graph surface

Canvas or a graph-surface architecture does solve those.

So the practical order is:

1. decouple engine/state from React
2. introduce renderer adapter
3. move graph surface to canvas or canvas/SVG
4. optionally evaluate Solid later for the DOM shell

## Dependency Injection Structure

This builder is a good candidate for explicit composition roots.

```mermaid
flowchart LR
    A[Composition Root] --> B[Config Registry]
    A --> C[Theme Token Provider]
    A --> D[Workflow Services]
    A --> E[View Models]
    A --> F[Renderer Adapter]
```

Suggested ports:

- `WorkflowSchemaRegistry`
- `WorkflowIconRegistry`
- `WorkflowThemeTokens`
- `WorkflowAnalyticsProvider`
- `WorkflowPersistencePort`
- `WorkflowExecutionPort`
- `WorkflowClipboardPort`
- `WorkflowCommandBus`

This makes it easy to swap:

- backend implementations
- schema registries
- renderer implementations
- theme packs

## Theme And Design Token Direction

Do not let the builder renderer encode raw colors or spacing.

Instead:

```ts
export interface WorkflowThemeTokens {
  canvasBackground: string;
  gridMinor: string;
  gridMajor: string;
  nodeRadius: number;
  nodePaddingX: number;
  connectorDefault: string;
  connectorSuccess: string;
  connectorWarning: string;
  categoryColors: Record<string, CategoryTokenSet>;
}
```

The schema can refer to semantic tokens:

- `category: "communication"`
- `tone: "warning"`
- `status: "selected"`

The renderer resolves them into actual paint instructions.

That gives you:

- theme swapping
- rebranding without engine changes
- cleaner renderer logic

## Suggested Module Structure

```text
apps/crm-tool/src/app/workflow-builder/
  domain/
    models/
    commands/
    events/
    validation/
  schema/
    registry/
    node-schemas/
    trigger-schemas/
    inspector-schemas/
  engine/
    WorkflowGraphService.ts
    WorkflowLayoutService.ts
    WorkflowValidationService.ts
    WorkflowAnalyticsService.ts
  view-models/
    WorkflowBuilderViewModel.ts
    WorkflowCanvasViewModel.ts
    WorkflowInspectorViewModel.ts
    WorkflowPaletteViewModel.ts
  renderers/
    contracts/
      WorkflowRendererAdapter.ts
    canvas/
      CanvasWorkflowRenderer.ts
      CanvasSceneMapper.ts
    react-dom/
      WorkflowBuilderShell.tsx
      WorkflowInspectorView.tsx
  theme/
    tokens.ts
    dark-theme.ts
  infrastructure/
    persistence/
    analytics/
    clipboard/
  composition/
    createWorkflowBuilder.ts
```

## Scene Model Proposal

The renderer should not consume raw workflows directly.

It should consume a derived scene model:

```ts
export interface WorkflowScene {
  viewport: ViewportState;
  nodes: SceneNode[];
  edges: SceneEdge[];
  overlays: SceneOverlay[];
  hitZones: HitZone[];
}
```

That gives you a stable contract between engine and renderer.

The renderer only paints.

The engine/view model decides:

- what exists
- what is selected
- what is hovered
- what is valid
- where everything goes

## RxJS Event Model

I would strongly avoid sprinkling imperative callbacks through the renderer tree.

Instead, use command/event streams.

```mermaid
sequenceDiagram
    participant UI as Renderer
    participant VM as ViewModel
    participant ENG as Graph Service

    UI->>VM: command$.next(AddNodeAfterSelection)
    VM->>ENG: apply(command, currentWorkflow)
    ENG-->>VM: updatedWorkflow
    VM-->>UI: scene$
```

Useful streams:

- `command$`
- `workflow$`
- `selection$`
- `viewport$`
- `scene$`
- `inspectorState$`
- `validation$`
- `analyticsState$`
- `toast$`
- `shortcut$`

This is a clean fit for:

- undo/redo
- autosave
- collaboration later
- command logging

## State Ownership Rules

Recommended rule of thumb:

- engine state: RxJS view models
- ephemeral renderer-only state: local to renderer if it is truly visual
- no business state in React context
- no domain state in React component trees

Examples of renderer-local state that are acceptable:

- temporary hover pixel position
- local pointer capture bookkeeping
- a transient animation frame handle

Examples that should not live in React state:

- selected node
- current workflow graph
- viewport zoom/pan
- undo stack
- active inspector tab
- analytics filter preferences

## Migration Strategy

Do not rewrite this all at once.

### Phase 1

Extract the engine and view model behind the current React UI.

Goals:

- move graph/layout logic out of component
- move selection/viewport/history into RxJS view models
- keep current DOM renderer temporarily

### Phase 2

Introduce a scene model and renderer adapter.

Goals:

- current React renderer consumes `scene$`
- inspector consumes `inspectorState$`
- command streams replace callback webs

### Phase 3

Replace graph surface with canvas or canvas/SVG hybrid.

Goals:

- DOM kept only for forms, tooltips, popovers
- graph surface becomes renderer-driven

### Phase 4

Optional backend-driven schema and catalog delivery.

Goals:

- server-supplied node catalogs
- server-supplied inspector metadata
- tighter alignment between backend capabilities and editor affordances

## Concrete Recommendation

If this builder is going to matter long-term, I would build toward this stack:

- domain and engine: TypeScript
- state orchestration: RxJS
- composition and DI: explicit factory/composition root
- renderer shell: React is fine
- graph surface: canvas or canvas/SVG hybrid
- inspector/forms: DOM
- theming: token-driven
- schema: configuration-based and backend-shape-friendly

## Final Take

The current workflow builder is not far from a better architecture conceptually. It already wants to be:

- schema-driven
- model-driven
- metadata-driven

What it lacks is separation.

The best next move is not a framework rewrite. It is:

1. extract engine and state into RxJS view models
2. introduce a renderer boundary
3. move the graph surface to a scene-based renderer

If that is done well, the UI shell can be swapped later with much less pain.
