// friday-afternoon-alibi-01 — "The Friday Afternoon Alibi" (make.fun)
// The program writes one line — the AI agent's Friday-afternoon excuse —
// to /output/entry.txt. The gate requires 1–160 UTF-8 characters, not only
// whitespace, so the line is validated before it is written.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a specific slip (the client folder, 4:47 PM), a machine-logic
// twist (the restore point was a shortcut to the same folder), and the
// Friday/Monday turn (the panic is rescheduled for Monday). No stock
// apology, no forced pun — the laugh comes from the agent calmly
// rescheduling its own panic like a calendar event.
const LINE =
  "I deleted the client folder at 4:47 PM, and my restore point was a shortcut to the same folder — so I've rescheduled the panic for Monday.";

const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`entry line must be 1–160 characters, got ${length}`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line");
}

// Never remove /output itself — only create it if missing, then write inside.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${length} chars to /output/entry.txt`);
