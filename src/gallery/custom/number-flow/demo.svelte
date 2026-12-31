<script lang="ts">
  import { Button } from "@ui-sdk/svelte/button";
  import { NumberFlow, NumberStepper } from "@custom/number-flow";

  let calories = $state(1420);
  let budget = $state(4850);
  let servings = $state<number | null>(4);
</script>

<div data-slot="stack">
  <div data-slot="row">
    <strong style="font-size: 24px; letter-spacing: -0.02em">
      <NumberFlow value={calories} suffix=" kcal" />
    </strong>
    <Button onclick={() => (calories = Math.max(0, calories - 220))}>−220</Button>
    <Button data-variant="solid" onclick={() => (calories += 220)}>+220</Button>
  </div>

  <div data-slot="row">
    <strong style="font-size: 22px; letter-spacing: -0.02em">
      <NumberFlow
        value={budget}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        locale="en-US"
      />
    </strong>
    <Button onclick={() => (budget = 3920)}>Oct</Button>
    <Button onclick={() => (budget = 4215)}>Nov</Button>
    <Button onclick={() => (budget = 4850)}>Dec</Button>
  </div>

  <div data-slot="row">
    <NumberStepper bind:value={servings} min={1} max={24} aria-label="Servings" />
    <span data-slot="hint">Built on @ui-sdk/svelte/number-input with centered rolling digits.</span>
  </div>
</div>
