<script lang="ts">
  import { CheckIcon, AlertCircleIcon } from "@lucide/svelte";
  import { Button } from "@ui-sdk/svelte/button";
  import type { ComponentProps, Snippet } from "svelte";

  export type MorphState = "idle" | "loading" | "done" | "error";

  interface Props extends Omit<ComponentProps<typeof Button>, "children" | "disabled"> {
    /** Current button phase. */
    state?: MorphState;
    disabled?: boolean;
    /** Optional accessible/visible label shown beside the radial spinner while loading. */
    loadingLabel?: string;
    /** Label shown once the action succeeds. */
    doneLabel?: string;
    /** Label shown when the action fails. */
    errorLabel?: string;
    /** ui-sdk button variant (defaults to "solid"). */
    "data-variant"?: "solid" | "outline" | "ghost" | "link";
    children?: Snippet;
  }

  let {
    state = "idle",
    loadingLabel,
    doneLabel = "Saved",
    errorLabel = "Failed",
    "data-variant": variant = "solid",
    disabled,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<Button
  data-variant={variant}
  class={["ds-morph-btn", className]}
  data-morph-state={state}
  aria-busy={state === "loading" ? "true" : undefined}
  disabled={disabled || state === "loading"}
  {...rest}
>
  <span class="ds-morph-stack">
    <span
      class="ds-morph-layer"
      data-active={state === "idle" ? "true" : "false"}
      aria-hidden={state !== "idle"}
    >
      {@render children?.()}
    </span>

    <span
      class="ds-morph-layer"
      data-active={state === "loading" ? "true" : "false"}
      aria-hidden={state !== "loading"}
    >
      <svg
        class="ds-morph-spinner"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <line x1="12" y1="2" x2="12" y2="6" opacity="1" />
        <line x1="19.07" y1="4.93" x2="16.24" y2="7.76" opacity="0.88" />
        <line x1="22" y1="12" x2="18" y2="12" opacity="0.75" />
        <line x1="19.07" y1="19.07" x2="16.24" y2="16.24" opacity="0.6" />
        <line x1="12" y1="22" x2="12" y2="18" opacity="0.45" />
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" opacity="0.32" />
        <line x1="2" y1="12" x2="6" y2="12" opacity="0.2" />
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" opacity="0.1" />
      </svg>
      {#if loadingLabel}<span>{loadingLabel}</span>{/if}
    </span>

    <span
      class="ds-morph-layer"
      data-active={state === "done" ? "true" : "false"}
      aria-hidden={state !== "done"}
    >
      <CheckIcon aria-hidden="true" />
      <span>{doneLabel}</span>
    </span>

    <span
      class="ds-morph-layer"
      data-active={state === "error" ? "true" : "false"}
      aria-hidden={state !== "error"}
    >
      <AlertCircleIcon aria-hidden="true" />
      <span>{errorLabel}</span>
    </span>
  </span>
</Button>
