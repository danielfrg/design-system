<script lang="ts">
  import { Spinner } from "@custom/spinner";
</script>

<div data-slot="stack">
  <div data-slot="row">
    <Spinner size={14} label="Loading small" />
    <Spinner size={20} label="Loading medium" />
    <Spinner size={32} label="Loading large" />
  </div>
  <div data-slot="row">
    <Spinner size={16} />
    <span data-slot="hint">Syncing records…</span>
  </div>
</div>
