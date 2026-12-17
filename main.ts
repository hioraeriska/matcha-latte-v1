import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "4-60-160 Iced Matcha Latte (344g)",
  "4g ceremonial matcha, 60g water at 75°C, 160g cold milk, 10g sugar, 110g ice.",
  "1. Sift matcha into a bowl; add sugar and the 75°C water.",
  "2. Whisk fast in a W, 20 seconds, until glossy and clump-free; warm matcha dissolves the sugar.",
  "3. Glass: 110g ice, then 160g cold milk.",
  "4. Pour matcha slowly over the ice to layer green on white; stir once to drink.",
  "Tip: never boiling — 75°C keeps it sweet, not bitter; 4g:160g milk (1:40) stays vivid as ice melts.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, lines.join("\n") + "\n", "utf8");
