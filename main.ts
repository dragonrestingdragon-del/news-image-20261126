import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

// Verify the copy byte-for-byte against the source.
const hash = (p: string) => createHash("sha256").update(readFileSync(p)).digest("hex");
const srcBytes = readFileSync(src);
const destBytes = readFileSync(dest);
if (hash(src) !== hash(dest)) {
  console.error("byte mismatch: copied entry.png differs from the source");
  process.exit(1);
}
console.log(`wrote ${dest} (${destBytes.length} bytes, sha256 ${hash(dest)})`);
