<script lang="ts">
  import { XIcon } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import { flip } from "svelte/animate";
  import { cubicOut } from "svelte/easing";
  import type { HTMLAttributes } from "svelte/elements";
  import { scale } from "svelte/transition";

  export interface FilterChipItem {
    id: string;
    label: string;
    /** Optional prefix shown muted before the value (e.g. "Due"). */
    prefix?: string;
    /** Accent tone (default) or neutral surface pill. */
    tone?: "accent" | "neutral";
  }

  interface Props extends HTMLAttributes<HTMLDivElement> {
    items: readonly FilterChipItem[];
    onremove?: (id: string) => void;
    /** Optional trailing control, such as a "+ Add filter" trigger. */
    trailing?: Snippet;
  }

  let { items, onremove, trailing, class: className, ...rest }: Props = $props();

  function reducedMotion(): boolean {
    return (
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function inParams() {
    return reducedMotion()
      ? { duration: 100, start: 1, opacity: 0 }
      : { duration: 220, start: 0.84, opacity: 0, easing: cubicOut };
  }

  function outParams() {
    return reducedMotion()
      ? { duration: 90, start: 1, opacity: 0 }
      : { duration: 150, start: 0.84, opacity: 0, easing: cubicOut };
  }
</script>

<div class={["ds-filter-chips", className]} {...rest}>
  {#each items as item (item.id)}
    <span
      class="ds-filter-chip"
      data-tone={item.tone ?? "accent"}
      in:scale={inParams()}
      out:scale={outParams()}
      animate:flip={{ duration: reducedMotion() ? 0 : 220, easing: cubicOut }}
    >
      {#if item.prefix}<em class="ds-filter-chip-prefix">{item.prefix}</em>{/if}
      <span class="ds-filter-chip-label">{item.label}</span>
      {#if onremove}
        <button
          type="button"
          class="ds-filter-chip-remove"
          aria-label={`Remove ${item.prefix ? `${item.prefix} ` : ""}${item.label}`}
          onclick={() => onremove(item.id)}
        >
          <XIcon aria-hidden="true" />
        </button>
      {/if}
    </span>
  {/each}
  {#if trailing}
    <span class="ds-filter-chips-trailing">{@render trailing()}</span>
  {/if}
</div>
