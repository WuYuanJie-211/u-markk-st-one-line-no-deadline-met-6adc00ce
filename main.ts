import { writeFileSync, chmodSync } from "node:fs";

// One-line excuse for a missed deadline (winner line, capped at 200 chars).
const LINE =
  "My laptop died at 11:58, so I emailed IT, the cloud, and God \u2014 only God replied, and He said 'same.'";

// Gate: the entry must be exactly one line, non-empty, capped at 200 chars.
if (LINE.length === 0 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
