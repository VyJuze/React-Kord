# AGENTS.md

Guidance for agentic coding tools operating in this repository.

## 1) Repository Purpose

- Package: `react-kord`
- Type: React + TypeScript library (not an app)
- Goal: keyboard shortcut hooks and provider utilities
- Runtime dependency policy: zero runtime `dependencies`
- Allowed runtime peers: `react`, `react-dom` via `peerDependencies`
- Build output: `dist/index.js`, `dist/index.cjs`, `dist/index.d.ts`

## 2) Tech Stack

- TypeScript (strict mode)
- React 19 APIs
- Vite library mode
- Vitest + Testing Library + JSDOM
- Declaration bundling via `vite-plugin-dts`

## 3) Directory Layout

- `src/lib/*`: internal parsing/matching/normalization logic
- `src/hooks/*`: public hooks and related hook logic
- `src/context/*`: provider/context internals
- `src/test/*`: unit/integration tests
- `src/index.ts`: public API surface (only export approved symbols)
- `vite.config.ts`, `vitest.config.ts`, `tsconfig.json`: toolchain config

## 4) Setup Commands

- Install deps: `npm install`
- Clean install (CI-like): `npm ci`
- Check package scripts: `npm run`

## 5) Build / Typecheck / Test Commands

- Typecheck: `npm run typecheck`
- Full test run: `npm run test`
- Watch tests: `npm run test:watch`
- Build library: `npm run build`

Run these in this order before finishing a change:

1. `npm run typecheck`
2. `npm run test`
3. `npm run build`

## 6) Single-Test and Focused Test Commands (Important)

Run a single test file:

- `npm run test -- src/test/parser.test.ts`
- `npm run test -- src/test/useShortcut.test.tsx`

Run tests matching a name pattern:

- `npm run test -- -t "parses basic combos"`
- `npm run test -- -t "re-registers when keys change"`

Run tests in watch mode with filename filter:

- `npm run test:watch -- src/test/matcher.test.ts`

Notes:

- Vitest config includes only `src/test/**/*.test.ts(x)`.
- Test environment is `jsdom`.

## 7) Linting Status

- There is currently no ESLint/Prettier script configured.
- Treat `npm run typecheck` + `npm run test` as required quality gates.
- Follow formatting/style conventions already present in the codebase.

## 8) Import and Module Conventions

- Use ESM imports/exports only.
- Prefer explicit relative imports with `.ts/.tsx` inference (no extension in path).
- Import order pattern used in repo:
  1) framework imports (`react`)
  2) internal module imports
  3) type-only imports via `import type`
- Keep imports grouped and minimal; remove unused imports.
- Use `import type` for types where possible.

## 9) Formatting Conventions

- Use double quotes for strings.
- Use semicolons.
- Use trailing commas where multiline constructs exist.
- Keep line length reasonable; break long calls/JSX props across lines.
- Prefer concise object literals and early returns.
- Keep files ASCII unless an existing file already uses non-ASCII and it is necessary.

## 10) TypeScript Conventions

- Keep strict-mode compatibility; do not weaken `tsconfig` strictness.
- Avoid `any`; use precise types and narrowed unions.
- Exported APIs should have explicit parameter and return types.
- Use `interface` for shared object contracts in `src/types.ts`.
- Use `Record<string, T>` and `Set<string>` patterns where appropriate.
- Use `type` imports (`import type`) for compile-time-only symbols.
- Preserve declaration generation compatibility (`vite-plugin-dts`).

## 11) React / Hook Conventions

- Functional components and hooks only.
- Hook names must start with `use`.
- Keep hook effects deterministic and cleanup listeners on unmount.
- Avoid stale closures in event handlers; use `useRef` + layout/effect sync pattern.
- Re-register listeners only when required dependencies change.
- Support non-browser contexts where possible (`typeof window !== "undefined"`).
- Prefer optional behavior flags with safe defaults (`enabled`, `preventDefault`, `when`).

## 12) Naming Conventions

- `camelCase`: functions, variables, hook-local identifiers.
- `PascalCase`: React components, context types/interfaces.
- `UPPER_SNAKE_CASE`: constants that act as lookup tables or immutable sets.
- File names:
  - hooks: `useSomething.ts`
  - tests: `*.test.ts` / `*.test.tsx`
  - internal libs: descriptive lowercase names (`parser.ts`, `matcher.ts`)

## 13) Error Handling and Validation

- Validate public inputs early (e.g., parse functions).
- Throw `Error` with clear, actionable messages.
- Prefer descriptive error text over generic failures.
- For runtime event handling, fail closed (return early) instead of throwing.
- Never swallow errors that indicate broken contracts in core logic.

## 14) Testing Guidelines

- Add/modify tests alongside behavior changes.
- Keep tests near behavior domain in `src/test`.
- Use `describe/it/expect` from Vitest.
- Use Testing Library `render` + `fireEvent` for hook behavior tests.
- Verify both positive and negative cases.
- Prefer deterministic tests; avoid timing-dependent assumptions.
- Ensure cleanup between tests (already configured in `src/test/setup.ts`).

## 15) Public API Rules

- `src/index.ts` is the only public export surface.
- Do not export internal helpers unless explicitly required.
- Keep internal-only utilities (`parser`, `matcher`, `normalizer`, context internals) private.
- If adding a new public symbol, update:
  - `src/index.ts`
  - tests
  - README usage docs

## 16) Dependency and Packaging Rules

- Do not add runtime packages to `dependencies` unless explicitly requested.
- Keep React packages in `peerDependencies` (+ dev for local test/build).
- Ensure build keeps React externalized (configured in `vite.config.ts`).
- Do not commit generated artifacts unless explicitly requested by the user.

## 17) Config / Rules Files Check

At time of writing, no extra agent-rule files were found:

- `.cursor/rules/` → not present
- `.cursorrules` → not present
- `.github/copilot-instructions.md` → not present

If these files are added later, agents must treat them as higher-priority repo instructions and update this document accordingly.

## 18) Change Workflow for Agents

1. Read relevant files first (`src/types.ts`, affected hook/lib/test).
2. Make minimal, focused edits.
3. Run `npm run typecheck` after each meaningful step.
4. Run targeted test(s), then full `npm run test`.
5. Run `npm run build` before finalizing.
6. Summarize what changed and why; include file paths.

## 19) Common Pitfalls

- Forgetting to clean up event listeners in hooks.
- Recomputing parsed shortcut on every keydown instead of memoizing.
- Breaking strict typings with loose refs/events.
- Exporting internal modules from `src/index.ts`.
- Adding runtime dependencies accidentally.

## 20) Definition of Ready-to-Merge

- Typecheck passes.
- Tests pass.
- Build passes and declaration file emits.
- Public API unchanged unless intentionally updated.
- README updated if behavior/API changed.
