<script lang="ts">
  import { Button } from "@ui-sdk/svelte/button";
  import { FilterChips, type FilterChipItem } from "@custom/filter-chips";

  const pool: FilterChipItem[] = [
    { id: "due", prefix: "Due", label: "Today" },
    { id: "list", prefix: "List", label: "OS Web" },
    { id: "notes", label: "Has notes" },
    { id: "repeat", label: "Repeating" },
    { id: "evening", label: "Evening", tone: "neutral" },
  ];

  let active = $state<FilterChipItem[]>(pool.slice(0, 2));

  const nextAvailable = $derived(
    pool.find((candidate) => !active.some((a) => a.id === candidate.id)),
  );

  function remove(id: string) {
    active = active.filter((item) => item.id !== id);
  }

  function addNext() {
    if (nextAvailable) active = [...active, nextAvailable];
  }
</script>

<FilterChips items={active} onremove={remove}>
  {#snippet trailing()}
    {#if nextAvailable}
      <Button data-size="sm" onclick={addNext}>+ {nextAvailable.label}</Button>
    {/if}
  {/snippet}
</FilterChips>
