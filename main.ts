import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "You put a bell on me and now you're disappointed I brought you a leaf. Catch your own bird.";
if ([...entry].length < 1 || [...entry].length > 140 || !entry.trim() || /[\r\n]/u.test(entry)) {
  throw new Error('Entry must be one nonblank line of 1-140 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
