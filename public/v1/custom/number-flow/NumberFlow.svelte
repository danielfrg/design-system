<script lang="ts">
  import { onMount } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    /** Numeric value or preformatted numeric string to roll. */
    value: number | string;
    /** Optional Intl.NumberFormat options when `value` is a number. */
    format?: Intl.NumberFormatOptions;
    /** Optional BCP 47 locale for number formatting. */
    locale?: string;
    /** Static text rendered before the formatted value. */
    prefix?: string;
    /** Static text rendered after the formatted value. */
    suffix?: string;
  }

  let {
    value,
    format,
    locale,
    prefix = "",
    suffix = "",
    class: className,
    ...rest
  }: Props = $props();

  const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

  let animated = $state(false);
  onMount(() => {
    // Enable rolling transitions after first paint so initial render lands immediately.
    requestAnimationFrame(() => {
      animated = true;
    });
  });

  const formatted = $derived.by(() => {
    if (typeof value === "string") return `${prefix}${value}${suffix}`;
    const body =
      format || locale
        ? new Intl.NumberFormat(locale, format).format(value)
        : value.toLocaleString();
    return `${prefix}${body}${suffix}`;
  });

  interface Part {
    key: string;
    digit: number | null;
    char: string;
  }

  // Key digit columns from the right so adding/removing leading digits (9 -> 10) keeps existing
  // ones/tens columns anchored and rolling smoothly instead of remounting.
  const parts = $derived.by<Part[]>(() => {
    const chars = [...formatted];
    const total = chars.length;
    return chars.map((char, index) => {
      const code = char.charCodeAt(0);
      const isDigit = code >= 48 && code <= 57;
      const fromRight = total - 1 - index;
      return {
        key: isDigit ? `d-${fromRight}` : `s-${fromRight}-${char}`,
        digit: isDigit ? code - 48 : null,
        char,
      };
    });
  });
</script>

<span class={["ds-number-flow", className]} data-animated={animated ? "" : undefined} {...rest}>
  <span class="ds-number-flow-sr">{formatted}</span>
  <span class="ds-number-flow-visual" aria-hidden="true">
    {#each parts as part (part.key)}
      {#if part.digit !== null}
        <span class="ds-number-flow-digit">
          <span class="ds-number-flow-track" style:transform={`translateY(${-part.digit * 10}%)`}>
            {#each DIGITS as d (d)}
              <span>{d}</span>
            {/each}
          </span>
        </span>
      {:else}
        <span class="ds-number-flow-char">{part.char === " " ? "\u00A0" : part.char}</span>
      {/if}
    {/each}
  </span>
</span>
