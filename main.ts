import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  '★☆☆☆☆ I screamed through dinner, the chicken arrived cremated, and the chef fanned me with a tea towel like I was the one on fire.';

if (line.length > 180 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 180 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
