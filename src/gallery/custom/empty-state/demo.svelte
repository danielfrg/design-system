<script lang="ts">
  import { Inbox, Plus } from "@lucide/svelte";
  import { Button } from "@ui-sdk/svelte/button";
  import { EmptyState } from "@custom/empty-state";
</script>

<div data-slot="stack" style:width="min(100%, 36rem)">
  <EmptyState
    title="No items yet"
    description="Create your first item or import an existing list to get started."
  >
    {#snippet icon()}<Inbox />{/snippet}
    <Button data-variant="solid">
      <Plus aria-hidden="true" />
      New item
    </Button>
  </EmptyState>

  <EmptyState
    title="No matching results"
    description="Try clearing a filter or broadening your search."
  />
</div>
