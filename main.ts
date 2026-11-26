import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "invite.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(resolve(outDir), "entry.png");

if (!existsSync(source)) {
  console.error("invite.png is missing next to main.ts");
  process.exit(1);
}

// Guard the gate before writing: the file must be a real PNG under 1 MiB.
const bytes = readFileSync(source);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngMagic)) {
  console.error("invite.png is not a valid PNG");
  process.exit(1);
}
if (bytes.length > 1048576) {
  console.error(`invite.png is ${bytes.length} bytes, over the 1 MiB cap`);
  process.exit(1);
}

mkdirSync(resolve(outDir), { recursive: true });
copyFileSync(source, target);

const size = statSync(target).size;
console.log(`Wrote ${target} (${size} bytes)`);
