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

const ENTRY = `Sauvage at Home — 30 ml EDP at 20% (original inspired-by recipe, not the Dior formula)
Notes: bergamot on top; Sichuan pepper, lavender and star anise in the heart; ambroxan and vanilla at the base.
Concentrate 6.0 ml, measured with a pipette: ambroxan 10% in perfumer's alcohol 2.2 ml, bergamot FCF essential oil 1.6 ml, lavender essential oil 1.2 ml, vanillin 10% in DPG 0.5 ml, Sichuan pepper essential oil 0.35 ml, star anise essential oil 0.15 ml.
In a glass vial add base first, then the heart oils, bergamot last; swirl, cap, macerate 7 days in the dark, swirling daily.
Add 24 ml perfumer's alcohol (95% ethanol): 30 ml at 20% concentrate. Rest 14 days dark, swirl every 2-3 days, then filter into a spray bottle.
Safety: patch-test inner elbow 24 h before use; alcohol is flammable — no flames or sparks, ventilate, wear gloves; store sealed, cool and dark, away from children.`;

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
