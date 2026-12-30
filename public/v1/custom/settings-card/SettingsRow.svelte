<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    title: string;
    description?: string;
    children?: Snippet;
  }

  let { title, description = "", class: className, children, ...rest }: Props = $props();
</script>

<div class={["ds-settings-row", className]} {...rest}>
  <div class="ds-settings-row-text">
    <strong class="ds-settings-row-title">{title}</strong>
    {#if description}<span class="ds-settings-row-description">{description}</span>{/if}
  </div>
  {#if children}
    <div class="ds-settings-row-control">
      {@render children()}
    </div>
  {/if}
</div>
