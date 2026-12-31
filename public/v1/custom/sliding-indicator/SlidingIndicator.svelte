<script lang="ts">
  import { untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Axis the indicator glides along: "x" for rows/tabs/pagers, "y" for rails/sidebars. */
    axis?: "x" | "y";
    /** Visual style: "pill" (flat tint), "card" (elevated tab/pager pill), or "bar" (flat rectangle edge bar). */
    variant?: "pill" | "card" | "bar";
    /** CSS selector used to locate the active item inside the parent container. */
    selector?: string;
    /** Optional key that forces re-measurement when reactive app state changes. */
    key?: unknown;
    /** Bar length in pixels when `variant="bar"` (defaults to 18px). */
    barSize?: number;
  }

  let {
    axis = "x",
    variant = "pill",
    selector = '[aria-current="page"], [data-current], [data-selected], [aria-pressed="true"], [data-active]',
    key,
    barSize = 18,
    class: className,
    ...rest
  }: Props = $props();

  let el = $state<HTMLSpanElement | undefined>(undefined);
  let visible = $state(false);
  let ready = $state(false);
  let x = $state(0);
  let y = $state(0);
  let width = $state(0);
  let height = $state(0);

  function measure(instant = false) {
    const parent = el?.parentElement;
    if (!parent) return;
    const active = parent.querySelector<HTMLElement>(selector);
    if (!active) {
      visible = false;
      return;
    }

    const parentRect = parent.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    // Measure relative to the parent's padding box (where `position: absolute` top/left = 0 lives).
    const relX = activeRect.left - parentRect.left - parent.clientLeft + parent.scrollLeft;
    const relY = activeRect.top - parentRect.top - parent.clientTop + parent.scrollTop;

    if (variant === "bar") {
      if (axis === "y") {
        y = relY + (activeRect.height - barSize) / 2;
        height = barSize;
      } else {
        x = relX + (activeRect.width - barSize) / 2;
        width = barSize;
      }
    } else {
      x = relX;
      y = relY;
      width = activeRect.width;
      height = activeRect.height;
    }

    const wasVisible = untrack(() => visible);
    visible = true;
    if (instant || !wasVisible) {
      ready = false;
      // Wait two frames so the browser commits the initial geometry before turning transitions on.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ready = true;
        });
      });
    }
  }

  // Observe DOM attribute/layout changes without tearing down observers on every `key` change.
  $effect(() => {
    const parent = el?.parentElement;
    if (!parent) return;
    void selector;
    void axis;
    void variant;
    void barSize;

    measure(true);

    let lastW = parent.clientWidth;
    let lastH = parent.clientHeight;
    const resize = new ResizeObserver(() => {
      if (parent.clientWidth === lastW && parent.clientHeight === lastH) return;
      lastW = parent.clientWidth;
      lastH = parent.clientHeight;
      measure(true);
    });
    resize.observe(parent);

    const mutation = new MutationObserver(() => {
      measure(false);
    });
    mutation.observe(parent, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: [
        "aria-current",
        "aria-pressed",
        "data-current",
        "data-selected",
        "data-active",
        "class",
      ],
    });

    return () => {
      resize.disconnect();
      mutation.disconnect();
    };
  });

  // Animate smoothly whenever the caller's reactive `key` changes after initial mount.
  $effect(() => {
    void key;
    if (untrack(() => ready)) {
      measure(false);
    }
  });

  const inlineStyle = $derived.by(() => {
    if (variant === "bar") {
      return axis === "y"
        ? `transform: translateY(${y}px); height: ${height}px;`
        : `transform: translateX(${x}px); width: ${width}px;`;
    }
    return `transform: translate3d(${x}px, ${y}px, 0); width: ${width}px; height: ${height}px;`;
  });
</script>

<span
  bind:this={el}
  class={["ds-sliding-indicator", className]}
  data-axis={axis}
  data-variant={variant}
  data-ready={ready ? "" : undefined}
  data-visible={visible ? "" : undefined}
  style={inlineStyle}
  aria-hidden="true"
  {...rest}
></span>
