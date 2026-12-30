import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const builtThemes = readdirSync(new URL("../public/v1", import.meta.url), { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "custom")
  .map((d) => d.name)
  .sort();

test("gallery theme.ts lists every built theme", () => {
  const src = readFileSync(new URL("../src/gallery/theme.ts", import.meta.url), "utf8");
  const values = [...src.matchAll(/value:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]).sort();
  assert.deepEqual(values, builtThemes);
});

test("index.html pre-paint script whitelists every built theme", () => {
  const html = readFileSync(new URL("../src/index.html", import.meta.url), "utf8");
  const match = html.match(/var themes\s*=\s*\[([^\]]+)\]/);
  assert.ok(match, "missing var themes array in src/index.html");
  const values = [...match[1].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]).sort();
  assert.deepEqual(values, builtThemes);
});
