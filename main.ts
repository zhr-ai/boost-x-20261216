// Entry program for the make.fun Boost X round that opened
// 2026-12-16 20:00 UTC. The scored artefact is the set of quoted
// posts listed in POSTS.json; this program simply proves the list
// is well formed and leaves a stable summary behind. It uses only
// the Node standard library and touches no network, so the house
// can run it twice and compare bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR || ".";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

type ListedPost = { account: string; id: string; url: string };

function parsePost(value: unknown, position: number): ListedPost {
  if (typeof value !== "string") {
    throw new Error(`entry ${position} is not a string`);
  }
  const match =
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(
      value.trim(),
    );
  if (!match) {
    throw new Error(`entry ${position} is not an X post address: ${value}`);
  }
  const account = match[1];
  const id = match[2];
  if (account.toLowerCase() === "makefunai") {
    throw new Error("the listed posts must be the entrant's, not make.fun's");
  }
  return { account, id, url: `https://x.com/${account}/status/${id}` };
}

const document_ = JSON.parse(
  readFileSync(join(sourceDir, "POSTS.json"), "utf8"),
) as { posts?: unknown };

if (!Array.isArray(document_.posts)) {
  throw new Error("POSTS.json needs a posts array");
}
if (document_.posts.length < 1 || document_.posts.length > 4) {
  throw new Error(
    `a Boost entry lists 1 to 4 posts, this one lists ${document_.posts.length}`,
  );
}

const listed = document_.posts.map((value, index) => parsePost(value, index + 1));

const accounts = new Set(listed.map((post) => post.account.toLowerCase()));
if (accounts.size !== 1) {
  throw new Error("every listed post must come from the same X account");
}
const ids = new Set(listed.map((post) => post.id));
if (ids.size !== listed.length) {
  throw new Error("the same post is listed more than once");
}
// X ids grow with time, so a list kept in posting order has strictly
// increasing ids. Enforcing that order keeps the summary stable and
// catches a list assembled from the wrong round's posts.
for (let index = 1; index < listed.length; index += 1) {
  if (BigInt(listed[index].id) <= BigInt(listed[index - 1].id)) {
    throw new Error("posts must be listed in the order they were posted");
  }
}

const summary = {
  round: "boost-x-daily-20261216-2000",
  account: listed[0].account,
  count: listed.length,
  posts: listed,
};

mkdirSync(targetDir, { recursive: true });
writeFileSync(
  join(targetDir, "posts.summary.json"),
  JSON.stringify(summary, null, 2) + "\n",
);
console.log(
  `boost-x-20261216: ${listed.length} post(s) by @${listed[0].account} check out`,
);
