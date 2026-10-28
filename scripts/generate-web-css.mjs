#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { palette, nativeTheme, typography, semanticColors } from "../dist/index.js";

const esc = (value) => String(value).replace(/[^A-Za-z0-9_-]/g, "-");
const primitiveVariables = Object.entries(palette)
  .map(([key, value]) => `  --uvse-color-${esc(key)}: ${value};`)
  .join("\n");

function semantic(mode) {
  const c = nativeTheme[mode].colors;
  const dark = mode === "dark";
  // Maps existing native roles to the CSS variables consumed by @nwl/surfacekit.
  // Every brand color below comes from nativeTheme or palette, never a separate palette.
  const variables = {
    background: c.background,
    foreground: c.text,
    card: c.surface,
    "card-foreground": c.text,
    popover: c.surfaceRaised,
    "popover-foreground": c.text,
    primary: c.primary,
    "primary-foreground": c.onPrimary,
    secondary: c.surfaceRaised,
    "secondary-foreground": c.text,
    muted: dark ? palette.fenceGreen : palette.radiantDawn,
    "muted-foreground": c.muted,
    accent: dark ? palette.sneezeweeds : palette.radiantDawn,
    "accent-foreground": palette.basaltBlack,
    destructive: c.danger,
    border: c.border,
    input: c.border,
    ring: c.primary,
    sidebar: c.backgroundAlt,
    "sidebar-foreground": c.text,
    "sidebar-primary": c.primary,
    "sidebar-primary-foreground": c.onPrimary,
    "sidebar-accent": c.surfaceRaised,
    "sidebar-accent-foreground": c.text,
    "sidebar-border": c.border,
    "sidebar-ring": c.primary,
    "chart-1": palette.emeraldGreen,
    "chart-2": palette.jadeGreen,
    "chart-3": palette.sneezeweeds,
    "chart-4": palette.tangerine,
    "chart-5": palette.leafGreen,
    radius: "0.875rem",
    "font-sans": `"${typography.fonts.body}", ui-sans-serif, system-ui, sans-serif`,
    "font-heading": `"${typography.fonts.heading}", ui-sans-serif, system-ui, sans-serif`,
    "font-mono": `"${typography.fonts.mono}", ui-monospace, monospace`,
    "uvse-radius-card": `${nativeTheme[mode].radii.card}px`,
    "uvse-radius-control": `${nativeTheme[mode].radii.control}px`,
    "uvse-radius-panel": `${nativeTheme[mode].radii.panel}px`,
    "uvse-shadow": dark ? semanticColors.shadowDark : semanticColors.shadow,
  };
  return Object.entries(variables).map(([k,v])=>`  --${k}: ${v};`).join("\n");
}
const generated = `/* GENERATED FROM @uvse/design-tokens. DO NOT EDIT.\n * Import AFTER @nwl/surfacekit/globals.css in the consuming application.\n * Set data-brand="uvse" on <html> and toggle .dark for dark mode.\n */\n:root[data-brand="uvse"] {\n${primitiveVariables}\n${semantic("light")}\n}\nhtml.dark[data-brand="uvse"] {\n${semantic("dark")}\n}\n`;
const target = new URL("../dist/themes.css", import.meta.url);
if (process.argv.includes("--check")) {
  if (readFileSync(target, "utf8") !== generated) throw new Error("dist/themes.css is stale");
  console.log("Generated CSS is synchronized");
} else {
  writeFileSync(target, generated);
  console.log("Generated dist/themes.css");
}
