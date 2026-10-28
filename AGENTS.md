# UVSE design tokens — contributor/agent rules

- Source of truth for primitive brand colors: `src/palette.json`.
- Source of truth for cross-platform semantic roles: `src/tokens.ts`, initially preserving the mobile `nativeTheme` object shape.
- Never edit `src/palette.generated.ts` or `dist/themes.css` by hand.
- Run `corepack pnpm check` after changes, including generated artifact parity and contrast tests.
- Avoid hardcoded raw hex values outside the primitive palette, except existing intentional semantic overrides during migration.
- Do not modify other repositories or change package names without an explicit migration plan.
- This is a token package, not a React component library; don't copy SurfaceKit components here.
- Do not publish packages or convert repository visibility to public without explicit authorization.
