import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(dir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(dir, "entry.png"));
