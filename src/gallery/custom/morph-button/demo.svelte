<script lang="ts">
  import { MorphButton, type MorphState } from "@custom/morph-button";

  let saveState = $state<MorphState>("idle");
  let restartState = $state<MorphState>("idle");

  function run(setter: (next: MorphState) => void) {
    setter("loading");
    setTimeout(() => {
      setter("done");
      setTimeout(() => setter("idle"), 1400);
    }, 1000);
  }
</script>

<div data-slot="row">
  <MorphButton state={saveState} doneLabel="Saved" onclick={() => run((s) => (saveState = s))}>
    Save changes
  </MorphButton>

  <MorphButton
    data-variant="outline"
    state={restartState}
    loadingLabel="Restarting…"
    doneLabel="Restarted"
    onclick={() => run((s) => (restartState = s))}
  >
    Restart workload
  </MorphButton>
</div>
