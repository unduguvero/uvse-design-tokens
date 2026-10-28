import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { palette, nativeTheme, tailwindTheme, typography } from "../dist/index.js";

function contrast(a,b) {
  function luminance(h) {
    assert.match(h,/^#[0-9A-Fa-f]{6}$/);
    const rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
    return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
  }
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}

test("existing UVSE mobile palette is preserved",()=>{
  const source=JSON.parse(readFileSync(new URL("../src/palette.json",import.meta.url),"utf8"));
  assert.deepEqual(palette,source);
  assert.equal(palette.emeraldGreen,"#004F2E");
  assert.equal(palette.sneezeweeds,"#F2B635");
});
test("native public contract stays consistent",()=>{
  assert.equal(nativeTheme.light.colors.background,palette.whiteChalk);
  assert.equal(nativeTheme.dark.colors.primary,palette.sneezeweeds);
  assert.deepEqual(nativeTheme.light.radii,{card:20,control:14,panel:28});
  assert.equal(tailwindTheme.colors.primary.DEFAULT,palette.emeraldGreen);
  assert.equal(typography.fonts.heading,"CabinetGrotesk");
});
test("critical foreground/background pairs meet WCAG AA normal-text contrast",()=>{
  for(const theme of Object.values(nativeTheme)) {
    assert.ok(contrast(theme.colors.text,theme.colors.background)>=4.5);
    assert.ok(contrast(theme.colors.onPrimary,theme.colors.primary)>=4.5);
    assert.ok(contrast(theme.colors.heroText,theme.colors.heroOverlaySolid)>=4.5);
  }
});
test("generated web theme maps native primary and backgrounds",()=>{
  const css=readFileSync(new URL("../dist/themes.css",import.meta.url),"utf8");
  assert.match(css,/:root\[data-brand="uvse"\]/);
  assert.match(css,/html\.dark\[data-brand="uvse"\]/);
  assert.ok(css.includes(`--primary: ${nativeTheme.light.colors.primary};`));
  assert.ok(css.includes(`--primary: ${nativeTheme.dark.colors.primary};`));
  assert.ok(css.includes(`--background: ${nativeTheme.light.colors.background};`));
  assert.ok(css.includes(`--background: ${nativeTheme.dark.colors.background};`));
});
