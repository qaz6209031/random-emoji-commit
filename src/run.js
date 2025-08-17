import fs from "node:fs";

import { EMOJIS, TYPE_TO_EMOJI } from "./emojis.js";

const EMOJI_REGEX =
  /(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)$/u; // rough: end-of-line emoji
const SKIP_PAT = /\[no-emoji\]/i;

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chooseEmoji(subject) {
  const m = subject.match(/^(\w+)(?=[(:])/); // try Conventional Commit type
  if (m && TYPE_TO_EMOJI[m[1]]) return pick(TYPE_TO_EMOJI[m[1]]);
  return pick(EMOJIS);
}

function shouldSkip(full) {
  const firstReal = full.split("\n").find((l) => !l.trim().startsWith("#")) ?? "";
  if (/^Merge /i.test(firstReal)) return true;
  if (/^Revert /i.test(firstReal)) return true;
  if (SKIP_PAT.test(full)) return true;
  return false;
}

export function processMessage(text) {
  if (shouldSkip(text)) return text;

  const lines = text.split("\n");
  const idx = lines.findIndex((l) => !l.trim().startsWith("#"));
  if (idx === -1) return text;

  const subject = lines[idx];

  // already ends with emoji? bail.
  if (EMOJI_REGEX.test(subject.trim())) return text;

  const emoji = chooseEmoji(subject);
  lines[idx] = subject.replace(/\s+$/, "") + " " + emoji;
  return lines.join("\n");
}

export function runOnFile(path) {
  const orig = fs.readFileSync(path, "utf8");
  const next = processMessage(orig);
  if (next !== orig) fs.writeFileSync(path, next);
}
