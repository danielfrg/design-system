import type { Component } from "svelte";
import type { Demo } from "./demos";

export interface CustomPage {
  id: string;
  label: string;
  description: string;
  // Where the component lives, for the page's copy instructions.
  folder: string;
  demos: Demo[];
}

// Components ui-sdk doesn't ship, built for these apps. Each is a folder in
// public/v1/custom that an app copies as is.
export const customPages: CustomPage[] = [
  {
    id: "custom-table",
    label: "Table",
    description:
      "A styled native table with a caption, footer, aligned columns and optional sortable headers.",
    folder: "public/v1/custom/table",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro: "",
        caption:
          "A caption under the table, a footer for totals, and an end-aligned amount column.",
      },
      {
        file: "sortable",
        heading: "Sortable Columns",
        intro:
          "Give a header a `sortKey` to make it sortable, bind `sort` on the Table, and sort your rows with `sortRows()`. A press cycles the first direction, the other one, then off. Headers without a `sortKey`, like an actions column, stay plain.",
        caption:
          'Press a header, then press it again. Amount starts descending with `firstDirection="desc"`.',
      },
      {
        file: "footer",
        heading: "Footer",
        intro: "Use `TableFooter` for totals. `colspan` stretches a cell across columns.",
        caption: "",
      },
      {
        file: "actions",
        heading: "Actions",
        intro:
          "Put a ui-sdk Menu in the last cell for row actions. Name the column for screen readers.",
        caption: "Open a row's menu and choose an action.",
      },
      {
        file: "empty",
        heading: "Empty State",
        intro: "When nothing matches, render one row whose cell spans every column.",
        caption: "Clear the filter to see the invoices again.",
      },
      {
        file: "rtl",
        heading: "Right to Left",
        intro:
          'Alignment and the sort arrows follow the page direction. Set `dir="rtl"` on a container.',
        caption: "",
      },
    ],
  },
  {
    id: "custom-theme-toggle",
    label: "Theme Toggle",
    description:
      "An icon-only button that cycles light, dark and system. The choice is saved under one shared localStorage key, so every app agrees.",
    folder: "public/v1/custom/theme-toggle",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          'Wrap the app in `Preferences` with the shared `colorScheme`, and add the `preferencesScript` Vite plugin so the saved choice applies before first paint (see ui-sdk\'s Add Dark Mode guide). Pass your own scheme to `ThemeToggle` to change the default, for example `createAppColorScheme({ defaultValue: "dark" })`.',
        caption:
          "Press it to cycle light, dark and system. This gallery's own switch shares the same scheme.",
      },
    ],
  },
  {
    id: "custom-status-badge",
    label: "Status Badge",
    description:
      "The theme's badge with a tone (success, warning, danger, info) and an optional leading dot, for states like Healthy or Degraded.",
    folder: "public/v1/custom/status-badge",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "The theme has no success, warning or info colors, so the badge defines `--status-success`, `--status-warning` and `--status-info`. Override them to change a tone.",
        caption: "One badge per tone, and one without the dot.",
      },
    ],
  },
  {
    id: "custom-empty-state",
    label: "Empty State",
    description:
      "A dashed placeholder surface with a title, optional description, optional icon, and an action slot.",
    folder: "public/v1/custom/empty-state",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro: "",
        caption: "An empty state with an icon and primary action, and a compact text-only state.",
      },
    ],
  },
  {
    id: "custom-spinner",
    label: "Spinner",
    description:
      'An accessible loading ring (`role="status"`) sized in pixels with reduced-motion support.',
    folder: "public/v1/custom/spinner",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro: "",
        caption: "Three sizes and an inline loading row.",
      },
    ],
  },
  {
    id: "custom-modal",
    label: "Modal",
    description:
      "A sized (`sm`, `md`, `lg`) wrapper around ui-sdk's Dialog with title, optional description, scrollable body, footer row, and close button.",
    folder: "public/v1/custom/modal",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Mount conditionally with `onclose` or control with `bind:open`. Debounces duplicate Escape events from nested inputs.",
        caption: "Open each size to compare widths and footer alignment.",
      },
    ],
  },
  {
    id: "custom-confirm-dialog",
    label: "Confirm Dialog",
    description:
      "A destructive or standard confirmation wrapper around ui-sdk's AlertDialog that locks dismissal while an async action runs and shows inline errors on failure.",
    folder: "public/v1/custom/confirm-dialog",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Pass a sync or async `onconfirm` handler. While a promise is pending, buttons disable and Escape/backdrop dismissal is blocked; rejected errors render inside the dialog.",
        caption: "Try the async confirm with and without simulated failure.",
      },
    ],
  },
  {
    id: "custom-kbd",
    label: "Kbd",
    description: "Bordered monospace keycap badges for single keys or multi-key shortcut chords.",
    folder: "public/v1/custom/kbd",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          'Pass `keys={[...]}` for a chord group or children for a single keycap. Distinct from ui-sdk\'s plain inline `[data-slot="kbd"]` hints inside menu rows.',
        caption: "Standalone keycaps, shortcut chords, and a compact shortcut list.",
      },
    ],
  },
  {
    id: "custom-settings-card",
    label: "Settings Card",
    description:
      "A grouped surface of divided setting rows with a section header, optional metadata slot, row labels, descriptions, and right-aligned controls.",
    folder: "public/v1/custom/settings-card",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Compose `SettingsCard` with one or more `SettingsRow` items. Rows stack automatically on narrow screens.",
        caption: "A settings section with a status badge, switch, select, and destructive action.",
      },
    ],
  },
  {
    id: "custom-log-viewer",
    label: "Log Viewer",
    description:
      "A live-polling monospace log viewer with level filters, text search, pause/refresh controls, and copy-to-clipboard.",
    folder: "public/v1/custom/log-viewer",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Point `url` at an endpoint returning `{ seq, time, level, text }[]` (defaults to `/api/logs`), or pass static `lines` directly.",
        caption: "Filter by level or search text, or copy visible lines.",
      },
    ],
  },
  {
    id: "custom-number-flow",
    label: "Number Flow",
    description:
      "Zero-dependency rolling odometer digits (`NumberFlow`) and a centered `@ui-sdk/svelte/number-input` stepper (`NumberStepper`).",
    folder: "public/v1/custom/number-flow",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Pass a number or preformatted string to `NumberFlow` (with optional `Intl.NumberFormat` options). Use `NumberStepper` for compact stepped quantities built on ui-sdk's NumberInput.",
        caption: "Step calories, switch months, or step servings to see digits roll.",
      },
    ],
  },
  {
    id: "custom-disclosure",
    label: "Disclosure",
    description:
      "A spring-animated collapsible container using CSS `grid-template-rows` without manual height measurement.",
    folder: "public/v1/custom/disclosure",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Toggle `open` to expand or fold content smoothly. Sets `inert` and `aria-hidden` while collapsed.",
        caption: "Press the heading row to fold and expand the transactions.",
      },
    ],
  },
  {
    id: "custom-sliding-indicator",
    label: "Sliding Indicator",
    description:
      "A spring-gliding active indicator for icon rails (`bar`), sidebars and week strips (`pill`), and ui-sdk Tabs or Pagination (`card`).",
    folder: "public/v1/custom/sliding-indicator",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Drop `SlidingIndicator` inside any positioned container (or `.ds-sliding-host`, `.ds-segmented`, `.ds-gliding-pagination`) and it tracks the active item automatically.",
        caption: "Try switching tabs, pagination pages, and vertical rail/sidebar items.",
      },
    ],
  },
  {
    id: "custom-morph-button",
    label: "Morph Button",
    description:
      "A zero-layout-jump action button built on `@ui-sdk/svelte/button` that smoothly morphs between idle, radial spinner, done, and error states.",
    folder: "public/v1/custom/morph-button",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          'Drive `state` with `"idle" | "loading" | "done" | "error"`. All layers share one CSS grid cell so the button width never jumps.',
        caption: "Press Save changes or Restart workload to preview the morph sequence.",
      },
    ],
  },
  {
    id: "custom-filter-chips",
    label: "Filter Chips",
    description:
      "Keyed filter/tag pills where only newly added chips pop in and only removed chips shrink out, leaving existing chips steady.",
    folder: "public/v1/custom/filter-chips",
    demos: [
      {
        file: "demo",
        heading: "Overview",
        intro:
          "Pass an array of `{ id, label, prefix?, tone? }` items with `onremove` and an optional `trailing` snippet for an add button.",
        caption: "Add and remove filters to verify only the changed chip animates.",
      },
    ],
  },
];

const modules = import.meta.glob<Component>("./custom/*/*.svelte", { import: "default" });
const sources = import.meta.glob<string>("./custom/*/*.svelte", {
  query: "?raw",
  import: "default",
});

export function loadCustomDemo(page: string, file: string) {
  const path = `./custom/${page}/${file}.svelte`;
  return { component: modules[path]!(), source: sources[path]!() };
}
