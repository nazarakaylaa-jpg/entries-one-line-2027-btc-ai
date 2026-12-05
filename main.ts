// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, falsifiable one-line prediction to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin ends 2027 above $300,000, the year an AI agent settles the first $1 billion deal on-chain with zero human signatures.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
