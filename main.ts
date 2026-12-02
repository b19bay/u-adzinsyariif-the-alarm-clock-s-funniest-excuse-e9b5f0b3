// The Alarm Clock's Funniest Excuse — the clock defends itself:
// nine rings, nine snoozes, and a morning that is not its fault.
// The program writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang nine times and you snoozed me nine times. The morning is innocent, and so am I.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
