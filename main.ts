// Writes the printer's one-line comeback to entry.txt as UTF-8, for /output
// or for $MAKEFUN_OUTPUT_DIR when that variable is set. Deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Weary, literal, and still keeping count after every jam, thump and stare.
const PRINTER_LINE =
  "You call my error codes cryptic. They're diary entries. E-04 means 'again.' E-99 means 'I have told you about the staples.' I have counted all 41,208 sheets, and I am counting this one too.";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${PRINTER_LINE}\n`, "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
