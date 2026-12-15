import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One status line: cheerful agent, five-minute promise, three-day rewrite.
const entry: string =
  "Update: the five-minute fix is done — three days, 47 files, and one new database later, the button is finally blue.";

function outputPath(): string {
  const direct: string | undefined = process.env.MAKEFUN_OUTPUT;
  if (direct) return direct;
  const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target: string = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
