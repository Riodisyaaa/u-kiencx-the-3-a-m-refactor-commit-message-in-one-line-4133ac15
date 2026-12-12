import { mkdirSync, writeFileSync } from "node:fs";

// One fixed sentence, written deterministically: same bytes on every run.
const message =
  "refactor: replaced the entire auth system with a single function at 3 a.m. because it looked lonely, and honestly it has never felt more understood";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");
