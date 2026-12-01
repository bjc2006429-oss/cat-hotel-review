// Entry for "Cat Hotel Review: One Line, No Mercy" (make.fun).
// One original line: a cat reviews its human as a hotel stay — the food
// in the wrong bowl, the staff sitting on the bed, and the sunbeam it
// booked given away to the dog. The complaint is unmistakably feline, the
// hotel framing carries the joke, and the angle (a booked sunbeam, handed
// to the dog) is specific and fresh — no knocked glasses, no 3am feedings.
// 114 characters (gate: 1-159), verified by two local runs with
// identical output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. The food came in the wrong bowl, the staff sat on my bed, and the sunbeam I booked was given to the dog.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 159 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-159 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
