// Chair Cover, Emails Ignored — entry for u-geanvitor1-cat-s-out-of-office-aa7fccc5
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Out of office: my human is on vacation, so I am covering their chair, ignoring their emails, and knocking urgent matters off the desk until they return.';
const cap = 200;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
