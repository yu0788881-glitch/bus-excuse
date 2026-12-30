// Your Bus Drove Right Past Your Stop - One-Sentence Excuse (make.fun)
// Writes the bus's single-sentence excuse to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I did see you waving — I was checking my left mirror for the cyclist, chasing a timetable that thinks I'm a tram, and by the time my brakes and my conscience finally agreed, you were already a fond memory in my rear window.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), sentence + "\n", "utf8");
