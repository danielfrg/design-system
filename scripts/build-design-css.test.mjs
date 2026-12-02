import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import postcss from "postcss";

function fieldFontFloors(path) {
  const css = readFileSync(new URL(path, import.meta.url), "utf8");
  const floors = [];
  postcss.parse(css).walkDecls("font-size", (decl) => {
    if (decl.value === "max(16px, 1em)") floors.push(decl);
  });
  return floors;
}

for (const theme of ["ui-sdk", "cadence"]) {
  test(`${theme} ships the touch-screen editable-field font-size floor`, () => {
    const floors = fieldFontFloors(`../public/v1/${theme}/components.css`);
    assert.equal(floors.length, 1);
    const floor = floors[0];
    assert.equal(floor.parent.parent.type, "atrule");
    assert.equal(floor.parent.parent.name, "media");
    assert.equal(floor.parent.parent.params, "(pointer: coarse)");
    assert.equal(floor.important, true);

    const selector = floor.parent.selector;
    for (const control of [
      "input:not(",
      "textarea",
      "select",
      '[contenteditable]:not([contenteditable="false"])',
    ]) {
      assert.ok(selector.includes(control), `missing editable control: ${control}`);
    }
    for (const type of [
      "checkbox",
      "radio",
      "range",
      "file",
      "color",
      "hidden",
      "button",
      "submit",
      "reset",
    ]) {
      assert.ok(selector.includes(`[type="${type}"]`), `missing non-text exclusion: ${type}`);
    }
    assert.ok(!selector.includes("[data-example"));
  });
}

test("the touch-screen font-size floor is not stranded in gallery-only CSS", () => {
  assert.equal(fieldFontFloors("../src/gallery/demo.css").length, 0);
});
