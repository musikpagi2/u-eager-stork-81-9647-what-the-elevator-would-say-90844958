import { mkdirSync, writeFileSync } from "node:fs";

// What the Elevator Would Say
// One line in the elevator's own voice. The joke is the elevator's
// deadpan resentment at passengers mashing the button: it is a metal
// box on a rope, and the button never made it faster. The punchline
// lands in the last sentence.
// The line is built from its beats so each beat can be tuned on its
// own: the passenger's habit, the elevator's self-description, then
// the deadpan punchline.
const PARTS = [
  "You press the button like it'll make me faster. ",
  "I'm a metal box on a rope. ",
  "This is the entire job.",
];
const ENTRY = PARTS.join("");

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
