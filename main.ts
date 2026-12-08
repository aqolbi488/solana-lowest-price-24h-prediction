import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SOL's low in the next 24 hours is $57.40: seven days down from $73.53 to $59.85, and the $59 floor gives way tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
