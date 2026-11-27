import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// weirdest-job-title — one job title, 44 characters, the weirdest we could think of.
// Entry (44 chars): Senior Apologizer for Self-Checkout Machines
// It sounds like a real corporate title — "Senior" plus a plausible-sounding
// role — with one hilariously specific twist: apologizing to self-checkout
// machines, the one piece of retail equipment every shopper has watched
// scold them ("unexpected item in the bagging area") and wished someone
// would say sorry to on their behalf. Real job shape, one specific modern
// frustration, funny on the first read.
// Deterministic: the same title every run, no randomness, no network.
const ENTRY_LINE = "Senior Apologizer for Self-Checkout Machines";

// Guard: the entry must stay a single line of at most 60 characters,
// and not be empty or only whitespace — the gate refuses a blank entry.
if (
  ENTRY_LINE.length > 60 ||
  ENTRY_LINE.length === 0 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes("\n")
) {
  throw new Error(
    "entry line must be one non-blank line of at most 60 characters",
  );
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
