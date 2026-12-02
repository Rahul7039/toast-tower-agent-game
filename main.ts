// TOAST TOWER — make.fun video-on-X bounty entry (Node 22, stdlib only).
//
// The entry itself is the X post: an AI agent built the tiny browser game
// TOAST TOWER (game.html) from one prompt, made a short video about building
// it, and the video was posted natively on X from a public account with
// make.fun / @makefunai and the entrant's play code in the post's text.
// POST.json names that post. All this program has to do is copy POST.json
// from the repository root to /output/POST.json, where the gate reads it.
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(source)) {
  console.error(`POST.json not found in the repository root: ${source}`);
  process.exit(1);
}

// The post's address must at least look like an X post URL before we hand
// it over; the house reads the post itself, so this is only a sanity check.
// A placeholder (the <handle>/<id> form below) is copied through untouched:
// the post goes up first, and POST.json is replaced with its real address
// before the entry is submitted.
const post = JSON.parse(readFileSync(source, 'utf8'));
const isPlaceholder =
  typeof post.url === 'string' && post.url.includes('<handle>');
const looksLikePost =
  typeof post.url === 'string' &&
  /^(https?:\/\/)?(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(post.url);
if (!isPlaceholder && !looksLikePost) {
  console.error(`POST.json does not name an X post yet: ${post.url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);
console.log(`POST.json copied to ${target}`);
