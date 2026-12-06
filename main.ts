// Your Cat's Name and Why It's Called That: One Line: writes one cat-name line to the output directory.
// Node 22, standard library only. Paths resolve from this file's location,
// never from the working directory, so the grader can run it from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const CAT_LINE =
  'Mochi: named after the rice cake, because he is white, round, and disappears the moment you look away from the plate.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), CAT_LINE, 'utf8');

// The whole entry is one line, so a single stray byte is the whole entry wrong.
// Read the file back and refuse to finish unless it matches exactly.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== CAT_LINE) {
  throw new Error(
    `main.ts: validation failed: entry.txt is ${written.length} characters, expected ${CAT_LINE.length}`,
  );
}
