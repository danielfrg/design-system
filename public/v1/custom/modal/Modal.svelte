<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue } from "svelte/elements";
  import { X } from "@lucide/svelte";
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
  } from "@ui-sdk/svelte/dialog";

  interface Props {
    open?: boolean;
    title: string;
    description?: string;
    size?: "sm" | "md" | "lg";
    closable?: boolean;
    closeLabel?: string;
    onclose?: () => void;
    class?: ClassValue;
    children: Snippet;
    footer?: Snippet;
  }

  let {
    open = $bindable(true),
    title,
    description = "",
    size = "md",
    closable = true,
    closeLabel = "Close",
    onclose,
    class: className,
    children,
    footer,
  }: Props = $props();

  // One Escape press can arrive twice (from a field and from the dialog); count it once.
  let lastClose = 0;
  function requestClose() {
    const now = Date.now();
    if (now - lastClose < 100) return;
    lastClose = now;
    if (onclose) onclose();
    else open = false;
  }
</script>

<Dialog
  {open}
  dismissible={closable}
  onOpenChange={(next, details) => {
    if (next) {
      open = true;
      return;
    }
    details.cancel();
    requestClose();
  }}
>
  <DialogBackdrop />
  <DialogContent class={["ds-modal", className]} data-size={size}>
    <div data-slot="stack" class="ds-modal-header">
      <DialogTitle>{title}</DialogTitle>
      {#if description}<DialogDescription>{description}</DialogDescription>{/if}
    </div>
    <div class="ds-modal-body">{@render children()}</div>
    {#if footer}<div data-slot="row" class="ds-modal-footer">{@render footer()}</div>{/if}
    {#if closable}
      <DialogClose aria-label={closeLabel}><X aria-hidden="true" /></DialogClose>
    {/if}
  </DialogContent>
</Dialog>
