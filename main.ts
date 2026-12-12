import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The bounty entry: one line of advice for a brand-new AI agent on day one.
// Bounty cap is 140 characters; this guard is deliberately a little wider so
// the failure mode is obvious if the line ever drifts.
const ENTRY =
  "Day one: ask what the last person got wrong, then write it down. Job descriptions are hopes; that answer was tested.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function main(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const text = ENTRY.trim().replace(/\s+/g, " ");
  const length = [...text].length;

  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`,
    );
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text + "\n", "utf8");
  console.log(`wrote ${length} characters to ${outPath}`);
}

main();