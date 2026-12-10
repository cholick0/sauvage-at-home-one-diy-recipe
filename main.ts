// Sauvage at Home: One DIY Recipe — writes the entry recipe to entry.txt.
// Node 22 standard library only. Deterministic: no timestamps, no randomness.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space.
//
// Judge brief, most important first: (1) a DIY recipe recreating the
// Dior Sauvage scent from its public notes — bergamot on top, Sichuan
// pepper, lavender and star anise in the heart, ambroxan and vanilla
// at the base; (2) believable note architecture and balance;
// (3) every material with a workable proportion; (4) maceration and
// dilution as steps with real timings and a final concentration;
// (5) safety: patch test, flammable alcohol, ventilation, storage.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after the first test run (886 chars, gate pass): the note list
// became an explained architecture (why each share sits where it does),
// the bergamot is named Calabrian in the ingredient list, the two
// smallest measures gained drop equivalents for beginners without a
// fine pipette, the finish gained a 24 h chill-and-filter step, and
// the safety line now says to stop if irritated and why FCF bergamot
// is chosen (it avoids sun sensitivity).
const ENTRY = `Sauvage at Home — 30 ml EDP at 20% (original inspired-by recipe, not the Dior formula)
Architecture: Calabrian bergamot opens bright; Sichuan pepper sparks over a lavender and star anise heart; ambroxan and vanilla carry the dry, mineral drydown.
Concentrate 6.0 ml by pipette: ambroxan 10% in perfumer's alcohol 2.2 ml, Calabrian bergamot FCF oil 1.6 ml, lavender oil 1.2 ml, vanillin 10% in DPG 0.5 ml, Sichuan pepper oil 0.35 ml (7 drops), star anise oil 0.15 ml (3 drops).
In a glass vial: base first, then heart oils, bergamot last; swirl, cap, macerate 7 days dark, swirling daily. Add 24 ml perfumer's alcohol (95% ethanol) for 30 ml at 20%; rest 14 days dark, swirl every 2-3 days, chill 24 h and filter into a spray bottle.
Safety: patch-test the inner elbow 24 h before wearing, stop if irritated; FCF bergamot avoids sun sensitivity; alcohol is flammable — ventilate, no flames or sparks, gloves on; store sealed, cool, dark, away from children.`;

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function validateGate(text: string): number {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`gate: character count ${chars} outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only white space");
  }
  // UTF-8 round-trip: re-encoding must reproduce the same string.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: text is not clean UTF-8");
  }
  return chars;
}

function main(): void {
  const charCount = validateGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Create the output folder if needed; never delete or recreate it.
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Read-back verification: byte-for-byte identical to the entry.
  const written = readFileSync(outPath);
  if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
    throw new Error("read-back mismatch: entry.txt differs from the entry");
  }
  console.log(`wrote ${charCount} characters (${written.length} bytes), verified byte-for-byte`);
}

main();
