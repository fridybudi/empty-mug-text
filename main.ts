// empty-mug-text: a 3 PM text from an empty desk mug, under 160 characters.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  "it's 3pm. i'm empty, you're rereading the same email for the fourth time. refill me and we'll both call this productivity.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, 'utf8');
console.log(`empty-mug-text: entry.txt written (${line.length}/160 characters)`);
