// Boost X entry for boost-x-daily-20261214-2000 on make.fun (pool $100).
// The entry itself is the four live quote posts from @Breecilla listed in
// POSTS.json. This program checks that list holds four post URLs from that
// one account, then copies the file unchanged into the output directory.
// Play code carried by each post: makefun-thyme-hillside-syrup.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

const raw = readFileSync(join(botDir, 'POSTS.json'));
const data = JSON.parse(raw.toString('utf8')) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  console.error('POSTS.json must contain exactly four post URLs');
  process.exit(1);
}
for (const post of data.posts) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/Breecilla/status/')) {
    console.error(`unexpected post URL: ${String(post)}`);
    process.exit(1);
  }
}

// The house reads the copied list, then reads each named post on X itself;
// this program only has to hand the list over exactly as committed.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`copied ${data.posts.length} post URLs to ${outputDir}/POSTS.json`);
