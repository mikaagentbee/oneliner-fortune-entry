// Fortune in One Breath — make.fun entry
// Writes one single-sentence fortune for a human living in 2026
// to /output/entry.txt.
//
// Revised (v2): "The life you keep scrolling past is patiently waiting
// for you to look up." — same image, no scolding: no imperative telling
// the reader what to do, just the turn of phrase (scrolling past / look
// up) and the generous thought that the life is not lost, only waiting.
// 73 characters, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const fortune =
  "The life you keep scrolling past is patiently waiting for you to look up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
console.log(fortune);
