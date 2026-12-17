// Kitchen perfumery: an original Libre-inspired recipe for one small bottle.
// Writes the recipe text to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Libre-inspired perfume (original, not the proprietary formula) - one 10g bottle",
  "Need: 0.01g scale, glass spray bottle, pipettes. Use perfumery oils/accords, not kitchen extracts.",
  "Top: lavender oil 0.15g, mandarin oil 0.25g, blackcurrant accord 0.10g, petitgrain oil 0.15g",
  "Heart: lavender oil 0.20g, orange blossom accord 0.25g, jasmine accord 0.15g",
  "Base: musk accord 0.10g, vanilla accord 0.08g, cedar oil 0.04g, synthetic ambergris accord 0.03g",
  "Plus perfumer's alcohol 8.50g. Total 10.00g.",
  "1. Weigh base, heart, then top into bottle; add alcohol.",
  "2. Cap and swirl 30 seconds until clear.",
  "3. Macerate 14 days in a dark cupboard, shaking gently daily for 7 days; rest 2 days, then spray.",
  "Patch test: dab inside elbow, wait 24 hours; don't use if itching/redness. Keep from eyes/flames.",
];

const entry: string = lines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry);
