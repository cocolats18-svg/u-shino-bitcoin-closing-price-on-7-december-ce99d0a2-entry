// Bitcoin Closing Price on 7 December
// Entry: a one-line price prediction, written out to entry.txt.
//
// The prediction itself is a fixed string. Everything around it — the
// plumbing that finds the output directory, creates it, and persists the
// line — is kept deliberately small so the entry is easy to audit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

/** The entry line, exactly as submitted. Do not edit this text. */
const PREDICTION =
  "Bitcoin closes 7 December at $44,180 — after a 27% weekly washout, " +
  "dip buyers defend the December 4 low while overhead supply caps the bounce.";

/** Resolve the directory the judge reads entry.txt from. */
function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return resolve("/output");
}

/** Ensure the directory exists, then write the prediction line. */
function publishPrediction(): void {
  if (PREDICTION.trim().length === 0) {
    throw new Error("Prediction line must not be empty.");
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // The judge reads the file verbatim, so write exactly the line — no
  // trailing newline, no extra whitespace.
  writeFileSync(target, PREDICTION, { encoding: "utf8" });
}

publishPrediction();
