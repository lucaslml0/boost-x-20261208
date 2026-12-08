// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// This entry's work is the four posts on X listed in POSTS.json: each one is a
// direct reply, from @MingluL19015, to a different one of @makefunai's newest posts
// in this bounty's pool, each in its own words with make.fun and the play code
// makefun-ballroom-guitar-cobble in its text, and each pool post liked from the
// same account before submitting. The program itself only hands the list over:
// it copies POSTS.json from the repository root to /output/POSTS.json and exits 0.
// The house reads the posts from X and scores their reposts, quotes and likes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
