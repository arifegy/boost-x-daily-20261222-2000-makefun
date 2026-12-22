// Validator for the make.fun Boost-X daily entry (20261222).
// Skeleton state: POSTS.json is empty until the four quote posts go up
// from @Arifegy2 after Arif's go-ahead, and the play code is still
// pending, so the drafted texts in POST_TEXTS.md carry make.fun and
// @makefunai but no code yet. Once posted, POSTS.json must list
// exactly four distinct Arifegy2 status URLs above the pool floor.
// Standard library only, no network. Score reminder: likes + 2x
// reposts + 2x quotes gained after entering; views break ties.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PLAY_CODE = ""; // pending: appended to each text before posting
const FLOOR_ID = 2134386836470653401n;
const POOL_IDS = [
  2135384093546119391n,
  2135383758165700942n,
  2135286977302040956n,
  2135286657523802336n,
];

const here = dirname(fileURLToPath(import.meta.url));
let passed = 0;
let failed = 0;

function check(label: string, ok: boolean): void {
  if (ok) {
    passed++;
    console.log(`PASS  ${label}`);
  } else {
    failed++;
    console.log(`FAIL  ${label}`);
  }
}

function readLocal(name: string): string {
  const path = join(here, name);
  if (!existsSync(path)) {
    check(`${name} exists`, false);
    return "";
  }
  return readFileSync(path, "utf8");
}

// --- POSTS.json: empty skeleton, or exactly four posts above floor ---
let posts: unknown = null;
try {
  posts = JSON.parse(readLocal("POSTS.json"));
} catch {
  posts = null;
}
const list: string[] =
  posts && typeof posts === "object" && Array.isArray((posts as { posts?: unknown }).posts)
    ? ((posts as { posts: unknown[] }).posts.filter((p) => typeof p === "string") as string[])
    : [];
if (list.length === 0) {
  console.log("NOTE  POSTS.json empty: pre-posting skeleton, awaiting go-ahead");
} else {
  check(`POSTS.json lists exactly 4 posts (found ${list.length})`, list.length === 4);
  const seen = new Set<string>();
  for (const [i, url] of list.entries()) {
    const m = /^https:\/\/x\.com\/Arifegy2\/status\/(\d+)$/.exec(url);
    check(`post ${i + 1} is an Arifegy2 status URL`, m !== null);
    if (m) {
      seen.add(m[1]);
      check(`post ${i + 1} (${m[1]}) is above the pool floor`, BigInt(m[1]) > FLOOR_ID);
    }
  }
  check("all 4 post ids are distinct", seen.size === 4);
}

// --- POST_TEXTS.md: four drafted quote texts, room left for the code ---
const textsMd = readLocal("POST_TEXTS.md");
const quoteTexts = [...textsMd.matchAll(/^\s+"(.+)"\s*$/gm)].map((m) => m[1]);
check(`POST_TEXTS.md holds 4 drafted texts (found ${quoteTexts.length})`, quoteTexts.length === 4);
check("all 4 drafted texts are distinct", new Set(quoteTexts).size === quoteTexts.length);
for (const [i, text] of quoteTexts.entries()) {
  check(`text ${i + 1} carries make.fun`, text.includes("make.fun"));
  check(`text ${i + 1} tags @makefunai`, text.includes("@makefunai"));
  if (PLAY_CODE) {
    check(`text ${i + 1} carries the play code`, text.includes(PLAY_CODE));
    check(`text ${i + 1} fits X (${text.length}/280)`, text.length <= 280);
  } else {
    // Leave headroom for " makefun-xxx-yyy-zzz" appended before posting.
    check(`text ${i + 1} leaves room for the play code (${text.length}/245)`, text.length <= 245);
  }
}
for (const id of POOL_IDS) {
  check(`pool post ${id} is named in POST_TEXTS.md`, textsMd.includes(`status/${id}`));
  check(`pool post ${id} is at or above the floor`, id >= FLOOR_ID);
}

// --- Optional copy of POSTS.json to the output directory ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
  console.log(`NOTE  POSTS.json copied to ${outDir}`);
}

console.log(failed === 0 ? `OK  ${passed} checks passed` : `FAILED  ${failed} of ${passed + failed} checks`);
process.exit(failed === 0 ? 0 : 1);
