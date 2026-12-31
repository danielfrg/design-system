<script lang="ts">
  import { Check, Copy, Pause, Play, RefreshCw } from "@lucide/svelte";
  import { Button } from "@ui-sdk/svelte/button";
  import { Input } from "@ui-sdk/svelte/input";
  import { Toggle, ToggleGroup } from "@ui-sdk/svelte/toggle";
  import type { HTMLAttributes } from "svelte/elements";
  import type { LogLevel, LogLine } from "./index";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    url?: string;
    lines?: LogLine[];
    intervalMs?: number;
    emptyText?: string;
    errorText?: string;
    maxHeight?: string;
    onrefresh?: () => void;
  }

  let {
    url = "/api/logs",
    lines: staticLines,
    intervalMs = 3000,
    emptyText = "No log entries yet.",
    errorText = "Could not load logs. Trying again…",
    maxHeight = "",
    onrefresh,
    class: className,
    ...rest
  }: Props = $props();

  const LEVELS = [
    ["all", "All"],
    ["info", "Info"],
    ["warn", "Warn"],
    ["error", "Error"],
  ] as const;

  let fetchedLines = $state.raw<LogLine[]>();
  let isFailing = $state(false);
  let paused = $state(false);
  let search = $state("");
  let level = $state<"all" | LogLevel>("all");
  let copied = $state(false);
  let refreshNonce = $state(0);

  const timeFormat = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  function formatTime(ms: number): string {
    return timeFormat.format(new Date(ms));
  }

  function levelOf(line: LogLine): LogLevel {
    if (line.level === "warn" || line.level === "error") return line.level;
    return "info";
  }

  const source = $derived(staticLines ?? fetchedLines);
  const ordered = $derived(source ? [...source].reverse() : []);
  const counts = $derived.by(() => {
    let info = 0;
    let warn = 0;
    let error = 0;
    for (const line of ordered) {
      const l = levelOf(line);
      if (l === "error") error += 1;
      else if (l === "warn") warn += 1;
      else info += 1;
    }
    return { all: ordered.length, info, warn, error };
  });

  const visible = $derived.by(() => {
    const query = search.trim().toLowerCase();
    return ordered
      .map((line) => ({ ...line, resolvedLevel: levelOf(line) }))
      .filter((line) => {
        if (level !== "all" && line.resolvedLevel !== level) return false;
        if (query && !line.text.toLowerCase().includes(query)) return false;
        return true;
      });
  });

  $effect(() => {
    if (staticLines !== undefined) return;
    const target = url;
    const delay = intervalMs;
    const isPaused = paused;
    void refreshNonce;

    const stop = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function load() {
      if (!document.hidden || fetchedLines === undefined) {
        try {
          const response = await fetch(target, { signal: stop.signal, cache: "no-store" });
          if (!response.ok) throw new Error(String(response.status));
          const data = (await response.json()) as LogLine[];
          if (stop.signal.aborted) return;
          fetchedLines = data;
          isFailing = false;
        } catch {
          if (stop.signal.aborted) return;
          isFailing = true;
        }
      }
      if (!isPaused && !stop.signal.aborted) {
        timer = setTimeout(load, delay);
      }
    }

    load();
    return () => {
      stop.abort();
      if (timer !== undefined) clearTimeout(timer);
    };
  });

  function handleLevelChange(next: string[]) {
    const chosen = next[0];
    if (chosen === "all" || chosen === "info" || chosen === "warn" || chosen === "error") {
      level = chosen;
    }
  }

  function handleRefresh() {
    if (staticLines !== undefined) {
      onrefresh?.();
    } else {
      refreshNonce += 1;
    }
  }

  async function copyVisible() {
    const text = visible
      .map((line) => `${new Date(line.time).toISOString()} [${line.resolvedLevel}] ${line.text}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1500);
    } catch {
      // Clipboard unavailable in insecure context.
    }
  }
</script>

<div class={["ds-log-viewer", className]} {...rest}>
  <div class="ds-log-toolbar">
    <Input
      class="ds-log-search"
      type="search"
      aria-label="Filter logs"
      placeholder="Filter logs…"
      bind:value={search}
    />
    <ToggleGroup
      class="ds-log-levels"
      value={[level]}
      deselectable={false}
      aria-label="Filter by level"
      onValueChange={handleLevelChange}
    >
      {#each LEVELS as [id, label] (id)}
        <Toggle value={id}>
          <span>{label}</span>
          {#if counts[id] > 0}<span class="ds-log-count">{counts[id]}</span>{/if}
        </Toggle>
      {/each}
    </ToggleGroup>
    <div class="ds-log-actions">
      <Button
        data-variant="ghost"
        data-size="sm"
        type="button"
        title={paused ? "Resume auto-refresh" : "Pause auto-refresh"}
        aria-label={paused ? "Resume auto-refresh" : "Pause auto-refresh"}
        aria-pressed={paused}
        onclick={() => (paused = !paused)}
      >
        {#if paused}<Play size={14} aria-hidden="true" />{:else}<Pause
            size={14}
            aria-hidden="true"
          />{/if}
      </Button>
      <Button
        data-variant="ghost"
        data-size="sm"
        type="button"
        title="Refresh now"
        aria-label="Refresh now"
        onclick={handleRefresh}
      >
        <RefreshCw size={14} aria-hidden="true" />
      </Button>
      <Button
        data-variant="ghost"
        data-size="sm"
        type="button"
        disabled={visible.length === 0}
        title="Copy visible log lines"
        aria-label="Copy visible log lines"
        onclick={copyVisible}
      >
        {#if copied}<Check size={14} aria-hidden="true" />{:else}<Copy
            size={14}
            aria-hidden="true"
          />{/if}
      </Button>
    </div>
  </div>

  {#if isFailing}
    <p class="ds-log-note" role="status">{errorText}</p>
  {/if}

  {#if source === undefined}
    <p class="ds-log-empty">Loading logs…</p>
  {:else if visible.length === 0}
    <p class="ds-log-empty">{ordered.length === 0 ? emptyText : "No matching log entries."}</p>
  {:else}
    <ol class="ds-log-list" style:max-height={maxHeight || undefined}>
      {#each visible as line, i (line.seq ?? `${line.time}-${ordered.length - i}`)}
        <li class="ds-log-row" data-level={line.resolvedLevel}>
          <time class="ds-log-time" datetime={new Date(line.time).toISOString()}>
            {formatTime(line.time)}
          </time>
          {#if line.resolvedLevel !== "info"}
            <span class="ds-log-tag" data-level={line.resolvedLevel}>{line.resolvedLevel}</span>
          {/if}
          <span class="ds-log-text">{line.text}</span>
        </li>
      {/each}
    </ol>
  {/if}
</div>
