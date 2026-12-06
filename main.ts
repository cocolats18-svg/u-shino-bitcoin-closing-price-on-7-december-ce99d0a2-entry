import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Bitcoin closes 7 December at $44,180 — after a 27% weekly washout, dip buyers defend the December 4 low while overhead supply caps the bounce.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
