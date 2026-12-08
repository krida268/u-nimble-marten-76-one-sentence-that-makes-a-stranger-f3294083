import { mkdirSync, writeFileSync } from "node:fs";
const smileOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const smileOpening = "9 years on, a stranger still smiles at the 40 seconds you shared an umbrella,";
const smileClosing = " and keeps re-gifting that smile to people you'll never meet.";
const smileSentence = smileOpening + smileClosing;
mkdirSync(smileOutDir, { recursive: true });
writeFileSync(`${smileOutDir}/entry.txt`, smileSentence + "\n", "utf8");
