import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { resolveCustomNames } from "./sync.mjs";

const allCustom = readdirSync(new URL("../public/v1/custom", import.meta.url), {
  withFileTypes: true,
})
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

test('resolveCustomNames expands "*" and ["*"] to every folder in public/v1/custom', () => {
  assert.deepEqual(resolveCustomNames("*"), allCustom);
  assert.deepEqual(resolveCustomNames(["*"]), allCustom);
  assert.ok(allCustom.length >= 9);
});

test("resolveCustomNames preserves explicit component lists and empty defaults", () => {
  assert.deepEqual(resolveCustomNames(["table", "theme-toggle"]), ["table", "theme-toggle"]);
  assert.deepEqual(resolveCustomNames([]), []);
  assert.deepEqual(resolveCustomNames(undefined), []);
});
