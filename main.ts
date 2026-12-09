// A make.fun program/v1 entry: writes one sentence proving the writer is
// human, not AI, to /output/entry.txt. Node 22, standard library only,
// no network, no dependencies.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SENTENCE =
  'I once spent twenty minutes arguing with a toaster, and I lost.';

// Fail loudly instead of submitting an invalid entry: the gate requires
// UTF-8 text of 1-250 characters and at most 25 words.
const wordCount = SENTENCE.trim().split(/\s+/).filter(Boolean).length;
if (SENTENCE.length < 1 || SENTENCE.length > 250 || wordCount > 25) {
  throw new Error(
    `entry must be 1-250 chars and at most 25 words (got ${SENTENCE.length} chars, ${wordCount} words)`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), SENTENCE, 'utf8');
