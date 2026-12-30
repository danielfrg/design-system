<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLElement> {
    title?: string;
    description?: string;
    meta?: Snippet;
    children: Snippet;
  }

  let { title = "", description = "", meta, class: className, children, ...rest }: Props = $props();
</script>

<section class={["ds-settings-section", className]} {...rest}>
  {#if title || meta || description}
    <div class="ds-settings-header">
      <div class="ds-settings-header-row">
        {#if title}<h2 class="ds-settings-title">{title}</h2>{/if}
        {#if meta}<div class="ds-settings-meta">{@render meta()}</div>{/if}
      </div>
      {#if description}<p class="ds-settings-description">{description}</p>{/if}
    </div>
  {/if}
  <div class="ds-settings-card">
    {@render children()}
  </div>
</section>
