#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const path = fileURLToPath(new URL("../src/palette.generated.ts", import.meta.url));
const palette = JSON.parse(readFileSync(new URL("../src/palette.json", import.meta.url), "utf8"));
if (Object.keys(palette).length === 0) throw new Error("Empty palette");
for (const [key, value] of Object.entries(palette)) {
  if (!/^[a-z][A-Za-z0-9]*$/.test(key) || !/^#[0-9a-fA-F]{6}$/.test(value)) {
    throw new Error(`Invalid primitive: ${key}=${String(value)}`);
  }
}
const output = `// GENERATED from src/palette.json. Do not edit directly.\nexport const palette = ${JSON.stringify(palette, null, 2)} as const;\n`;
if (process.argv.includes("--check")) {
  if (readFileSync(path, "utf8") !== output) {
    console.error("palette.generated.ts is out of sync; run: pnpm generate");
    process.exitCode = 1;
  } else console.log("Palette TypeScript is synchronized");
} else {
  writeFileSync(path, output);
  console.log("Generated src/palette.generated.ts");
}
