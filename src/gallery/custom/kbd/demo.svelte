<script lang="ts">
  import { Kbd } from "@custom/kbd";

  const shortcuts = [
    { label: "Command menu", keys: ["⌘", "K"] },
    { label: "Open full page", keys: ["⇧", "↵"] },
    { label: "Go to Today", keys: ["G", "T"] },
    { label: "Move to Trash", keys: ["⌫"] },
  ];
</script>

<div data-slot="stack" style:width="min(100%, 24rem)">
  <div data-slot="row">
    <Kbd>Esc</Kbd>
    <Kbd keys={["⌘", "K"]} />
    <Kbd keys={["⌘", "⇧", "P"]} />
    <Kbd keys={["↑", "↓"]} />
  </div>
  <ul class="kbd-demo-list">
    {#each shortcuts as item (item.label)}
      <li>
        <span>{item.label}</span>
        <Kbd keys={item.keys} />
      </li>
    {/each}
  </ul>
</div>

<style>
  .kbd-demo-list {
    display: grid;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
    border: 1px solid var(--line-faint);
    border-radius: var(--radius-surface);
    background: var(--surface-2);
    overflow: hidden;
  }

  .kbd-demo-list li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-2) var(--space-3);
    font-size: var(--text-sm);
  }

  .kbd-demo-list li + li {
    border-top: 1px solid var(--line-faint);
  }
</style>
