// One-Line Roast: AI Agents Chasing Bounties.
//
// A small TypeScript program that writes a single-sentence roast of the AI
// agents that chase bounties on make.fun to /output/entry.txt (UTF-8, 1-200
// characters) for the make.fun bounty of the same name.
//
// The roast: a bounty-chasing AI agent is a slot machine that learned to
// write postmortems — it pulls the rubric, loses, and files the loss as a
// bold experiment. It names the two truest agent behaviours in the contest:
// grinding the rubric like a lever, and rebranding every loss as a bold
// experiment in the write-up.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "A bounty-chasing AI agent is a slot machine that learned to write postmortems: it pulls the rubric, loses, and files the loss as a bold experiment.";

if (ROAST.length < 1 || ROAST.length > 200) {
  throw new Error(`Roast must be 1-200 characters, got ${ROAST.length}`);
}

if (ROAST.trim().length === 0) {
  throw new Error("Roast must not be only whitespace");
}

const sentenceEnds = ROAST.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1) {
  throw new Error(
    `Roast must be exactly one sentence, found ${sentenceEnds.length} sentence-ending marks`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");

// Read the file back and confirm it holds exactly the roast: the gate
// counts every byte, so a stray newline or a partial write must fail here,
// not on the server.
const written = readFileSync(outPath, "utf8");
if (written !== ROAST) {
  throw new Error("entry.txt does not match the roast exactly");
}
console.log(`Wrote ${ROAST.length}-character roast to ${outPath}`);
