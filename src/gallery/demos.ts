import type { Component } from "svelte";
import index from "./demos.json";

export interface Demo {
  file: string;
  heading: string;
  intro: string;
  caption: string;
}

const root = "./vendor/ui-sdk-examples/examples/components";
const modules = import.meta.glob<Component>(
  "./vendor/ui-sdk-examples/examples/components/*/svelte/*.svelte",
  {
    import: "default",
  },
);
const sources = import.meta.glob<string>(
  "./vendor/ui-sdk-examples/examples/components/*/svelte/*.svelte",
  {
    query: "?raw",
    import: "default",
  },
);

const extraModules = import.meta.glob<Component>("./extra/*/*.svelte", {
  import: "default",
});
const extraSources = import.meta.glob<string>("./extra/*/*.svelte", {
  query: "?raw",
  import: "default",
});

export interface ExtraDemo extends Demo {
  after?: string;
}

const extras: Record<string, ExtraDemo[]> = {
  menu: [
    {
      file: "context-menu-list",
      after: "context-menu",
      heading: "Context Menu on List Rows",
      intro:
        "Wrap any real row or surface in `MenuContextTrigger` with a shared `createMenuController()` and per-row `payload`. Because `components.css` leaves `menu-context-trigger` unstyled, rows keep their own layout and highlight cleanly with `[data-open]`.",
      caption:
        "Right-click (or focus a row and press Shift+F10) to open the row's contextual actions.",
    },
  ],
};

export const demos = index as Record<string, { dir: string; demos: Demo[] }>;

export function demosFor(id: string): { dir: string; demos: (Demo & { extra?: boolean })[] } {
  const entry = demos[id] ?? { dir: id, demos: [] };
  const list: (Demo & { extra?: boolean })[] = [...entry.demos];
  for (const extra of extras[id] ?? []) {
    const idx = extra.after ? list.findIndex((d) => d.file === extra.after) : -1;
    const item = { ...extra, extra: true };
    if (idx >= 0) list.splice(idx + 1, 0, item);
    else list.push(item);
  }
  return { dir: entry.dir, demos: list };
}

export function loadDemo(dir: string, file: string, extra = false) {
  if (extra) {
    const path = `./extra/${dir}/${file}.svelte`;
    return { component: extraModules[path]!(), source: extraSources[path]!() };
  }
  const path = `${root}/${dir}/svelte/${file}.svelte`;
  return { component: modules[path]!(), source: sources[path]!() };
}
