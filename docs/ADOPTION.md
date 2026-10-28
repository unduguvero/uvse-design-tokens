# Adoption plan — separate repositories, one brand contract

## Phase 1: freeze and verify

- Preserve the original `uvse-mobile/packages/design-tokens/src/palette.json` and `tokens.ts` as the migration baseline.
- Establish `@uvse/design-tokens` and its `main` CI. Keep `private: true` until an intentional delivery strategy is adopted.
- Validate every primitive color matches the mobile baseline, including semantic light/dark role mappings.

## Phase 2: mobile consumer (separate PR)

- Choose a versioned transport (private registry, authenticated package tarball or verified immutable GitHub Release).
- Replace imports of `@undugu/design-tokens` with `@uvse/design-tokens` in a feature branch. Keep an adapter if consumers rely on the old name.
- Validate Metro/Expo bundling of the package's ESM exports. Use a dual-format build only if an actual consumer requires it.
- Run tests, typechecks, native theme contrast tests, and inspect at least the authentication, dashboard and wallet screens in light/dark mode.
- Remove the duplicated package only after all consuming apps pass checks.

## Phase 3: web consumer (separate PR)

- Verify `@nwl/surfacekit` package build and consumer tests first.
- Install/pin `@uvse/design-tokens` and add its CSS after the precompiled SurfaceKit CSS.
- Set `data-brand="uvse"` on `html`; align `next-themes` to class-based dark mode.
- Migrate `uvse-web/packages/design-tokens/tokens.css` values to new semantic variables carefully; it currently uses `--color-*` names and a `prefers-color-scheme` scheme. Don't import both competing role systems blindly.
- Validate Admin Web and Client Web independently (SSR, forms, focus/keyboard, accessible contrast and visual regressions).

## Phase 4: UVSE SurfaceKit adapter

- Keep `@nwl/surfacekit` generic and untouched where possible.
- Use `@uvse/surfacekit` only for UVSE-specific branded compositions and additional UI patterns.
- Reuse stable public SurfaceKit exports and avoid copying component sources.

## Release governance

- Semver for both token names and semantic role changes.
- Explicit migration notes for removed/renamed tokens.
- CI checks for generated CSS/parity and per-consumer builds.
- Review licensing of fonts, images and third-party packages separately.
