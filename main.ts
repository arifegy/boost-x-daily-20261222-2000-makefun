// Validator entry Boost-X 20261222 (make.fun).
// Standard library saja, tanpa network. Jalan: node main.ts
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const FLOOR = 2134386836470653401n;
const PLAY_CODE = "makefun-mackerel-cloak-yam";
const EXPECTED_TARGETS = [
  "2135384093546119391",
  "2135383758165700942",
  "2135286977302040956",
  "2135286657523802336",
];

let passed = 0;
let failed = 0;
function check(name: string, ok: boolean, detail = ""): void {
  if (ok) {
    passed++;
    console.log(`PASS  ${name}`);
  } else {
    failed++;
    console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

// --- 1. POSTS.json: tepat 4 URL quote @Arifegy2, id berbeda, semua > floor ---
let posts: unknown = null;
try {
  posts = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"))?.posts;
} catch {
  posts = null;
}
check("POSTS.json terbaca dan posts berupa array", Array.isArray(posts));
const postList: string[] = Array.isArray(posts) ? posts.map(String) : [];
check("POSTS.json tepat 4 post", postList.length === 4, `dapat ${postList.length}`);

const postPattern = /^https:\/\/x\.com\/Arifegy2\/status\/(\d+)$/;
const postIds: string[] = [];
postList.forEach((url, i) => {
  const m = url.match(postPattern);
  check(`post ${i + 1} pola https://x.com/Arifegy2/status/<angka>`, m !== null, url);
  if (m) {
    postIds.push(m[1]);
    check(`post ${i + 1} id di atas floor`, BigInt(m[1]) > FLOOR, m[1]);
  }
});
check(
  "keempat id post semua berbeda",
  postIds.length === 4 && new Set(postIds).size === 4,
  postIds.join(", "),
);

// --- 2. POST_TEXTS.md: 4 teks quote + target pool persis set yang diharapkan ---
let textsMd = "";
try {
  textsMd = readFileSync(join(here, "POST_TEXTS.md"), "utf8");
} catch {
  textsMd = "";
}
check("POST_TEXTS.md terbaca", textsMd.length > 0);

const quoteTexts = [...textsMd.matchAll(/^\s*"([^"]+)"\s*$/gm)].map((m) => m[1]);
check("tepat 4 teks quote (blok tanda kutip)", quoteTexts.length === 4, `dapat ${quoteTexts.length}`);
quoteTexts.forEach((text, i) => {
  check(`teks ${i + 1} memuat make.fun`, text.includes("make.fun"));
  check(`teks ${i + 1} memuat @makefunai`, text.includes("@makefunai"));
  check(`teks ${i + 1} memuat play code`, text.includes(PLAY_CODE));
  // Pengetatan: teks wajib muat batas postingan standar X (280 karakter,
  // dihitung per code point) — teks lebih panjang tidak mungkin terposting
  // apa adanya, jadi entry yang mengklaimnya pasti tidak cocok dengan post asli.
  const len = [...text].length;
  check(`teks ${i + 1} ≤280 karakter`, len <= 280, `${len} karakter`);
});

const targetIds = [...textsMd.matchAll(/https:\/\/x\.com\/makefunai\/status\/(\d+)/g)].map(
  (m) => m[1],
);
check(
  "target pool persis set yang diharapkan",
  targetIds.length === EXPECTED_TARGETS.length &&
    EXPECTED_TARGETS.every((id) => targetIds.includes(id)),
  targetIds.join(", "),
);
targetIds.forEach((id, i) => {
  check(`target ${i + 1} di atas floor`, BigInt(id) > FLOOR, id);
});

// --- 3. Vonis ---
const total = passed + failed;
if (failed === 0) {
  console.log(`\nALL CHECKS PASS (${passed}/${total}) — Boost-X 20261222 entry is valid.`);
  process.exit(0);
} else {
  console.log(`\n${failed} CHECK(S) FAILED (${passed}/${total} pass) — entry belum valid.`);
  process.exit(1);
}
