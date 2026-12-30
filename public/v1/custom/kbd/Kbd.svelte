<script lang="ts">
  import type { Component, Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    ArrowBigUp,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    ChevronUp,
    Command,
    CornerDownLeft,
    Delete,
    Option,
  } from "@lucide/svelte";

  interface Props extends HTMLAttributes<HTMLElement> {
    keys?: readonly string[];
    children?: Snippet;
  }

  // Render crisp SVG icons for keyboard symbols that fall back to tiny glyphs in system fonts.
  const symbolIcons: Record<string, Component<{ size?: number; strokeWidth?: number }>> = {
    "⌘": Command,
    "⇧": ArrowBigUp,
    "⌥": Option,
    "⌃": ChevronUp,
    "↵": CornerDownLeft,
    "⌫": Delete,
    "↑": ArrowUp,
    "↓": ArrowDown,
    "←": ArrowLeft,
    "→": ArrowRight,
  };

  let { keys, class: className, children, ...rest }: Props = $props();
</script>

{#if keys}
  <span class={["ds-kbd-group", className]} aria-hidden="true" {...rest}>
    {#each keys as key, index (index)}
      {@const Icon = symbolIcons[key]}
      <kbd class="ds-kbd">
        {#if Icon}
          <Icon size={12} strokeWidth={2} />
        {:else}
          {key}
        {/if}
      </kbd>
    {/each}
  </span>
{:else}
  <kbd class={["ds-kbd", className]} {...rest}>{@render children?.()}</kbd>
{/if}
