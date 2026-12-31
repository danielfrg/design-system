<script lang="ts">
  import {
    Pagination,
    PaginationItem,
    PaginationLink,
    PaginationList,
  } from "@ui-sdk/svelte/pagination";
  import { Tabs, TabsList, TabsTab } from "@ui-sdk/svelte/tabs";
  import { SlidingIndicator } from "@custom/sliding-indicator";

  let nav = $state("today");
  let page = $state(3);
  let month = $state("dec");
</script>

<div data-slot="stack" style="gap: 20px">
  <Tabs bind:value={month}>
    <TabsList class="ds-segmented">
      <SlidingIndicator axis="x" variant="card" key={month} />
      <TabsTab value="oct">Oct</TabsTab>
      <TabsTab value="nov">Nov</TabsTab>
      <TabsTab value="dec">Dec</TabsTab>
    </TabsList>
  </Tabs>

  <Pagination bind:page pageCount={6} aria-label="Demo pagination">
    <PaginationList class="ds-gliding-pagination">
      <SlidingIndicator axis="x" variant="card" key={page} />
      {#each [1, 2, 3, 4, 5, 6] as n (n)}
        <PaginationItem>
          <PaginationLink data-variant="ghost" page={n} />
        </PaginationItem>
      {/each}
    </PaginationList>
  </Pagination>

  <div data-slot="row" style="align-items: stretch; gap: 16px">
    <nav
      class="ds-sliding-host"
      aria-label="Rail example"
      style="display: grid; gap: 4px; padding-left: 8px"
    >
      <SlidingIndicator axis="y" variant="bar" key={nav} />
      {#each ["inbox", "today", "upcoming"] as item (item)}
        <button
          type="button"
          data-slot="button"
          data-variant="ghost"
          aria-current={nav === item ? "page" : undefined}
          onclick={() => (nav = item)}
          style="justify-content: flex-start; text-transform: capitalize"
        >
          {item}
        </button>
      {/each}
    </nav>

    <nav
      class="ds-sliding-host"
      aria-label="Sidebar example"
      style="display: grid; gap: 2px; min-width: 160px"
    >
      <SlidingIndicator axis="y" variant="pill" key={nav} />
      {#each ["inbox", "today", "upcoming"] as item (item)}
        <button
          type="button"
          data-slot="button"
          data-variant="ghost"
          aria-current={nav === item ? "page" : undefined}
          onclick={() => (nav = item)}
          style="height: 30px; min-height: 0; padding: 0 10px; justify-content: flex-start; text-transform: capitalize; background: transparent"
        >
          {item}
        </button>
      {/each}
    </nav>
  </div>
</div>
