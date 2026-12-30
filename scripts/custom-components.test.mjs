import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import postcss from "postcss";

function rootTokens(path) {
  const css = readFileSync(new URL(path, import.meta.url), "utf8");
  const props = new Set();
  postcss.parse(css).walkDecls(/^--/, (decl) => {
    if (decl.parent.type === "rule" && decl.parent.selector.includes(":root")) {
      props.add(decl.prop);
    }
  });
  return props;
}

const themeTokens = ["ui-sdk", "cadence", "os"].map((t) => ({
  theme: t,
  props: rootTokens(`../public/v1/${t}/tokens.css`),
}));

const expectedCustom = [
  "status-badge",
  "table",
  "theme-toggle",
  "empty-state",
  "spinner",
  "modal",
  "confirm-dialog",
  "kbd",
  "settings-card",
];

test("all expected custom components exist with index.ts, stylesheet, gallery registration and demos", () => {
  const customRoot = new URL("../public/v1/custom", import.meta.url);
  const folders = readdirSync(customRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const name of expectedCustom) {
    assert.ok(folders.includes(name), `missing custom component folder: public/v1/custom/${name}`);
  }

  const mainTs = readFileSync(new URL("../src/main.ts", import.meta.url), "utf8");
  const customTs = readFileSync(new URL("../src/gallery/custom.ts", import.meta.url), "utf8");

  for (const name of folders) {
    assert.ok(
      existsSync(new URL(`../public/v1/custom/${name}/index.ts`, import.meta.url)),
      `missing public/v1/custom/${name}/index.ts`,
    );
    const cssPath = new URL(`../public/v1/custom/${name}/${name}.css`, import.meta.url);
    assert.ok(existsSync(cssPath), `missing public/v1/custom/${name}/${name}.css`);
    assert.ok(
      mainTs.includes(`../public/v1/custom/${name}/${name}.css`),
      `src/main.ts must import ../public/v1/custom/${name}/${name}.css`,
    );
    assert.ok(
      customTs.includes(`id: "custom-${name}"`),
      `src/gallery/custom.ts must register custom-${name}`,
    );
    assert.ok(
      existsSync(new URL(`../src/gallery/custom/${name}/demo.svelte`, import.meta.url)),
      `missing src/gallery/custom/${name}/demo.svelte`,
    );
  }
});

test("custom component stylesheets only reference tokens defined locally or in every theme", () => {
  const customRoot = new URL("../public/v1/custom", import.meta.url);
  const folders = readdirSync(customRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  for (const name of folders) {
    const cssPath = new URL(`../public/v1/custom/${name}/${name}.css`, import.meta.url);
    if (!existsSync(cssPath)) continue;
    const root = postcss.parse(readFileSync(cssPath, "utf8"));
    const localDefs = new Set();
    root.walkDecls(/^--/, (decl) => localDefs.add(decl.prop));

    root.walkDecls((decl) => {
      for (const match of decl.value.matchAll(/var\(\s*(--[a-z0-9-]+)\s*(?:,([^)]+))?\)/g)) {
        const [, token, fallback] = match;
        if (fallback !== undefined || localDefs.has(token)) continue;
        for (const { theme, props } of themeTokens) {
          assert.ok(
            props.has(token),
            `public/v1/custom/${name}/${name}.css uses ${token}, missing from ${theme}/tokens.css`,
          );
        }
      }
    });
  }
});
