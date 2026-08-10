# Kotlin Source Index — Report

> Companion report for [`KOTLIN_SOURCE_INDEX.md`](../../../knowledge-base/KOTLIN_SOURCE_INDEX.md).

## Purpose / what it catalogs
An auto-generated inventory of all 1,154 `.kt` files across the repo's 11 service modules (4,464 top-level declarations indexed), summarized by service-module file counts (App-Shell/app-shell largest at 460, customer-success smallest at 7) then broken out per module by Kotlin package, listing each file with its linked path and top-level declarations (classes/functions/objects, truncated with "+N" when long).

## Source of truth & refresh command
- **Refresh:** `bun run index:kotlin-source`
- **Check:** `bun run index:check`
- **Kind:** generated — explicitly named generator: `python3 scripts/gen-kotlin-index.py`, source set = git-tracked + untracked-non-ignored `*.kt` excluding `build/`, `generated/`, `node_modules/`, `.gradle/`, `.bun/`.

## Coverage & known gaps
Covers every service module with Kotlin source (App-Shell/app-shell, chat-gateway, project-management-service, crm-service, model-management, product-service, creative-service, game-service, legal-service, tech-service, customer-success-service) down to individual file/declaration granularity — this is the deepest and most mechanically-generated index in the batch, with an explicit, runnable regeneration command and file scoping rule stated up front. No obvious gaps observed in this pass; the file states its own generation method precisely enough to self-verify (re-run the script and diff).

## How to use it
Use to locate a Kotlin class/function/controller by name or package without grepping the whole `services/` tree, or to gauge per-service Kotlin footprint before a cross-cutting backend change. Grep for the class/file name rather than reading the whole file — it is large (1,154 files' worth of entries). Re-run `python3 scripts/gen-kotlin-index.py` after any Kotlin file add/move/rename before trusting counts, since this is the one index in the batch with a real, named, directly-runnable generator.
