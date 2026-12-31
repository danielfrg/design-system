<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** Whether the content is expanded. */
    open: boolean;
    children?: Snippet;
  }

  let { open, class: className, children, ...rest }: Props = $props();
</script>

<div
  class={["ds-disclosure", className]}
  data-open={open ? "true" : "false"}
  aria-hidden={!open}
  inert={!open}
  {...rest}
>
  <div class="ds-disclosure-inner">
    {@render children?.()}
  </div>
</div>
