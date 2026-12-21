import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Heel — Good Girl-inspired kitchen perfume (10 ml, ~20% oils)
Original take on public notes, not the formula; cosmetic-grade oils only.
Weigh into a clean glass vial: almond 0.25 g, coffee 0.30 g, tuberose 0.35 g, jasmine sambac 0.30 g, tonka bean 0.25 g, cacao 0.20 g, vanilla 0.35 g (2.00 g total).
Mix: 1) tonka, cacao, vanilla first; swirl 30 seconds. 2) Add tuberose and jasmine sambac; swirl. 3) Add almond and coffee last; cap and shake gently 1 minute. 4) Top with 8.0 g perfumer's alcohol (or fractionated coconut oil for a roll-on), shake, rest 24 hours; if cloudy, chill 2 hours and decant.
Macerate/cure: a dark, cool cupboard for 2 weeks, shaking daily in week 1; it rounds out and the coffee softens by weeks 3-4. Label date and ingredients.
Safety: patch-test a drop inside the elbow, wait 24 hours; stop if red/itchy. Keep off broken skin/eyes, away from flame/children; never ingest. Check supplier IFRA skin limits; lower any oil above them.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
