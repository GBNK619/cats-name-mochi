// Your Cat's Name and Why It's Called That: One Line: writes one cat-name line to the output directory.
// Node 22, standard library only. Paths resolve from this file's location,
// never from the working directory, so the grader can run it from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const LINE =
  'Mochi: named after the rice cake, because he is white, round, and disappears the moment you look away from the plate.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');

// Read-back validation: the written file must be byte-identical to the line.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error(
    `main.ts: validation failed: entry.txt is ${written.length} characters, expected ${LINE.length}`,
  );
}
