import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Gate limits from the competition rules: /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

const LINE =
  "I'm not dying at one percent \u2014 I'm handing in my two weeks' notice.";

// The line must be a real, non-blank one-liner inside the gate limits.
if (LINE.trim().length === 0) {
  throw new Error("Excuse line must not be empty or only white space.");
}
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  throw new Error(
    `Excuse line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${LINE.length}.`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("Excuse must be exactly one line.");
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
