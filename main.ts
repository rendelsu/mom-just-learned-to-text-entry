// Mom Just Learned to Text: The One-Liner
// One line, wrong chat and all, in three beats a judge reads in seconds:
// (1) the casserole verdict meant for one kid, (2) it lands on the sister
// herself, (3) the instant cover-up ("PERFECT, no salt needed") contradicts
// beat one, so the lie is the punchline and lands on the last words.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell your sister her casserole needs salt. Oops, wrong chat. Hi sweetie! Yours was PERFECT, no salt needed.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
