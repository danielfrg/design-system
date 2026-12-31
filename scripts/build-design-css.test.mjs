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

for (const theme of ["ui-sdk", "cadence", "os"]) {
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

function rootCustomProps(path) {
  const css = readFileSync(new URL(path, import.meta.url), "utf8");
  const props = new Set();
  postcss.parse(css).walkDecls(/^--/, (decl) => {
    if (decl.parent.type === "rule" && decl.parent.selector.includes(":root")) {
      props.add(decl.prop);
    }
  });
  return props;
}

test("os tokens implement the full base token contract and reduced-motion override", () => {
  const osProps = rootCustomProps("../public/v1/os/tokens.css");
  for (const base of ["../public/v1/ui-sdk/tokens.css", "../public/v1/cadence/tokens.css"]) {
    for (const prop of rootCustomProps(base)) {
      assert.ok(osProps.has(prop), `os/tokens.css is missing ${prop}`);
    }
  }
  for (const extra of ["--panel", "--accent-soft", "--link", "--radius-window"]) {
    assert.ok(osProps.has(extra), `os/tokens.css is missing os token ${extra}`);
  }

  const root = postcss.parse(
    readFileSync(new URL("../public/v1/os/tokens.css", import.meta.url), "utf8"),
  );
  let hasReducedMotion = false;
  root.walkAtRules("media", (at) => {
    if (at.params.includes("prefers-reduced-motion: reduce")) {
      at.walkDecls("--duration", (decl) => {
        if (decl.value === "0s") hasReducedMotion = true;
      });
    }
  });
  assert.ok(hasReducedMotion, "os/tokens.css must set --duration: 0s under prefers-reduced-motion");
});

test("os overrides disable press-shrink safely, compact toasts, and style selection/caret", () => {
  const css = readFileSync(new URL("../public/v1/os/components.css", import.meta.url), "utf8");
  const root = postcss.parse(css);

  let activeScaleRule = null;
  let toastRegionWidth = null;
  let hasSelection = false;
  let hasCaret = false;

  root.walkRules((rule) => {
    if (rule.selector.includes(":active")) {
      rule.walkDecls("scale", (decl) => {
        if (decl.value === "none") {
          activeScaleRule = { selector: rule.selector, important: Boolean(decl.important) };
        }
      });
    }
    if (rule.selector === '[data-slot="toast-region"]') {
      rule.walkDecls("width", (decl) => {
        toastRegionWidth = decl.value;
      });
    }
    if (rule.selector.includes("::selection")) {
      rule.walkDecls("background", () => {
        hasSelection = true;
      });
    }
    rule.walkDecls("caret-color", (decl) => {
      if (decl.value === "var(--accent)") hasCaret = true;
    });
  });

  assert.ok(activeScaleRule, "expected :active scale: none override in os/components.css");
  assert.equal(activeScaleRule.important, false);
  for (const required of [
    ':where(button):not([data-slot]):where(:not([data-slot="input-group"] > *))',
    '[data-slot="button"]',
    '[data-slot$="-trigger"]',
    '[data-slot="toggle"]',
    '[data-slot="color-picker-eye-dropper"]',
    '[data-slot="scroll-area-scroll-to-end"]',
    '[data-slot="image-cropper-rotate"]',
    '[data-slot="image-cropper-flip"]',
  ]) {
    assert.ok(
      activeScaleRule.selector.includes(required),
      `missing ${required} in :active scale: none override`,
    );
  }
  assert.ok(!activeScaleRule.selector.includes('[data-slot="toast"]'));
  assert.equal(toastRegionWidth, "312px");
  assert.ok(hasSelection, "expected ::selection override in os/components.css");
  assert.ok(hasCaret, "expected caret-color: var(--accent) override in os/components.css");
});

function lightDarkArgs(value) {
  const args = [];
  let i = 0;
  while ((i = value.indexOf("light-dark(", i)) >= 0) {
    const start = i + "light-dark(".length;
    let depth = 1;
    let j = start;
    for (; j < value.length && depth > 0; j++) {
      if (value[j] === "(") depth++;
      else if (value[j] === ")") depth--;
    }
    args.push(value.slice(start, j - 1));
    i = j;
  }
  return args;
}

for (const theme of ["ui-sdk", "cadence", "os"]) {
  test(`${theme} tokens only pass color values inside light-dark()`, () => {
    const css = readFileSync(new URL(`../public/v1/${theme}/tokens.css`, import.meta.url), "utf8");
    postcss.parse(css).walkDecls(/^--/, (decl) => {
      for (const inner of lightDarkArgs(decl.value)) {
        assert.ok(
          !/\b\d+(?:\.\d+)?(?:px|rem|em)\b/.test(inner),
          `${theme} ${decl.prop} passes length unit inside light-dark(): ${decl.value}`,
        );
      }
    });
  });

  test(`${theme} components.css does not leak the dashed demo box onto menu-context-trigger`, () => {
    const css = readFileSync(
      new URL(`../public/v1/${theme}/components.css`, import.meta.url),
      "utf8",
    );
    let leaked = false;
    postcss.parse(css).walkRules((rule) => {
      if (rule.selector.includes('data-slot="menu-context-trigger"')) {
        leaked = true;
      }
    });
    assert.equal(
      leaked,
      false,
      `${theme}/components.css should not style menu-context-trigger as a demo box`,
    );
  });

  test(`${theme} components.css uses --edge-active for checked choice cards`, () => {
    const css = readFileSync(
      new URL(`../public/v1/${theme}/components.css`, import.meta.url),
      "utf8",
    );
    let checkedShadow = null;
    postcss.parse(css).walkRules((rule) => {
      if (rule.selector.includes(":has([data-checked])")) {
        rule.walkDecls("box-shadow", (decl) => {
          checkedShadow = decl.value;
        });
      }
    });
    assert.equal(checkedShadow, "0 0 0 1px var(--edge-active)");
  });
}

test("all themes define the shared motion tokens and reduced-motion fallbacks", () => {
  const motionTokens = [
    "--ease-out",
    "--ease-in-out",
    "--ease-spring",
    "--ease-spring-snappy",
    "--dur-fast",
    "--dur-base",
    "--dur-spring",
    "--dur-slow",
  ];
  for (const theme of ["ui-sdk", "cadence", "os"]) {
    const props = rootCustomProps(`../public/v1/${theme}/tokens.css`);
    for (const token of motionTokens) {
      assert.ok(props.has(token), `${theme}/tokens.css is missing motion token ${token}`);
    }
  }
});

test("os switch thumb uses spring glide and shadow without squash-and-stretch width changes", () => {
  const css = readFileSync(new URL("../public/v1/os/components.css", import.meta.url), "utf8");
  const root = postcss.parse(css);
  let hasSpringTranslate = false;
  let hasActiveStretch = false;
  root.walkRules((rule) => {
    if (rule.selector === '[data-slot="switch-thumb"]') {
      rule.walkDecls("transition", (decl) => {
        if (decl.value.includes("var(--ease-spring-snappy)")) hasSpringTranslate = true;
      });
    }
    if (rule.selector.includes("switch") && rule.selector.includes(":active")) {
      rule.walkDecls("width", () => {
        hasActiveStretch = true;
      });
    }
  });
  assert.ok(hasSpringTranslate, "expected spring translate transition on switch-thumb");
  assert.equal(hasActiveStretch, false, "switch-thumb should not stretch width on :active");
});

test("demo.css scopes the menu-context-trigger demo box to menu/context-menu only", () => {
  const css = readFileSync(new URL("../src/gallery/demo.css", import.meta.url), "utf8");
  let scopedToDocsDemo = false;
  let unscoped = false;
  postcss.parse(css).walkRules((rule) => {
    if (!rule.selector.includes('data-slot="menu-context-trigger"')) return;
    if (rule.selector.includes('[data-example="menu/context-menu"]')) scopedToDocsDemo = true;
    else unscoped = true;
  });
  assert.ok(scopedToDocsDemo, "demo.css should keep the dashed box for menu/context-menu");
  assert.equal(unscoped, false, "demo.css should not apply the dashed box to other demos");
});
