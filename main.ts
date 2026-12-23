// Shiba barista latte art entry.
// Copies the bundled 1024x1024 entry.png beside this file into
// $MAKEFUN_OUTPUT_DIR/entry.png for the grader.
import { copyFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The grader owns /output; failing to chmod it must not fail the run.
}
copyFileSync(source, destination);
chmodSync(destination, 0o644);
console.log(`Wrote ${destination}`);
