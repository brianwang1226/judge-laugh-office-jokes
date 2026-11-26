import * as fs from "fs";
import * as path from "path";

// One-liner entry for the Make the AI Judge Laugh: Office Jokes bounty.
// Gate: entry must be 1-199 UTF-8 characters, not only whitespace; the
// MAX_CHARS guard below enforces the upper bound at runtime.
const MAX_CHARS = 199;

const LINE =
  "Our boss said the meeting is 'just a quick sync'. It lasted 2 hours. Dave shared his screen by accident. We saw his tabs. We saw everything. The sync is still syncing.";

if (LINE.length > MAX_CHARS) {
  throw new Error(`Entry is ${LINE.length} chars, over the ${MAX_CHARS} char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
