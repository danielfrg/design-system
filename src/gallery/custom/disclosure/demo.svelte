<script lang="ts">
  import { ChevronDownIcon } from "@lucide/svelte";
  import { Disclosure } from "@custom/disclosure";

  let open = $state(true);
</script>

<div data-slot="stack">
  <button
    type="button"
    data-slot="button"
    data-variant="ghost"
    aria-expanded={open}
    onclick={() => (open = !open)}
    style="justify-content: space-between; width: 100%"
  >
    <span>Groceries · $520 / $750</span>
    <ChevronDownIcon
      aria-hidden="true"
      style={`transition: transform var(--dur-base) var(--ease-spring-snappy); transform: rotate(${open ? 180 : 0}deg)`}
    />
  </button>

  <Disclosure {open}>
    <div data-slot="card" style="padding: 12px 14px; display: grid; gap: 6px; font-size: 13px">
      <div data-slot="row" style="justify-content: space-between">
        <span>Trader Joe’s</span>
        <strong>$141.80</strong>
      </div>
      <div data-slot="row" style="justify-content: space-between">
        <span>Bakery Co</span>
        <strong>$32.50</strong>
      </div>
    </div>
  </Disclosure>
</div>
