// Blue Hour, Whole Grams - make.fun entry.
// Node 22, standard library only. Writes the entry text
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// in the grader.
//
// Built from the Kitchen Perfumery postmortem: the head
// of that field was whole-gram, beginner, kitchen-plain
// titles ("100g whole-gram ... EdP", "Kitchen Belle,
// Whole Grams", "60 g Beginner Kitchen Perfume"), so
// this entry leads with the same signals: a scene name,
// whole grams only, a round 100 g total, and steps a
// beginner can weigh in order. Pyramid follows the
// judging order: lemon and mint on top, ginger and
// grapefruit in the heart, cedarwood, sandalwood and
// incense anchoring the base. Rejected: drops instead
// of grams, a 30 ml datasheet tone, and citrus-last
// tricks with no maceration or safety note.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = [
  'Blue Hour, Whole Grams (100 g, about 23% EdP)',
  'Weigh into a clean glass bottle, in this order:',
  'Base: cedarwood oil 4 g, sandalwood oil 3 g, incense oil 2 g.',
  'Heart: ginger oil 3 g, grapefruit oil 5 g.',
  'Top: lemon oil 4 g, mint oil 2 g.',
  "Add perfumer's alcohol 77 g. Total 100 g.",
  'Cap and shake 1 minute. Rest in a dark cupboard 14 days, shaking once a day for the first week, then leave it alone. Strain through a coffee filter into a spray bottle; store away from heat and sunlight, and use within 6 months.',
  'Patch test: spray once on the inner elbow, wait 24 hours, and do not use if it itches or reddens; keep off broken skin and away from eyes.',
].join('\n');

// Recipe guard: the whole grams must add to the
// promised 100 g total (9 base + 8 heart + 6 top
// + 77 alcohol), so the title never lies.
const grams = [4, 3, 2, 3, 5, 4, 2, 77];
const total = grams.reduce((a, b) => a + b, 0);
if (total !== 100) {
  throw new Error(`grams must total 100, got ${total}`);
}

// Gate guard, checked before writing: UTF-8 text of
// 1-800 characters, no padding.
const chars = [...entry].length;
if (chars < 1 || chars > 800 ||
    entry.trim() === '' || entry !== entry.trim()) {
  throw new Error(
    `entry must be 1-800 chars, got ${chars} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

console.log(`wrote ${outFile}: ${chars} chars`);
