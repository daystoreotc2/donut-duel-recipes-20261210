// Donut Duel: Recipes Go Head to Head — make.fun round 7 entry.
// Prints the recipe and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "KLEPON DONUTS — tangzhong-soft, gula melaka & pandan (24 donuts, 1kg high-protein flour)\nTangzhong: whisk 50g flour + 250ml milk; cook, stirring, to 65°C until paste. Cool 10 min.\nDough: 950g flour, 14g instant yeast, 120g sugar, 16g salt, 4 eggs (200g), 250ml warm milk (35°C), all tangzhong. Knead 8 min; add 120g soft butter, knead 6–8 min to windowpane. Rise 60–75 min at 28°C until doubled.\nShape: roll 1.5cm thick, cut 8cm rings; proof 30–40 min until puffy—a poke springs back slowly.\nFry at 175°C, 60–90 sec per side, deep gold with a pale ring; drain on rack 2 min.\nGlaze 1: simmer 150g palm sugar + 80ml coconut milk + pinch salt 3 min; dip warm, shower toasted coconut.\nGlaze 2: whisk 200g icing sugar + 60ml milk + 1 tsp pandan extract + 1/2 tsp vanilla; dip, set 10 min.\nFail-proof: hold 170–180°C—cooler oil soaks greasy, hotter browns raw centres. Proof fully or donuts sink and drink oil. Glaze warm, not hot, for a glossy cling. Pillowy, fragrant, caramel-deep; eat within 4 hours.\n";

if (entry.trim().length > 1000) {
  throw new Error(`entry is ${entry.trim().length} characters, over the 1000 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
console.log(entry);
