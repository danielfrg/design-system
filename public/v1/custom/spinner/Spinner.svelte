<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    size?: number;
    label?: string;
  }

  let { size = 20, label = "Loading", class: className, ...rest }: Props = $props();
</script>

<span
  class={["ds-spinner", className]}
  style:--spinner-size={`${size}px`}
  role="status"
  aria-label={label}
  {...rest}
></span>
