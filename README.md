# UVSE Design Tokens

**Package:** `@uvse/design-tokens` · **Repository:** `unduguvero/uvse-design-tokens` · **Status:** `0.1.0` internal foundation

Framework-neutral brand primitives and semantic themes for the Undugu Vero product family. The initial palette, mobile theme objects, typefaces and radii are migrated from `uvse-mobile/packages/design-tokens/src/` on `main` (retrieved 2026-10-28), preserving existing values. No changes to `uvse-mobile` or `uvse-web` are made by creating this repository.

## Quick start

```bash
fnm use "$(cat .nvmrc)"
corepack enable
corepack pnpm install --frozen-lockfile
corepack pnpm check
```

`pnpm check` verifies generated TypeScript, compiles ESM and declarations, generates CSS themes, and runs Node-based contract/contrast tests. The GitHub bootstrap script runs these checks and commits `pnpm-lock.yaml` before pushing to `main`.

## Repository layout

```text
src/
  palette.json           Single source of truth for the 24 primitive brand colors
  palette.generated.ts   GENERATED typed constants (regenerate; don't edit)
  tokens.ts              Existing mobile-compatible typography, themes and radii
  index.ts               Public TypeScript exports
scripts/
  generate-palette.mjs   JSON -> typed constants
  generate-web-css.mjs   Typed semantic theme -> SurfaceKit CSS variables
tests/
  tokens.test.mjs        Parity and initial WCAG contrast smoke tests
.github/workflows/ci.yml
```

## Package exports (after build)

```typescript
import { palette, nativeTheme, typography, tailwindTheme } from '@uvse/design-tokens';
```

```css
/* Place AFTER the generic SurfaceKit stylesheet, in the consuming app */
@import '@nwl/surfacekit/globals.css';
@import '@uvse/design-tokens/themes.css';
```

Set `data-brand="uvse"` on the HTML root and use an `.dark` class on `html` for dark mode. For example in Next.js:

```tsx
<html lang="en" data-brand="uvse" suppressHydrationWarning>
  <body>{children}</body>
</html>
```

When using `next-themes`, the application's theme provider can toggle the `html.dark` class; do not use conflicting dark-mode systems in the same application. The web CSS maps from `nativeTheme` (the same light/dark source used by mobile), not from an independently maintained web palette. It exports SurfaceKit semantic tokens (`--primary`, `--background`, `--card`, `--border`, etc.), UVSE primitive CSS vars, radii and font-family preferences. Font files themselves are NOT included: each app must supply properly licensed font assets or safe fallbacks.

## Versioning and boundaries

- The package is `private: true` by default. This is a repository foundation, **not a published dependency**.
- Repo visibility defaults to private. Choosing a public repository and open-source licensing is a separate decision.
- Keep `surfacekit` (`@nwl/surfacekit`) generic; brand styling belongs in UVSE tokens and the forthcoming `@uvse/surfacekit` adapter.
- Do not remove `@undugu/design-tokens` from `uvse-mobile` until a dedicated migration PR verifies package linking, Metro resolution, type compatibility, tests and screenshots.
- Do not replace `@uvse/design-tokens` in `uvse-web` until the legacy CSS tokens are mapped and the client/admin apps pass build, visual and accessibility tests.
- The initial CSS adapter covers SurfaceKit's common semantic variables; validate all states and product-specific extensions before production adoption.

## Maintaining token consistency

Change `src/palette.json` for primitive colors, or `src/tokens.ts` for semantic roles. Then run:

```bash
corepack pnpm generate
corepack pnpm check
```

Never hand-edit `src/palette.generated.ts` or `dist/themes.css`. The former is tracked for editor typing, and the latter is a build artifact. Tests ensure the native light/dark palette, web CSS roles, and critical contrast pairs stay in agreement.

## Future work

1. Establish a locked/pinned package delivery method for independent repositories (private registry or immutable GitHub Release tarball).
2. Add typography sizing, spacing scales, shadows, motion tokens and responsive design primitives.
3. Add Style Dictionary/DTCG export if needed for Figma or other design tools.
4. Add focused contrast, snapshot and consumer tests against `@nwl/surfacekit` and Expo.
5. Publish a migration guide and deprecate duplicate palette values only after all consumers pass.

See [docs/ADOPTION.md](docs/ADOPTION.md) for the recommended migration sequence.
