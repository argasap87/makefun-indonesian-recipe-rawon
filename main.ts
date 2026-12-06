import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Perfect Dish: The Indonesian Recipe Bounty — Rawon, East Javanese black beef soup.
const ENTRY = `Rawon — East Javanese black beef soup, dark as midnight and twice as bold.

Ingredients: 500g beef shank, 3 keluak nuts (soaked 4 hrs, flesh scooped), 2L water, 2 tbsp oil, 1 tsp salt, 1 tsp sugar. Spice paste: 6 shallots, 4 garlic cloves, 3 candlenuts, 1 tsp coriander, 1 tsp cumin, 2cm ginger, 2cm galangal, 1 tsp white pepper. To serve: rice, bean sprouts, salted duck egg, shrimp crackers, sambal terasi.

Steps: 1. Simmer beef in water 1.5 hrs until tender; reserve broth, shred meat. 2. Blend spice paste smooth; sauté in oil with 2 bruised lemongrass stalks, 3 kaffir lime leaves and 2 bay leaves until dark and the oil splits. 3. Stir paste and keluak into the broth; simmer 20 mins until glossy black. 4. Return beef, season, and ladle over rice with sprouts, halved salted egg, crackers and sambal — inky, earthy, unforgettable.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-1000 non-whitespace characters, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
