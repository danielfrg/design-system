<script lang="ts">
  import { LogViewer, type LogLine } from "../../../../public/v1/custom/log-viewer";

  const now = Date.now();
  const sample: LogLine[] = [
    {
      seq: 1,
      time: now - 180_000,
      level: "info",
      text: "Server is listening on http://127.0.0.1:8080",
    },
    { seq: 2, time: now - 120_000, level: "info", text: "Worker pool started with 4 threads" },
    {
      seq: 3,
      time: now - 45_000,
      level: "warn",
      text: "Upstream calendar sync timed out; retrying in 30s",
    },
    {
      seq: 4,
      time: now - 10_000,
      level: "error",
      text: "Failed to fetch feed from https://example.com/status",
    },
  ];
</script>

<div class="log-viewer-demo">
  <LogViewer lines={sample} maxHeight="16rem" />
</div>

<style>
  .log-viewer-demo {
    width: 100%;
    min-height: 12rem;
  }
</style>
