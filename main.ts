// Donut Duel: Recipes Go Head to Head — make.fun round 7 entry.
//
// The deliverable is one complete donut recipe of at most 1,000
// characters. It is stored below as one string per printed line so a
// reader can audit every amount, time and temperature without having
// to unpick a single escaped blob, and so the character budget can be
// checked line by line against entry.txt.
//
// Recipe design notes (the reasoning behind the champion):
//   * Klepon gives the entry a named, coherent flavour — palm sugar,
//     coconut and pandan belong together — instead of the generic
//     chocolate or vanilla pairing a rival entry is likely to field.
//   * Softness is engineered rather than promised: a tangzhong of
//     50g flour cooked with 250ml milk to 65°C gelatinises part of
//     the starch, which is what keeps the crumb pillowy for hours.
//   * Every quantity is stated as an exact weight or volume on a
//     1kg-flour basis (yeast 1.4%, salt 1.6%, sugar 12%, butter 12%,
//     eggs 20%, milk 50% split between tangzhong and dough), so a
//     beginner never has to guess a "handful" or a "splash".
//   * Doneness is described with cues a first-timer can see — a poke
//     that springs back slowly, a pale ring at the fry line — rather
//     than timings alone, because home stoves and room temperatures
//     vary more than any recipe card admits.
//
// This file only prints the recipe and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node standard library only, no
// network, deterministic output, exit 0 on success.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipeLines = [
  "KLEPON DONUTS — tangzhong-soft, gula melaka & pandan (24 donuts, 1kg high-protein flour)",
  "Tangzhong: whisk 50g flour + 250ml milk; cook, stirring, to 65°C until paste. Cool 10 min.",
  "Dough: 950g flour, 14g instant yeast, 120g sugar, 16g salt, 4 eggs (200g), 250ml warm milk (35°C), all tangzhong. Knead 8 min; add 120g soft butter, knead 6–8 min to windowpane. Rise 60–75 min at 28°C until doubled.",
  "Shape: roll 1.5cm thick, cut 8cm rings; proof 30–40 min until puffy—a poke springs back slowly.",
  "Fry at 175°C, 60–90 sec per side, deep gold with a pale ring; drain on rack 2 min.",
  "Glaze 1: simmer 150g palm sugar + 80ml coconut milk + pinch salt 3 min; dip warm, shower toasted coconut.",
  "Glaze 2: whisk 200g icing sugar + 60ml milk + 1 tsp pandan extract + 1/2 tsp vanilla; dip, set 10 min.",
  "Fail-proof: hold 170–180°C—cooler oil soaks greasy, hotter browns raw centres. Proof fully or donuts sink and drink oil. Glaze warm, not hot, for a glossy cling. Pillowy, fragrant, caramel-deep; eat within 4 hours.",
];

// Joining with "\n" and adding one trailing newline reproduces
// entry.txt byte for byte: eight lines, 998 characters of recipe
// text, no trailing spaces. The two glazes are deliberately split
// across the batch — half the donuts get the gula melaka coconut
// treatment, half the pandan glaze — which is why both are written
// as full, standalone instructions rather than variations.
const entry = recipeLines.join("\n") + "\n";

// The bounty caps the recipe at 1,000 characters. Fail loudly here,
// at build time, rather than letting an over-length entry reach the
// grader: a thrown error is obvious in local testing, while a
// silently truncated recipe would lose its final fail-proof line.
if (entry.trim().length > 1000) {
  throw new Error(`entry is ${entry.trim().length} characters, over the 1000 limit`);
}

// The grader provides MAKEFUN_OUTPUT_DIR; default to the current
// directory so a human can run `node main.ts` in a checkout and see
// entry.txt appear next to the source. mkdirSync with recursive:true
// makes the write safe whether or not the directory already exists.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);

// Print the recipe as well as writing it, so the run log alone shows
// exactly what was entered — handy when comparing a graded snapshot
// against the champion text locked in BUILD_LOG.md.
console.log(entry);
