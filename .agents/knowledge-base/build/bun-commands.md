# Bun CLI Commands Research

Researched: 2026-05-22  
Local cross-check: `bun --version` returned `1.3.14`.

This file summarizes Bun's current top-level CLI commands and package-manager utility subcommands. Sources were the official Bun docs index and command pages, plus local `bun --help`, `bun install --help`, `bun test --help`, `bun build --help`, and `bun pm --help`.

## Command Map

| Command | Alias / related form | Purpose | Common use |
| --- | --- | --- | --- |
| `bun <file>` | `bun ./script.ts` | Execute JavaScript, TypeScript, JSX, TSX, or supported shell files with Bun's runtime. | `bun ./src/server.ts` |
| `bun run` | `bun <script>` when no built-in command conflicts | Execute a source file, a `package.json` script, or an executable package. | `bun run dev` |
| `bun test` | None | Run Bun's built-in Jest-compatible test runner. | `bun test --coverage` |
| `bun x` | `bunx` | Execute an npm package binary, installing it if needed. | `bun x prettier --check .` |
| `bun repl` | None | Start an interactive JavaScript/TypeScript REPL. | `bun repl` |
| `bun exec` | None | Run a shell script directly with Bun. | `bun exec 'echo $BUN_VERSION'` |
| `bun install` | `bun i` | Install project dependencies and write/update `bun.lock`. | `bun install --frozen-lockfile` |
| `bun add` | `bun a` | Add dependencies to `package.json` and install them. | `bun add zod` |
| `bun remove` | `bun rm` | Remove dependencies from `package.json` and update install state. | `bun remove left-pad` |
| `bun update` | None | Update dependencies, optionally interactively or beyond current semver ranges. | `bun update --interactive` |
| `bun audit` | None | Check installed packages for known vulnerabilities. | `bun audit` |
| `bun outdated` | None | Show dependencies with newer available versions. | `bun outdated` |
| `bun link` | None | Register or link a local package for development. | `bun link ../my-package` |
| `bun unlink` | None | Unregister a local package link. | `bun unlink` |
| `bun publish` | None | Pack and publish a package to an npm registry. | `bun publish --access public` |
| `bun patch` | `bun patch-commit` for pnpm compatibility | Prepare and commit persistent patches against dependencies in `node_modules`. | `bun patch react`; `bun patch --commit react` |
| `bun pm` | Some utilities also have top-level aliases | Run package-manager utility subcommands. | `bun pm cache` |
| `bun info` | Related to `bun pm view` | Show package metadata from the npm registry. | `bun info hono` |
| `bun why` | Related to `bun pm why` | Explain why a package is installed. | `bun why react` |
| `bun build` | None | Bundle or transpile TypeScript, JavaScript, JSX, CSS, and related assets. | `bun build ./src/index.ts --outdir dist` |
| `bun init` | None | Scaffold an empty Bun project from built-in templates. | `bun init --react=tailwind` |
| `bun create` | `bun c` | Create a project from a template, GitHub repo, local template, or `create-*` package. | `bun create vite my-app` |
| `bun upgrade` | None | Upgrade the Bun CLI itself. | `bun upgrade` |
| `bun feedback` | None | Send files or feedback to the Bun team. | `bun feedback ./repro.ts` |
| `bun list` | `bun pm ls` | List dependencies from the current lockfile. | `bun list --all` |

## Runtime And Script Commands

### `bun <file>`

Runs a supported file directly through Bun's runtime. This is the quickest form for local scripts and servers, and it supports TypeScript and JSX without a separate transpilation step.

Use it for:

- Single-file scripts.
- Local development servers.
- `.sh` files that should run with Bun Shell.

### `bun run`

Runs a file, `package.json` script, or package executable. In package-script mode, Bun can also run workspace scripts with `--filter`, `--workspaces`, `--parallel`, or `--sequential`.

Useful flags:

- `--filter` / `-F`: run scripts in matching workspaces.
- `--workspaces`: run a script in all workspaces.
- `--parallel`: run multiple scripts concurrently.
- `--sequential`: run multiple scripts in order.
- `--if-present`: do not fail when the script or entrypoint is missing.
- `--bun` / `-b`: force a script or package to run under Bun's runtime instead of Node.
- `--shell=bun|system`: choose the package-script shell.

### `bun exec`

Runs shell scripts directly with Bun Shell. Prefer this when the intent is a shell command rather than a JavaScript entrypoint.

### `bun repl`

Starts Bun's interactive REPL. It supports TypeScript, JSX, top-level `await`, persistent history, and REPL commands like `.help`, `.exit`, `.load`, `.save`, and `.editor`.

## Test Command

### `bun test`

Runs Bun's built-in test runner. It is Jest-compatible at the API level for common test patterns and supports TypeScript, JSX, mocks, snapshots, lifecycle hooks, watch mode, coverage, reporters, sharding, isolation, and parallel workers.

Useful flags:

- `--watch`: rerun tests on file changes.
- `--timeout=<ms>`: set per-test timeout.
- `--update-snapshots` / `-u`: update snapshots.
- `--rerun-each=<n>`: rerun each test file multiple times.
- `--retry=<n>`: retry failed tests.
- `--only`: run only focused tests.
- `--pass-with-no-tests`: return success if no tests match.
- `--coverage`: generate coverage.
- `--coverage-reporter=<text|lcov>`: choose coverage reporters.
- `--test-name-pattern=<regex>` / `-t`: filter tests by name.
- `--reporter=<junit|dots>` and `--reporter-outfile=<path>`: machine-readable reporting.
- `--changed[=<ref>]`: run tests affected by git changes.
- `--isolate`: run each file in a fresh global object.
- `--parallel=<n>`: run test files in worker processes.
- `--shard=<i/n>`: split tests for CI.

## Package Manager Commands

### `bun install`

Installs dependencies for the current project. Bun writes `bun.lock`, supports workspaces, supports npm-compatible registry settings, and does not run arbitrary dependency lifecycle scripts unless dependencies are trusted.

Common flags:

- `--frozen-lockfile`: require `package.json` and `bun.lock` to agree.
- `--production` / `-p`: skip dev dependencies.
- `--omit=<dev|optional|peer>`: omit dependency classes.
- `--lockfile-only`: update lockfile without installing packages.
- `--linker=<isolated|hoisted>`: choose node_modules layout.
- `--filter=<pattern>`: install matching workspaces.
- `--dry-run`: show what would happen.
- `--ignore-scripts`: skip project lifecycle scripts.
- `--trust`: add dependencies to `trustedDependencies`.
- `--minimum-release-age=<seconds>`: avoid very recent package releases.

### `bun add`

Adds dependencies and updates install state.

Common flags:

- `--dev` / `-d` / `-D`: add to `devDependencies`.
- `--optional`: add to `optionalDependencies`.
- `--peer`: add to `peerDependencies`.
- `--exact` / `-E`: pin the resolved version exactly.
- `--global` / `-g`: install a global package.
- `--trust`: allow lifecycle scripts for the added package.
- `--only-missing`: only add packages not already present.

### `bun remove`

Removes dependencies from `package.json` and updates the lockfile/install state. Alias: `bun rm`.

### `bun update`

Updates dependencies. By default, updates stay within package.json version ranges. Use `--latest` to move past the existing range. Use `--interactive` / `-i` for a selectable update UI, and `--recursive` / `-r` with interactive mode for workspaces.

### `bun audit`

Checks installed packages for known security advisories. Use this before dependency upgrades or release work.

### `bun outdated`

Displays dependencies with available newer versions, including current, update, and latest columns.

### `bun link` / `bun unlink`

Registers a local package globally or links a registered local package into another project. `bun unlink` unregisters a local package link from the package root.

### `bun publish`

Packs and publishes a package to the configured npm registry. It respects `.npmrc`, `bunfig.toml`, and `NPM_CONFIG_TOKEN`, and supports OTP/auth flags for accounts with 2FA.

### `bun patch`

Creates persistent patches for dependencies. The flow is:

1. `bun patch <pkg>` to prepare a safe editable copy.
2. Edit the dependency under `node_modules`.
3. `bun patch --commit <pkg-or-path>` to write a patch file and update package metadata.

`bun patch-commit <pkg>` exists as a compatibility alias.

### `bun info`

Displays metadata for a package from the npm registry.

### `bun why`

Explains why a package is installed by walking the dependency tree.

## `bun pm` Utilities

| Command | Purpose |
| --- | --- |
| `bun pm scan` | Scan packages in the lockfile for security vulnerabilities. |
| `bun pm pack` | Create a publish-style tarball for the current workspace. |
| `bun pm bin` | Print the local `node_modules/.bin` path; use `-g` for global bin path. |
| `bun pm ls` | List installed dependencies from the lockfile. Alias: `bun list`. |
| `bun pm why <pkg>` | Show the dependency tree explaining why a package is installed. |
| `bun pm whoami` | Print the current npm username from configured credentials. |
| `bun pm view <name[@version]>` | View package metadata; Bun recommends `bun info` instead. |
| `bun pm version [increment]` | Bump package version and, by default, create a git commit/tag. |
| `bun pm pkg get` | Read values from `package.json`. |
| `bun pm pkg set` | Set values in `package.json`. |
| `bun pm pkg delete` | Delete values from `package.json`. |
| `bun pm pkg fix` | Auto-correct common `package.json` issues. |
| `bun pm hash` | Generate and print the current lockfile hash. |
| `bun pm hash-string` | Print the string used to hash the lockfile. |
| `bun pm hash-print` | Print the hash stored in the current lockfile. |
| `bun pm cache` | Print Bun's package cache path. |
| `bun pm cache rm` | Clear Bun's package cache. |
| `bun pm migrate` | Migrate another package manager's lockfile without installing. |
| `bun pm untrusted` | List dependencies with blocked lifecycle scripts. |
| `bun pm trust <names...>` | Run scripts for selected untrusted dependencies and add them to `trustedDependencies`. |
| `bun pm trust --all` | Trust all currently untrusted dependencies. |
| `bun pm default-trusted` | Print Bun's default trusted dependency list. |

## Bundler Command

### `bun build`

Bundles or transpiles code. It supports browser, Bun, and Node targets; ESM, CJS, and IIFE output formats; code splitting; source maps; minification; externals; and standalone executables.

Common flags:

- `--target=<browser|bun|node>`: set runtime target.
- `--outdir=<dir>` / `--outfile=<file>`: choose output path.
- `--sourcemap=<linked|inline|external|none>`: generate source maps.
- `--format=<esm|cjs|iife>`: choose module format.
- `--splitting`: enable code splitting.
- `--external=<pkg>` / `-e`: leave packages out of the bundle.
- `--packages=<bundle|external>`: bundle or externalize dependencies.
- `--no-bundle`: transpile only.
- `--minify`, `--minify-syntax`, `--minify-whitespace`, `--minify-identifiers`: minification controls.
- `--compile`: produce a standalone executable.
- `--bytecode`: use bytecode cache.
- `--metafile=<path>` / `--metafile-md=<path>`: write build metadata.
- `--env=<mode-or-prefix>`: inline environment variables.
- `--watch`: rebuild on changes.

## Project Creation Commands

### `bun init`

Scaffolds a Bun project in the current folder or a target folder. It can create blank, React, library, Tailwind, or shadcn-flavored React projects depending on flags.

Common flags:

- `--yes` / `-y`: accept defaults.
- `--minimal` / `-m`: only initialize type definitions.
- `--react`, `--react=tailwind`, `--react=shadcn`: choose React templates.
- `--cwd=<path>`: initialize as if run from a different directory.

### `bun create`

Creates a new project from a template source. It supports Bun templates, `create-*` npm packages, GitHub repos, and local templates.

Common examples:

- `bun create react my-app`
- `bun create vite my-app`
- `bun create github:user/repo my-app`

## Maintenance And Meta Commands

### `bun upgrade`

Upgrades the Bun CLI. On systems installed through package managers such as Homebrew or Scoop, prefer the package manager's update command if the official install method says to avoid conflicts.

### `bun feedback`

Submits feedback or files to the Bun team. Use it for reproductions or issue-reporting workflows, not normal project automation.

### Version and help flags

- `bun --version` / `bun -v`: print version.
- `bun --revision`: print version with revision.
- `bun --help` / `bun -h`: print top-level help.
- `bun <command> --help`: print command-specific help.

## Global Runtime Flags Worth Knowing

These can apply to runtime/script execution and sometimes overlap with command-specific options:

- `--watch`: restart on file changes.
- `--hot`: enable hot reload.
- `--preload`, `--require`, `--import`: load modules before the entrypoint.
- `--inspect`, `--inspect-wait`, `--inspect-brk`: debugger modes.
- `--env-file=<path>` / `--no-env-file`: control env-file loading.
- `--cwd=<path>`: set working directory for resolution.
- `--config=<path>` / `-c`: use a specific `bunfig.toml`.
- `--no-install`, `--install=<auto|fallback|force>`, `-i`: control runtime auto-install.
- `--prefer-offline` / `--prefer-latest`: influence runtime package resolution.
- `--use-system-ca`, `--use-openssl-ca`, `--use-bundled-ca`: certificate authority selection.
- `--unhandled-rejections=<strict|throw|warn|none|warn-with-error-code>`: rejection behavior.

## Sources

- Bun docs index: https://bun.com/docs/llms.txt
- Bun overview: https://bun.com/docs
- Runtime / `bun run`: https://bun.com/docs/cli/run
- `bunx` / `bun x`: https://bun.com/docs/pm/bunx
- Test runner: https://bun.com/docs/test
- Bundler / `bun build`: https://bun.com/docs/bundler
- `bun install`: https://bun.com/docs/pm/cli/install
- `bun add`: https://bun.com/docs/pm/cli/add
- `bun update`: https://bun.com/docs/pm/cli/update
- `bun patch`: https://bun.com/docs/pm/cli/patch
- `bun link` / `bun unlink`: https://bun.com/docs/pm/cli/link
- `bun publish`: https://bun.com/docs/pm/cli/publish
- `bun pm`: https://bun.com/docs/pm/cli/pm
- `bun init`: https://bun.com/docs/runtime/templating/init
- `bun create`: https://bun.com/docs/runtime/templating/create
- REPL: https://bun.com/docs/runtime/repl
- Bun Shell / shell scripts: https://bun.com/docs/runtime/shell
- Upgrade guide: https://bun.com/docs/guides/util/upgrade
