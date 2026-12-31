<script lang="ts">
  import { MinusIcon, PlusIcon } from "@lucide/svelte";
  import {
    NumberInput,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputGroup,
    NumberInputIncrement,
  } from "@ui-sdk/svelte/number-input";
  import type { ClassValue } from "svelte/elements";
  import NumberFlow from "./NumberFlow.svelte";

  interface Props {
    value?: number | null;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    format?: Intl.NumberFormatOptions;
    locale?: string;
    name?: string;
    disabled?: boolean;
    readOnly?: boolean;
    "aria-label"?: string;
    decrementLabel?: string;
    incrementLabel?: string;
    onValueChange?: (value: number | null) => void;
    onValueCommit?: (value: number | null) => void;
    class?: ClassValue;
  }

  let {
    value = $bindable<number | null | undefined>(undefined),
    defaultValue = 1,
    min,
    max,
    step = 1,
    format,
    locale,
    name,
    disabled = false,
    readOnly = false,
    "aria-label": ariaLabel = "Quantity",
    decrementLabel = "Decrease",
    incrementLabel = "Increase",
    onValueChange,
    onValueCommit,
    class: className,
  }: Props = $props();

  let internal = $state<number | null | undefined>(undefined);
  const shown = $derived(
    value !== undefined ? (value ?? 0) : internal !== undefined ? (internal ?? 0) : defaultValue,
  );

  function handleChange(next: number | null) {
    internal = next;
    onValueChange?.(next);
  }
</script>

<NumberInput
  bind:value
  {defaultValue}
  {min}
  {max}
  {step}
  {format}
  {locale}
  {name}
  {disabled}
  {readOnly}
  onValueChange={handleChange}
  onValueCommit={(next) => onValueCommit?.(next)}
  class={["ds-stepper", className]}
>
  <NumberInputGroup class="ds-stepper-group">
    <NumberInputDecrement class="ds-stepper-btn" aria-label={decrementLabel}>
      <MinusIcon aria-hidden="true" />
    </NumberInputDecrement>

    <span class="ds-stepper-readout">
      <NumberInputControl class="ds-stepper-input" aria-label={ariaLabel} />
      <NumberFlow class="ds-stepper-flow" value={shown} {format} {locale} />
    </span>

    <NumberInputIncrement class="ds-stepper-btn" aria-label={incrementLabel}>
      <PlusIcon aria-hidden="true" />
    </NumberInputIncrement>
  </NumberInputGroup>
</NumberInput>
