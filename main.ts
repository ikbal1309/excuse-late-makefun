// The Funniest One-Line Excuse for Being Late — make.fun entry.
// Deterministic: writes one fixed line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "A goose has claimed the pavement outside my house, and I don't argue with geese.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
