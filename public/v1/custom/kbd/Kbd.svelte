<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLElement> {
    keys?: readonly string[];
    children?: Snippet;
  }

  let { keys, class: className, children, ...rest }: Props = $props();
</script>

{#if keys}
  <span class={["ds-kbd-group", className]} aria-hidden="true" {...rest}>
    {#each keys as key, index (index)}<kbd class="ds-kbd">{key}</kbd>{/each}
  </span>
{:else}
  <kbd class={["ds-kbd", className]} {...rest}>{@render children?.()}</kbd>
{/if}
