<script lang="ts">
  import {
    Calendar,
    Check,
    ChevronRight,
    Copy,
    FolderInput,
    Maximize2,
    RotateCcw,
    Trash2,
  } from "@lucide/svelte";
  import {
    createMenuController,
    Menu,
    MenuContent,
    MenuContextTrigger,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuSeparator,
    MenuSub,
    MenuSubContent,
    MenuSubTrigger,
    type MenuContentState,
  } from "@ui-sdk/svelte/menu";
  import { useLog } from "../../vendor/ui-sdk-examples/examples/shared/svelte/log";

  interface RowItem {
    id: string;
    title: string;
    group: string;
    due: string;
    done: boolean;
  }

  let rows = $state<RowItem[]>([
    { id: "1", title: "Review release notes", group: "Engineering", due: "Today", done: false },
    {
      id: "2",
      title: "Renew TLS certificates",
      group: "Infrastructure",
      due: "Tomorrow",
      done: false,
    },
    { id: "3", title: "Archive Q4 metrics", group: "Analytics", due: "Done", done: true },
  ]);

  const menu = createMenuController<RowItem>();
  const log = useLog();

  function handleAction(action: string) {
    const target = menu.getPayload();
    if (!target) return;
    if (action === "toggle") {
      rows = rows.map((row) => (row.id === target.id ? { ...row, done: !row.done } : row));
    } else if (action === "trash") {
      rows = rows.filter((row) => row.id !== target.id);
    } else if (action.startsWith("schedule:")) {
      const due = action.slice("schedule:".length);
      rows = rows.map((row) => (row.id === target.id ? { ...row, due } : row));
    }
    log(`${action} — ${target.title}`);
  }
</script>

<div class="ctx-list" role="list" aria-label="Items">
  {#each rows as row (row.id)}
    <MenuContextTrigger
      controller={menu}
      payload={row}
      tabindex={0}
      role="listitem"
      class="ctx-row"
      data-done={row.done ? "" : undefined}
    >
      <span class="ctx-row__title">{row.title}</span>
      <span class="ctx-row__meta">{row.group}</span>
      <span class="ctx-row__due">{row.due}</span>
    </MenuContextTrigger>
  {/each}
</div>

<Menu controller={menu} onAction={handleAction}>
  <MenuContent>
    {#snippet children(state: MenuContentState<RowItem>)}
      {#if state.payload}
        <MenuGroup>
          <MenuGroupLabel>{state.payload.title}</MenuGroupLabel>
          <MenuItem value="open">
            <Maximize2 aria-hidden="true" />
            Open details
            <kbd data-slot="kbd">↵</kbd>
          </MenuItem>
          <MenuItem value="toggle">
            {#if state.payload.done}
              <RotateCcw aria-hidden="true" />
              Reopen
            {:else}
              <Check aria-hidden="true" />
              Mark complete
            {/if}
            <kbd data-slot="kbd">Space</kbd>
          </MenuItem>
          <MenuSub>
            <MenuSubTrigger>
              <Calendar aria-hidden="true" />
              Schedule
              <ChevronRight aria-hidden="true" />
            </MenuSubTrigger>
            <MenuSubContent>
              <MenuItem value="schedule:Today">Today</MenuItem>
              <MenuItem value="schedule:Tomorrow">Tomorrow</MenuItem>
              <MenuItem value="schedule:Next week">Next week</MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuItem value="move">
            <FolderInput aria-hidden="true" />
            Move to group…
            <kbd data-slot="kbd">M</kbd>
          </MenuItem>
          <MenuItem value="duplicate">
            <Copy aria-hidden="true" />
            Duplicate
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem value="trash" data-destructive="">
          <Trash2 aria-hidden="true" />
          Move to Trash
          <kbd data-slot="kbd">⌫</kbd>
        </MenuItem>
      {/if}
    {/snippet}
  </MenuContent>
</Menu>

<style>
  .ctx-list {
    display: grid;
    width: min(100%, 34rem);
    border: 1px solid var(--line-faint);
    border-radius: var(--radius-surface);
    background: var(--surface-1);
    overflow: hidden;
  }

  :global([data-slot="menu-context-trigger"].ctx-row) {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    min-height: 40px;
    padding: 0 var(--space-4);
    font-size: var(--text-sm);
    cursor: default;
    user-select: none;
    transition: background var(--duration);
  }

  :global([data-slot="menu-context-trigger"].ctx-row + [data-slot="menu-context-trigger"].ctx-row) {
    border-top: 1px solid var(--line-faint);
  }

  :global([data-slot="menu-context-trigger"].ctx-row:hover),
  :global([data-slot="menu-context-trigger"].ctx-row[data-open]) {
    background: var(--tint);
  }

  :global([data-slot="menu-context-trigger"].ctx-row[data-done]) .ctx-row__title {
    color: var(--muted);
    text-decoration: line-through;
  }

  .ctx-row__title {
    flex: 1;
    min-width: 0;
    color: var(--ink);
    font-weight: 500;
  }

  .ctx-row__meta,
  .ctx-row__due {
    color: var(--muted);
    font-size: var(--text-xs);
  }
</style>
