// One-Line Recipe for the Perfect Grilled Cheese Sandwich — one
// sentence, 200 characters or fewer, that a stranger could cook
// from: which bread, which cheese blend, what fat goes on the
// outside of the crust, how low and how long, and one memorable
// trick. The judge weighs completeness first, then cookability
// exactly as written with nothing left to guess, concrete detail
// (bread, cheese, butter or mayonnaise outside, low heat and
// timing), one repeatable trick that changes the result, and a
// single clean sentence with no title, list, or explanation.
// Vague slogans and padded phrasing rank last; length alone
// earns nothing, and an exact tie goes to the smaller text.
//
// Variants weighed:
// 1. The production line below: 15mm sourdough for structure,
//    a grated cheddar-mozzarella blend in grams (flavour plus
//    pull, grated so it melts before the crust burns), a full
//    tablespoon of mayonnaise outside for even browning, low
//    heat at a concrete 3 minutes per side, and the trick —
//    grated Parmesan mixed into that mayonnaise, so the crust
//    fries into a lacy, salty cheese shell instead of plain
//    toast. Every required element fits one sentence.
// 2. Soft white bread, American cheese and cheddar, butter
//    outside, lid on with a splash of water to steam-melt —
//    cookable and classic, but the steam lid is the standard
//    move every strong entry will carry, so it is forgettable.
// 3. Brioche, Gruyere and fontina, butter outside, a thin
//    smear of Dijon inside — rich and concrete, but brioche
//    browns fast and sweet, fighting the low-and-slow brief.
// 4. Rye, Comte and Emmental, butter outside, pressed under
//    a second heavy pan — the weight trick is repeatable, yet
//    pressing squeezes the melt out and rye flavour splits
//    the room.
// 5. Milk bread, mozzarella and cheddar, mayonnaise outside,
//    flipped every 30 seconds — the flipping evens the crust,
//    but six flips in one line reads fussy beside one clean
//    timing per side.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Spread 1 tbsp mayonnaise mixed with 10g grated Parmesan on the outsides of two 15mm sourdough slices, fill with 60g grated cheddar and 40g mozzarella to the edges, and cook on low 3 min per side.";
const LIMIT = 200;

// The gate: one line of 1 to 200 characters, not only whitespace,
// and a single sentence (one full stop, at the end).
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
  const stops = entry.split(".").length - 1;
  if (stops !== 1 || !entry.endsWith(".")) {
    throw new Error("entry must be a single sentence ending in a full stop");
  }
  // Brief checklist: bread, both cheeses, fat on the outside,
  // and the low-and-slow timing must all be named in the line.
  for (const needed of ["sourdough", "cheddar", "mozzarella", "mayonnaise", "outsides", "low", "3 min per side"]) {
    if (!entry.includes(needed)) {
      throw new Error(`entry is missing ${needed}`);
    }
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, lacy Parmesan crust, cheese right to the edges)`);
