export { default as LogViewer } from "./LogViewer.svelte";

export type LogLevel = "info" | "warn" | "error";

export interface LogLine {
  seq?: number;
  time: number;
  level?: LogLevel | string;
  text: string;
}
