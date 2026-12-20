// The Funniest One-Line Excuse for Forgetting a Birthday
// make.fun one-line entry (Node 22, standard library only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "I didn't forget your birthday — I remembered it so hard last month " +
  'that my brain marked it as completed.';

// Guard the one-line cap so a future edit cannot invalidate the entry.
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
