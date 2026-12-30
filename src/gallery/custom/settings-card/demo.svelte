<script lang="ts">
  import { Check, ChevronDown } from "@lucide/svelte";
  import { Button } from "@ui-sdk/svelte/button";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectItemIndicator,
    SelectTrigger,
    SelectValue,
  } from "@ui-sdk/svelte/select";
  import { Switch, SwitchThumb } from "@ui-sdk/svelte/switch";
  import { SettingsCard, SettingsRow } from "@custom/settings-card";
  import { StatusBadge } from "@custom/status-badge";

  let autoSync = $state(true);
  let interval = $state("15m");
  const intervals = [
    { value: "5m", label: "Every 5 minutes" },
    { value: "15m", label: "Every 15 minutes" },
    { value: "1h", label: "Every hour" },
  ];
</script>

<div data-slot="stack" style:width="min(100%, 40rem)">
  <SettingsCard
    title="Background sync"
    description="Control how often this client refreshes data from the server."
  >
    {#snippet meta()}
      <StatusBadge tone="success">Connected</StatusBadge>
    {/snippet}
    <SettingsRow
      title="Automatic refresh"
      description="Keep views up to date while the window is open."
    >
      <Switch bind:checked={autoSync} aria-label="Automatic refresh">
        <SwitchThumb />
      </Switch>
    </SettingsRow>
    <SettingsRow title="Refresh interval" description="How often background checks run.">
      <Select
        items={intervals}
        value={interval}
        onValueChange={(next) => {
          if (typeof next === "string") interval = next;
        }}
      >
        <SelectTrigger aria-label="Refresh interval" style="min-width: 11rem">
          <SelectValue />
          <ChevronDown aria-hidden="true" />
        </SelectTrigger>
        <SelectContent>
          {#each intervals as item (item.value)}
            <SelectItem value={item.value}>
              {item.label}
              <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
            </SelectItem>
          {/each}
        </SelectContent>
      </Select>
    </SettingsRow>
    <SettingsRow title="Clear local cache" description="Removes cached metadata on this device.">
      <Button data-variant="destructive" data-size="sm">Clear cache</Button>
    </SettingsRow>
  </SettingsCard>
</div>
