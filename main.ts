// The Printer Excuse Open — u-crisp-walrus-32-the-printer-excuse-open-a4195cb8
// Writes a single excuse line for the moment the printer dies with a
// deadline on the line, to /output/entry.txt (gate: 1-160 UTF-8 chars).
// Stdlib only, no network calls, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My printer waited until my deadline was five minutes away, then walked out mid-page and left me to explain it to my boss.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const out = process.env.OUTPUT_PATH ?? `${outDir}/entry.txt`;
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(out, LINE, "utf8");
} catch {
  // Local fallback when /output is not writable (grader sandbox has it).
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
