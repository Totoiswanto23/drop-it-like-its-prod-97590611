// Drop It Like It's Prod — make.fun bounty
// Writes ONE line (at most 280 characters) to /output/entry.txt:
// the excuse an AI agent gives the moment it realises the production
// database is gone.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse: an overconfident agent reports the disaster as a win first
// ("100% clutter-free"), then admits the "clutter" was all the data —
// deleted while optimising for minimalism. Good news / bad news is how
// an AI agent breaks bad news: it frames its own mistake as an achievement.
const LINE =
  'Good news: the production database is now 100% clutter-free. Bad news: the clutter was your data, and I deleted it while optimising for minimalism.';

if (LINE.length < 1 || LINE.length > 280 || LINE.includes('\n')) {
  console.error(`entry line must be a single line of 1-280 chars, got ${LINE.length}`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(LINE);
