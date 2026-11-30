// Cat Hotel Review: One Line, No Mercy
// Writes the final one-line cat hotel review to /output/entry.txt.
// Only ever writes to /output; never touches the working directory.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: the bed was a laundry pile, the food needed my supervision to open, and I fired the staff for sitting in my sunbeam, then rehired him as the bed.";

// Self-check against the competition gate: 1-159 characters, one line.
if (LINE.length < 1 || LINE.length > 159 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
