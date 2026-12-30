<script lang="ts">
  import { Button } from "@ui-sdk/svelte/button";
  import { Field, FieldLabel } from "@ui-sdk/svelte/field";
  import { Input } from "@ui-sdk/svelte/input";
  import { Modal } from "@custom/modal";

  let active = $state<"sm" | "md" | "lg" | null>(null);
  let name = $state("Production cluster");
</script>

<div data-slot="row">
  <Button onclick={() => (active = "sm")}>Small modal</Button>
  <Button onclick={() => (active = "md")}>Medium modal</Button>
  <Button onclick={() => (active = "lg")}>Large modal</Button>
</div>

{#if active === "sm"}
  <Modal
    size="sm"
    title="Rename workspace"
    description="Choose a short name shown in the sidebar."
    onclose={() => (active = null)}
  >
    <Field name="workspace">
      <FieldLabel>Name</FieldLabel>
      <Input bind:value={name} style="width: 100%" />
    </Field>
    {#snippet footer()}
      <Button onclick={() => (active = null)}>Cancel</Button>
      <Button data-variant="solid" onclick={() => (active = null)}>Save</Button>
    {/snippet}
  </Modal>
{:else if active === "md"}
  <Modal
    size="md"
    title="Edit service"
    description="Update the display name and endpoint configuration."
    onclose={() => (active = null)}
  >
    <div data-slot="stack" style="align-items: stretch">
      <Field name="service-name">
        <FieldLabel>Service</FieldLabel>
        <Input defaultValue="grafana" style="width: 100%" />
      </Field>
      <Field name="service-url">
        <FieldLabel>URL</FieldLabel>
        <Input defaultValue="https://grafana.example.com" style="width: 100%" />
      </Field>
    </div>
    {#snippet footer()}
      <Button onclick={() => (active = null)}>Cancel</Button>
      <Button data-variant="solid" onclick={() => (active = null)}>Save changes</Button>
    {/snippet}
  </Modal>
{:else if active === "lg"}
  <Modal
    size="lg"
    title="Release summary"
    description="Larger dialogs hold wider previews, logs, or multi-column forms."
    onclose={() => (active = null)}
  >
    <p style="margin: 0; color: var(--muted); font-size: var(--text-sm)">
      All services passed health checks across 3 nodes. No migrations are pending.
    </p>
    {#snippet footer()}
      <Button data-variant="solid" onclick={() => (active = null)}>Done</Button>
    {/snippet}
  </Modal>
{/if}
