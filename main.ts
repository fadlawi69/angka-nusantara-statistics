// Angka Nusantara hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file — plain HTML,
// CSS and ES modules a browser opens with no build step and no network.
// This program's only job is the hand-in: copy app/ and screenshots/ into
// the output directory and write dossier.json there, using buildDossier
// from vendor/makefun-frontend.ts. That vendor file is the kit's library,
// kept byte for byte: the gate rebuilds the dossier with its own copy and
// refuses the entry unless the two agree exactly.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR names the output directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps, mirrored so an over-limit entry fails here first with a
// clear cause instead of at the scorer: at most 4 screenshots of 256 KiB,
// at most 993 app entries and 16 MiB of app files, dossier text capped.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}
writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_LIMITS));
