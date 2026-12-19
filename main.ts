// Cat's Out-of-Office entry: the cat covers the chair, not the inbox.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Joke structure: formal auto-reply opening, then three cat duties in
// escalating order — chair, emails, and knocking urgent matters down.
// Revised after a local run: kept one sentence so it reads as one reply.
const entry =
  'Out of office: my human is on vacation, so I am covering their chair, ' +
  'ignoring their emails, and knocking urgent matters off the desk until they return.';

const cap = 200;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
