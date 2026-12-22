import { mkdirSync, writeFileSync } from "node:fs";

// One standalone sentence, at most 200 characters: the excuse for
// forgetting to reply to a text.
// Joke construction: the reply was fully drafted, just in the shower
// where it could not be sent — and the brain then filed the friendship
// under "caught up", so the failure feels honest rather than lazy.
const line =
  "I drafted your reply in the shower, and by the time I found a towel my brain had already marked us as caught up.";
const limit = 200;

if (line.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("entry must end with sentence punctuation");
}
if (line.length > limit) {
  throw new Error(`entry is ${line.length} characters, over the ${limit} limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`ok: ${line.length}/${limit} characters, ${limit - line.length} to spare, written to /output/entry.txt`);
