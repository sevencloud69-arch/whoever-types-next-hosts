// WHOEVER TYPES NEXT HOSTS — one reply that ends a group chat.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner A of 5; improvement applied: Dad/Uncle Rob seating feud.
const text =
  "New rule: whoever types next hosts Christmas, pays for it, and explains to Grandma why Dad can't sit beside Uncle Rob.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
