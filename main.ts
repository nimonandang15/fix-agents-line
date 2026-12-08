// fix-agents-line: writes one system-prompt line for AI coding agents to /output/entry.txt.
// The line targets the hallucinated-API failure mode: it forces the agent to verify
// a call against the real installed package and quote the file:line it checked,
// instead of inventing an API from memory.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Never call an API from memory: open the installed package, read the real signature, quote the file:line in your reply, and if it doesn't exist, say so instead of inventing it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt: ${LINE}`);
