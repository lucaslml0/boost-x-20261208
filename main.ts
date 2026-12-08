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

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, 'POSTS.json');
// The hand-in is only valid when POSTS.json names 1 to 4 posts, all from one
// X account, so check the shape before copying it over: a bad list fails the
// entry before it is scored, and a clear error here beats a silent bad copy.
const listed = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
if (!Array.isArray(listed.posts) || listed.posts.length < 1 || listed.posts.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts');
  process.exit(1);
}
for (const address of listed.posts) {
  if (typeof address !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(address)) {
    console.error(`POSTS.json holds a post address that is not an X status URL: ${address}`);
    process.exit(1);
  }
}
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
