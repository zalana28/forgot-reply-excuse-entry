import { mkdirSync, writeFileSync } from "node:fs";

// One standalone sentence, at most 200 characters: the excuse for
// forgetting to reply to a text.
const line =
  "I drafted your reply in the shower, and by the time I found a towel my brain had already marked us as caught up.";
const limit = 200;

if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line.length > limit) {
  throw new Error(`entry is ${line.length} characters, over the ${limit} limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`${line.length}/${limit} characters`);
