<script lang="ts">
  import { Button } from "@ui-sdk/svelte/button";
  import { Checkbox, CheckboxIndicator } from "@ui-sdk/svelte/checkbox";
  import { Check } from "@lucide/svelte";
  import { ConfirmDialog } from "@custom/confirm-dialog";
  import { useLog } from "../../vendor/ui-sdk-examples/examples/shared/svelte/log";

  const log = useLog();
  let mode = $state<"delete" | "async" | null>(null);
  let failRequest = $state(false);

  async function runAsync() {
    await new Promise((resolve) => setTimeout(resolve, 700));
    if (failRequest) throw new Error("Server returned 503 Service Unavailable.");
    log("Archived item");
  }
</script>

<div data-slot="stack">
  <div data-slot="row">
    <Button data-variant="destructive" onclick={() => (mode = "delete")}>Delete item</Button>
    <Button onclick={() => (mode = "async")}>Async confirm</Button>
  </div>
  <label data-slot="label" style="display: inline-flex; align-items: center; gap: var(--space-2)">
    <Checkbox bind:checked={failRequest}>
      <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
    </Checkbox>
    Simulate failure on async confirm
  </label>
</div>

{#if mode === "delete"}
  <ConfirmDialog
    title="Delete API token?"
    description="Any client using this token will lose access immediately. This cannot be undone."
    confirmLabel="Delete token"
    onconfirm={() => log("Deleted token")}
    onclose={() => (mode = null)}
  />
{:else if mode === "async"}
  <ConfirmDialog
    title="Archive project?"
    description="Completed records stay readable in history, and active jobs are paused."
    confirmLabel="Archive"
    busyLabel="Archiving…"
    destructive={false}
    onconfirm={runAsync}
    onclose={() => (mode = null)}
  />
{/if}
