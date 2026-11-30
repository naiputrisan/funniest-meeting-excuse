// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes one line, the funniest excuse for skipping a meeting, to
// /output/entry.txt. Deterministic: no randomness, no I/O beyond the
// single write, no network. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, I can't make it — I'm stuck in an elevator with the only other person who didn't want to be in this meeting either.";

// The gate accepts 1–140 characters; fail loudly instead of shipping
// an entry the scorer would refuse.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
