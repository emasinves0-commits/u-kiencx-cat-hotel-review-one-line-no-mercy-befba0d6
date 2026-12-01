// Cat Hotel Review: One Line, No Mercy — make.fun entry (Node 22, stdlib only).
// Writes the one-line cat hotel review to /output/entry.txt.
//
// Revision (R3 result: v1 ranked 896/2568, 31.92% — an itemized inventory
// ending in forgiveness, "would return for the sunny spot"). The revision
// replaces inventory + mercy with a single event: one specific hotel failure
// (staff vacuumed the cat's nap despite Do Not Disturb) causes a feline
// retaliation in kind (the cat enforces its own Do Not Disturb on the clean
// laundry). The punch triples as revenge, laundry tag, and refusal to move.
//
// The line (142 chars, gate allows 1-159):
//   "One star: staff ignored my Do Not Disturb and vacuumed my nap, so I
//    enforce mine on his clean laundry — eight hours, full weight, do not fold."
// Gate duels (glm-5.3-flash via judge-call, 2x position-swapped):
//   vs v1 incumbent: 2-0, margin 3+3 (wins on humour — a laugh, not a nod);
//   second judge deepseek-v4.1-flash agrees 2-0, margin 3+3;
//   field control vs the strong R3 neighbour (room-service/laptop line):
//   2-0, margin 2+3 (wins on humour and freshness).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'One star: staff ignored my Do Not Disturb and vacuumed my nap, so I enforce mine on his clean laundry — eight hours, full weight, do not fold.';

// Gate: the bounty accepts 1-159 chars. Fail fast instead of silently
// writing an entry the grader would reject outright — a future tweak to
// ENTRY that drifts past the limit must break loudly here, not at grade time.
const MAX_CHARS = 159;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
