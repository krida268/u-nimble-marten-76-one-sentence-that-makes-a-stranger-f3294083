import { mkdirSync, writeFileSync } from "node:fs";
const smileOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const smileSentence = "Statistically, at least one stranger is still thinking about a kind thing you did years ago that you have completely forgotten.";
mkdirSync(smileOutDir, { recursive: true });
writeFileSync(`${smileOutDir}/entry.txt`, smileSentence + "\n", "utf8");
